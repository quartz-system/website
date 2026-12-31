# Store moderation

Run the Python service behind nginx with the supplied systemd unit. Install the service files outside the web root. Include reviews.nginx inside the TLS store server. Define `limit_req_zone $binary_remote_addr zone=quartz_feedback:1m rate=10r/m;` in the nginx http block.

On the VPS, run the following as an administrator to inspect submissions. Use the ID in the output for approve or delete. Approved entries appear publicly. Never execute submitted content.

```sh
cd /var/lib/quartz-reviews
python3 -I /srv/quartz/services/reviews.py pending
python3 -I /srv/quartz/services/reviews.py approve ID
python3 -I /srv/quartz/services/reviews.py delete ID
```

Back up reviews.db independently of deployments. Anonymous feedback is unverified. Rating zero means a comment without a rating.
