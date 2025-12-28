from flask import Flask, jsonify, request
from flask_cors import CORS
from db import get_db, init_db

app = Flask(__name__)
CORS(app)

@app.before_request
def setup():
    init_db()

@app.get("/api/items")
def get_items():
    db = get_db()
    items = db.execute("SELECT * FROM items").fetchall()
    db.close()
    return jsonify([dict(row) for row in items])

@app.post("/api/items")
def add_item():
    data = request.get_json()
    text = data.get("text")

    if not text:
        return jsonify(error="text required"), 400

    db = get_db()
    cur = db.execute("INSERT INTO items (text) VALUES (?)", (text,))
    db.commit()
    item_id = cur.lastrowid
    db.close()

    return jsonify(id=item_id, text=text)

@app.delete("/api/items/<int:item_id>")
def delete_item(item_id):
    db = get_db()
    db.execute("DELETE FROM items WHERE id = ?", (item_id,))
    db.commit()
    db.close()
    return jsonify(ok=True)

if __name__ == "__main__":
    app.run(debug=True)
