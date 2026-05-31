from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    # API Keys for different providers
    openai_api_key: Optional[str] = None
    anthropic_api_key: Optional[str] = None
    deepseek_api_key: Optional[str] = None
    gemini_api_key: Optional[str] = None

    # Default model
    default_model: str = "gemini/gemini-2.0-flash"

    # Server config
    host: str = "0.0.0.0"
    port: int = 8000
    cors_origins: list[str] = ["http://localhost:3000"]

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()
