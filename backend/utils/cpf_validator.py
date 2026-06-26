import hashlib
import os
from dotenv import load_dotenv

load_dotenv()

def validate_cpf(cpf: str) -> bool:
    """
    Validates Brazilian CPF using the official algorithm.
    Returns True if valid, False otherwise.
    """
    # Remove non-numeric characters
    cpf = ''.join(filter(str.isdigit, cpf))
    
    # Check length
    if len(cpf) != 11:
        return False
    
    # Check if all digits are the same
    if cpf == cpf[0] * 11:
        return False
    
    # Calculate first verification digit
    sum_ = 0
    for i in range(9):
        sum_ += int(cpf[i]) * (10 - i)
    remainder = sum_ % 11
    digit1 = 0 if remainder < 2 else 11 - remainder
    
    if digit1 != int(cpf[9]):
        return False
    
    # Calculate second verification digit
    sum_ = 0
    for i in range(10):
        sum_ += int(cpf[i]) * (11 - i)
    remainder = sum_ % 11
    digit2 = 0 if remainder < 2 else 11 - remainder
    
    if digit2 != int(cpf[10]):
        return False
    
    return True

def hash_cpf(cpf: str) -> str:
    """
    Hashes CPF using SHA-256 with salt for LGPD compliance.
    Only the hash is stored, never the original CPF.
    """
    salt = os.getenv("CPF_SALT", "default-salt")
    cpf_clean = ''.join(filter(str.isdigit, cpf))
    salted_cpf = f"{salt}{cpf_clean}"
    return hashlib.sha256(salted_cpf.encode()).hexdigest()
