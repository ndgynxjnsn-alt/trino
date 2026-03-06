#!/bin/bash
set -e

echo "Waiting for Trino to be ready..."
until docker compose exec trino trino --execute "SELECT 1" &>/dev/null; do
  sleep 2
done

echo "Trino is ready. Creating federated view..."
docker compose exec trino trino --file /etc/trino/create_view.sql

echo ""
echo "Done! Query the view with:"
echo "  docker compose exec trino trino --execute 'SELECT * FROM memory.default.employee_overview'"
