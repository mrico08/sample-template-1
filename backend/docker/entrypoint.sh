#!/bin/sh
set -e

# Create .env from the example on first boot; real env vars (from compose) override it
if [ ! -f .env ]; then
    cp .env.example .env
fi

if [ -z "$APP_KEY" ] && ! grep -q '^APP_KEY=base64' .env; then
    php artisan key:generate --force
fi

# Wait for the database to accept connections
if [ "$DB_CONNECTION" != "sqlite" ]; then
    echo "Waiting for database at ${DB_HOST}:${DB_PORT:-3306}..."
    until php -r "new PDO('mysql:host=${DB_HOST};port=${DB_PORT:-3306}', '${DB_USERNAME}', '${DB_PASSWORD}');" 2>/dev/null; do
        sleep 2
    done
fi

php artisan migrate --force
php artisan db:seed --force
php artisan config:cache

chown -R www-data:www-data storage bootstrap/cache

exec "$@"
