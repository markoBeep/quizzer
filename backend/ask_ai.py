import anthropic
import dotenv

dotenv.load_dotenv()

client = anthropic.Anthropic()

message = client.messages.create(
    model="claude-haiku-5-5",
    max_tokens=300,
    messages=[
        {
            "role": "user",
            "content": "How to make my 20 year old girl friend laugh?"
        }
    ]
)

for block in message.content:
    if block.type == "text":
        print(block.text)

print(message.usage)