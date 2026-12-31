"""Small moderated store feed. Only the local administrator can publish."""
import json
import sqlite3
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer

db = sqlite3.connect('reviews.db')
db.row_factory = sqlite3.Row
db.execute('''CREATE TABLE IF NOT EXISTS feedback(
    id INTEGER PRIMARY KEY, app TEXT, version TEXT, rating INTEGER,
    comment TEXT, posted TEXT DEFAULT CURRENT_DATE, public INTEGER DEFAULT 0)''')
apps = {'xonotic': '0.8.6'}


class Reviews(BaseHTTPRequestHandler):
    def reply(self, code, value):
        body = json.dumps(value).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        app = self.path.removeprefix('/reviews/')
        if app not in apps:
            return self.reply(404, {})
        rows = db.execute('SELECT version,rating,comment,posted FROM feedback '
                          'WHERE app=? AND public=1 ORDER BY id DESC LIMIT 50', (app,))
        self.reply(200, [dict(row) for row in rows])

    def do_POST(self):
        app = self.path.removeprefix('/reviews/')
        if app not in apps:
            return self.reply(404, {})
        if self.headers.get('Origin') != 'https://store.quartz-os.org' or self.headers.get_content_type() != 'application/json':
            return self.reply(403, {})
        try:
            size = int(self.headers.get('Content-Length', 0))
            if not 0 < size <= 8192:
                return self.reply(413, {})
            data = json.loads(self.rfile.read(size).decode())
            if not isinstance(data, dict) or not isinstance(data.get('comment'), str):
                return self.reply(400, {})
            comment, rating = data['comment'].strip(), data.get('rating')
            comment.encode()
            if not 1 <= len(comment) <= 1200 or type(rating) is not int or not 0 <= rating <= 5:
                return self.reply(400, {})
        except (ValueError, RecursionError):
            return self.reply(400, {})
        if db.execute('SELECT count(*) FROM feedback WHERE public=0').fetchone()[0] >= 500:
            return self.reply(503, {})
        with db:
            db.execute('INSERT INTO feedback(app,version,rating,comment) VALUES(?,?,?,?)',
                       (app, apps[app], rating, comment))
        self.reply(202, {'pending': True})


if sys.argv[1:] == ['serve']:
    HTTPServer(('127.0.0.1', 18731), Reviews).serve_forever()
elif sys.argv[1:] == ['pending']:
    for row in db.execute('SELECT * FROM feedback WHERE public=0'):
        print(json.dumps(dict(row)))
elif len(sys.argv) == 3 and sys.argv[1] in ('approve', 'delete'):
    with db:
        query = 'UPDATE feedback SET public=1 WHERE id=?' if sys.argv[1]=='approve' else 'DELETE FROM feedback WHERE id=?'
        if not db.execute(query, (int(sys.argv[2]),)).rowcount:
            sys.exit('Unknown review')
else:
    sys.exit('Use serve, pending, approve ID or delete ID')
