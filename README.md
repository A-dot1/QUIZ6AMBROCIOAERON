# Appliance Repair Services Marketplace

Quickstart guide for running the full stack project with seeded demo accounts.

## Tech Stack
- Backend: Django + Django REST Framework + SimpleJWT
- Frontend: React + Redux Toolkit
- Database: SQLite (default)

## 1. Backend Setup
Run in `backend/`:

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend URL:
- `http://127.0.0.1:8000`

## 2. Frontend Setup
Run in `frontend/`:

```bash
npm install
npm start
```

Frontend URL:
- `http://localhost:3000`

## 3. Seeded Accounts (created by migration)
The migration `backend/services/migrations/0003_seed_initial_accounts_and_services.py` seeds the following users:

### Admin account
- Email: `admin.seed@example.com`
- Password: `AdminSeed123!`
- Role: `admin`

### Seller account
- Email: `seller.seed@example.com`
- Password: `SellerSeed123!`
- Role: `seller`
- Merchant ID: `SEEDSELLER01`

## 4. Seeded Seller Services
The seller account includes 3 preloaded services:
- Refrigerator Repair
- Washing Machine Repair
- Air Conditioner Maintenance

## 5. API Notes
- Login endpoint: `POST /api/v1/users/login/`
- Logout endpoint: `POST /api/v1/users/logout/`
- Service list endpoint: `GET /api/v1/services/list/`

## 6. Admin Panel
- URL: `http://127.0.0.1:8000/admin/`
- You can log in using the seeded admin account above.
