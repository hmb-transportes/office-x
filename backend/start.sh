#!/bin/bash
echo "Starting OFX Backend..."
uvicorn main:app --reload --host 0.0.0.0 --port 8000
