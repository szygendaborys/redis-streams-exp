while true; do
  clear
  curl -s http://localhost:3000/lag | jq
  sleep 1
done