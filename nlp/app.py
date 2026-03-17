from fastapi import FastAPI
from pythainlp.tokenize import word_tokenize

app = FastAPI()

IGNORE_WORDS = ["บาท"]

@app.post("/parse-expense")
def parse_expense(data: dict):

    text = data["text"]

    tokens = word_tokenize(text)

    item = None
    amount = None

    for i, token in enumerate(tokens):

        token = token.strip()

        if not token:
            continue

        if token.isdigit():
            amount = int(token)

            # หา item ก่อนหน้า
            j = i - 1
            while j >= 0:
                prev = tokens[j].strip()

                if prev and prev not in IGNORE_WORDS and not prev.isdigit():
                    item = prev
                    break

                j -= 1

    return {
        "item": item,
        "amount": amount
    }