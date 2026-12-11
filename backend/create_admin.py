
from app.database import SessionLocal
from app.models.user import User
from app.security import hash_password


db = SessionLocal()

try:
    existing_admin = db.query(User).filter(
        User.username == "admin"
    ).first()

    if existing_admin:
        print("Akun admin sudah tersedia.")
    else:
        admin = User(
            username="admin",
            full_name="Administrator SIPDAA",
            email="admin@sipdaa.local",
            hashed_password=hash_password("AdminSIPDAA123!"),
            role="admin",
            is_active=True
        )

        db.add(admin)
        db.commit()

        print("Akun admin berhasil dibuat.")

finally:
    db.close()
