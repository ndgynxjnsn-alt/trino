#!/bin/bash
set -e

HOST="http://opensearch:9200"

# Wait for OpenSearch to be ready
until curl -s "$HOST/_cluster/health" | grep -q '"status"'; do
  echo "Waiting for OpenSearch..."
  sleep 2
done

echo "OpenSearch is ready. Creating index and seeding data..."

# Create the projects index with explicit mapping
curl -s -X PUT "$HOST/projects" -H 'Content-Type: application/json' -d '{
  "mappings": {
    "properties": {
      "project_name":  { "type": "keyword" },
      "employee_id":   { "type": "integer" },
      "budget":        { "type": "double"  },
      "status":        { "type": "keyword" }
    }
  }
}'

# Seed documents
curl -s -X POST "$HOST/projects/_bulk" -H 'Content-Type: application/x-ndjson' -d '
{"index":{"_id":"1"}}
{"project_name":"Cloud Migration","employee_id":1,"budget":250000.00,"status":"active"}
{"index":{"_id":"2"}}
{"project_name":"Brand Refresh","employee_id":2,"budget":80000.00,"status":"active"}
{"index":{"_id":"3"}}
{"project_name":"Data Pipeline","employee_id":3,"budget":150000.00,"status":"completed"}
{"index":{"_id":"4"}}
{"project_name":"Cost Optimization","employee_id":4,"budget":60000.00,"status":"active"}
{"index":{"_id":"5"}}
{"project_name":"SEO Overhaul","employee_id":5,"budget":45000.00,"status":"planned"}
'

echo ""
echo "OpenSearch seeding complete."
