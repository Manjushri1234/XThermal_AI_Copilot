import os
from dotenv import load_dotenv
import google.generativeai as genai

# Load .env file
load_dotenv()

# Configure Gemini
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

# Load Gemini model
model = genai.GenerativeModel("gemini-2.5-flash")


def ask_gemini(question: str):

    prompt = f"""
You are an expert Thermal Engineering AI assistant.

Answer only questions related to:

- CPU Cooling
- Processor Thermal Management
- Heat Transfer
- Thermal Resistance
- Junction Temperature
- Air Cooling
- Heat Sink
- TIM Materials
- Electronic Cooling

Question:
{question}
"""

    response = model.generate_content(prompt)

    return response.text