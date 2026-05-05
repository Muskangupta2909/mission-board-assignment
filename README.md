# Mission Board (assessment scaffold)

Minimal Django REST Framework API + React (Vite) UI for local exercise.

## Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 0.0.0.0:8000
```

Create a token for the UI (example):

```bash
.venv/bin/python manage.py shell -c "from django.contrib.auth import get_user_model; from rest_framework.authtoken.models import Token; U=get_user_model(); u=U.objects.first(); Token.objects.get_or_create(user=u); print(Token.objects.get(user=u).key)"
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Sign in with the API user credentials; the UI stores the returned DRF token in `localStorage`.

## Note for organizers

See `evaluator/ANSWER_KEY.txt` for known issues in this scaffold (not for candidates).
