#!/bin/bash

# Script to enqueue n jobs to the API on port 3000

if [ -z "$1" ]; then
  echo "Usage: $0 <count>"
  exit 1
fi

COUNT=$1

curl -X POST -H "Content-Type: application/json" \
  -d "{\"count\":$COUNT}" \
  http://localhost:3000/enqueue | jq


echo
echo "Enqueued $COUNT jobs"