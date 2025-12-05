# Практична 6. Встановлення Docker,hello-world, контейнеризація застосунку, docker-compose #
# Мета роботи #

# Реалізувати багатокомпонентний веб-проєкт із використанням Docker Compose, що включає:

        API-сервер на Node.js

        Frontend на Nginx

        Базу даних PostgreSQL

        Ініціалізацію бази через SQL-скрипт

        Зв’язок між сервісами через змінні середовища 

# Використані технології #

Docker, Docker Compose

Node.js + Express

PostgreSQL

Nginx

PowerShell, curl

Використано Docker Compose для запуску трьох сервісів: API, frontend, база даних.

Ініціалізація бази даних через init.sql, який створює таблицю notes.

API підключається до Postgres через змінні середовища.

Frontend звертається до API через Nginx proxy.

VS Code показував помилки в init.sql, бо активне розширення MSSQL не підтримує синтаксис PostgreSQL. Docker виконує SQL правильно.

Всі сервіси ізольовані, мають власні Dockerfile, і запускаються одночасно.