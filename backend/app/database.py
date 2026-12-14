import os

from sqlalchemy import create_engine

LOCAL_DATABASE_URL = (
    "postgresql+psycopg://delivery:delivery_dev_password"
    "@127.0.0.1:15432/delivery_console"
)

engine = create_engine(
    os.environ.get("DATABASE_URL", LOCAL_DATABASE_URL),
    pool_pre_ping=True,
)