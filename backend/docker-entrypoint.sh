#!/bin/bash
set -e

echo "⏳ Aguardando banco de dados..."
until php artisan db:monitor --databases=mysql 2>/dev/null; do
  sleep 2
done

echo "✅ Banco conectado!"

echo "🔧 Rodando migrations..."
php artisan migrate --force

echo "⚙️  Otimizando aplicação..."
php artisan config:cache
php artisan route:cache

echo "🚀 Backend pronto!"
exec "$@"
