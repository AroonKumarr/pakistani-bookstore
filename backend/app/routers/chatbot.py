from fastapi import APIRouter
from ..schemas.schemas import ChatMessage, ChatResponse
import random

router = APIRouter(prefix="/api/chat", tags=["Chatbot"])


# Predefined responses with Pakistani touch
BOOK_KNOWLEDGE = """
Pakistani Online Bookstore mein aapka swagat hai! 📚

Humare paas bohot saare Pakistani books hain:
• Novels: "The Kite Runner", "A Thousand Splendid Suns", "Raat Chandni", "Bol"
• Poetry: "Khawabnama", Parveen Shakir ki kahaniyan
• History: "Mohenjo Daro: The Lost Empire", "Lahore: A History"
• Children's: "Children's Urdu Stories"
• Religion: "The Quran Translation"

Kya aapko kisi specific category mein interest hai?
""".strip()

CATEGORIES_RESPONSE = """
Humare paas ye categories hain:

📖 Fiction - Novels aur stories
📚 Non-Fiction - Knowledge books
🎭 Poetry - Urdu poetry collections
🏛️ History - Pakistani history aur culture
👶 Children's - Kids ke liye stories
🕌 Religion - Islamic books

Konsi category aapko zyada pasand hai?
""".strip()

ORDER_PROCESS = """
Order karne ka process bohot aasan hai!

1️⃣ Apni pasandida books chuno
2️⃣ Cart mein add karo
3️⃣ Checkout page par jao
4️⃣ Shipping address do
5️⃣ EasyPaisa se payment karo
6️⃣ Book aapke ghar tak pohanch jayegi! 📦

Koi sawal hai? Main madad ke liye hoon! 😊
""".strip()

EASYPAISA_INFO = """
EasyPaisa se payment bohot safe aur aasan hai!

👍 Security: Aapka payment completely secure hai
👍 Speed: Turant confirmation milti hai
👍 Convenience: Mobile se hi payment ho jati hai

Sirf apna 03xx mobile number do aur OTP verify karo. Itna easy hai! ✅
""".strip()

GREETING_RESPONSES = [
    "Assalam o Alaikum! Kaise hain aap? 📚",
    "Aapka swagat hai Pakistani Bookstore mein! 🎉",
    "Salaam! Kya aap koi book dhundh rahe hain?",
    "Hello! Main aapka bookstore assistant hoon. Kaise madad kar sakta hoon? 😊",
]

HELPFUL_HINTS = [
    "Shayad aap ye poochh rahe hain: 'kitne books hain?' - Humare paas 15+ books hain!",
    "Agar aapko price chahiye, toh bas book ka naam batao!",
    "Featured books dekhne ke liye home page check karo! ⭐",
    "Agar koi book out of stock hai, toh hum try karte hain restore karne ke liye!",
]


def get_bot_response(message: str) -> str:
    """Generate response based on message keywords."""
    msg_lower = message.lower()

    # Greetings
    if any(word in msg_lower for word in ["hello", "hi", "salaam", "assalam", "hey"]):
        return random.choice(GREETING_RESPONSES)

    # Book listing
    if any(word in msg_lower for word in ["book", "kitab", "books", "kya", "list"]):
        if any(word in msg_lower for word in ["available", "hai", "hain", "konsi", "categories", "category"]):
            return CATEGORIES_RESPONSE
        return BOOK_KNOWLEDGE

    # Categories
    if any(word in msg_lower for word in ["category", "categories", "type", "kind", "section"]):
        return CATEGORIES_RESPONSE

    # Prices
    if any(word in msg_lower for word in ["price", "kimat", "cost", "kitna", "pkr", "rupees"]):
        return """
Bhai, prices bohot reasonable hain! 📖

Sample prices:
• "The Kite Runner" - PKR 1,850
• "A Thousand Splendid Suns" - PKR 2,100
• "Raat Chandni" - PKR 750
• "Khawabnama" - PKR 890

Poori list ke liye books page visit karo!
"""

    # Order process
    if any(word in msg_lower for word in ["order", "kaise", "process", "karna", "khareed", "buy"]):
        return ORDER_PROCESS

    # EasyPaisa / Payment
    if any(word in msg_lower for word in ["easypaisa", "payment", "pay", "money", "currency"]):
        return EASYPAISA_INFO

    # Shipping / Delivery
    if any(word in msg_lower for word in ["shipping", "delivery", "pahunch", "lena", "time"]):
        return """
Shipping ke baare mein:

🚚 Delivery time: 3-5 business days
📍 All over Pakistan available
💰 Free delivery on orders above PKR 2,000

Simple! Aapka book safely pahunch jayega! 📦
"""

    # Contact / Help
    if any(word in msg_lower for word in ["help", "madad", "contact", "support", "himmat"]):
        return """
Bilkul! Main yahan madad ke liye hoon! 🤝

Aap ye kar sakte hain:
• Books browse karo - home page ya books page
• Search karo - title ya author se
• Cart mein add karo - book detail page se
• Checkout karo - EasyPaisa se payment

Koi aur sawal? 😊
"""

    # Thanks
    if any(word in msg_lower for word in ["thanks", "thank", "shukriya", "thnx"]):
        return "Ji, aap bahut 越来越高! Koi aur madad chahiye toh batao! 📚"

    # Default fallback
    fallback = [
        "Ji, samjha! Yaad rakhna - humare paas bohot saari Pakistani books hain. Books page check karo! 📖",
        "Interesting point! Main sirf books ke baare mein jaanta hoon. Koi book chahiye? 📚",
        "Bhai, thoda confuse ho gaya! Basics batao - book chahiye ya order process? 😊",
        random.choice(HELPFUL_HINTS),
    ]
    return random.choice(fallback)


@router.post("", response_model=ChatResponse)
async def chat(message_data: ChatMessage):
    """Handle chatbot messages with Pakistani flair."""
    response_text = get_bot_response(message_data.message)
    return ChatResponse(response=response_text)
