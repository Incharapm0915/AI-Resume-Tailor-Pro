from database import Base, engine
from models import User, Resume, Job, Log

print("Creating tables...")
Base.metadata.create_all(bind=engine)
print("✅ All tables created successfully!")