import resend
from dotenv import load_dotenv
import os

load_dotenv()

resend.api_key = os.getenv("RESEND_API_KEY")

async def send_review_email(name: str, rating: int, message: str, cpf_hash: str):
    """
    Sends a styled HTML email when a new review is submitted.
    """
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            body {{
                font-family: Arial, sans-serif;
                background-color: #1a1a1a;
                color: #ffffff;
                margin: 0;
                padding: 20px;
            }}
            .container {{
                max-width: 600px;
                margin: 0 auto;
                background-color: #2d2d2d;
                border-radius: 10px;
                overflow: hidden;
            }}
            .header {{
                background-color: #DC2626;
                padding: 20px;
                text-align: center;
            }}
            .header h1 {{
                margin: 0;
                font-size: 32px;
                font-weight: bold;
            }}
            .content {{
                padding: 30px;
            }}
            .field {{
                margin-bottom: 20px;
            }}
            .label {{
                color: #DC2626;
                font-weight: bold;
                margin-bottom: 5px;
            }}
            .value {{
                color: #e0e0e0;
                font-size: 16px;
            }}
            .stars {{
                color: #FFD700;
                font-size: 24px;
            }}
            .footer {{
                background-color: #1a1a1a;
                padding: 20px;
                text-align: center;
                font-size: 12px;
                color: #888;
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>OFX</h1>
                <p>Nova Avaliação Recebida</p>
            </div>
            <div class="content">
                <div class="field">
                    <div class="label">Nome:</div>
                    <div class="value">{name}</div>
                </div>
                <div class="field">
                    <div class="label">Avaliação:</div>
                    <div class="value stars">{'★' * rating}{'☆' * (5 - rating)}</div>
                </div>
                <div class="field">
                    <div class="label">Mensagem:</div>
                    <div class="value">{message}</div>
                </div>
                <div class="field">
                    <div class="label">CPF Hash:</div>
                    <div class="value" style="font-family: monospace; font-size: 12px;">{cpf_hash}</div>
                </div>
            </div>
            <div class="footer">
                <p>Este e-mail foi enviado automaticamente pelo sistema OFX.</p>
                <p>Não responda a este e-mail.</p>
            </div>
        </div>
    </body>
    </html>
    """

    params = {
        "from": os.getenv("SENDER_EMAIL"),
        "to": [os.getenv("REVIEW_RECIPIENT_EMAIL")],
        "subject": f"[OFX] Nova avaliação de {name}",
        "html": html_content,
    }

    try:
        resend.Emails.send(params)
        return True
    except Exception as e:
        print(f"Error sending email: {e}")
        return False
