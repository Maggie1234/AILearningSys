import json
from typing import AsyncGenerator
import litellm
from app.config import settings


async def generate_completion_stream(
    messages: list[dict],
    model: str | None = None,
    temperature: float = 0.7,
    max_tokens: int = 4096,
) -> AsyncGenerator[str, None]:
    """Generate a streaming completion using LiteLLM."""
    model = model or settings.default_model

    response = await litellm.acompletion(
        model=model,
        messages=messages,
        stream=True,
        temperature=temperature,
        max_tokens=max_tokens,
    )
    async for chunk in response:
        content = chunk.choices[0].delta.content
        if content:
            yield content


async def generate_completion(
    messages: list[dict],
    model: str | None = None,
    temperature: float = 0.7,
    max_tokens: int = 4096,
) -> str:
    """Generate a non-streaming completion using LiteLLM."""
    model = model or settings.default_model

    response = await litellm.acompletion(
        model=model,
        messages=messages,
        stream=False,
        temperature=temperature,
        max_tokens=max_tokens,
    )
    return response.choices[0].message.content


async def generate_json(
    messages: list[dict],
    model: str | None = None,
    temperature: float = 0.3,
    max_tokens: int = 8192,
) -> dict:
    """Generate a JSON response from the LLM."""
    model = model or settings.default_model

    # Add JSON instruction to system message
    json_instruction = "\nYou must respond with valid JSON only. No markdown, no explanation, just pure JSON."
    if messages and messages[0]["role"] == "system":
        messages[0]["content"] += json_instruction
    else:
        messages.insert(0, {"role": "system", "content": json_instruction})

    response = await litellm.acompletion(
        model=model,
        messages=messages,
        stream=False,
        temperature=temperature,
        max_tokens=max_tokens,
    )

    content = response.choices[0].message.content
    # Strip markdown code fences if present
    if content.startswith("```"):
        content = content.split("\n", 1)[1]
        if content.endswith("```"):
            content = content[:-3]

    return json.loads(content)
