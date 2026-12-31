from flask import Flask, render_template, jsonify

app = Flask(__name__)

@app.get("/")
def home():
    return render_template("index.html")

@app.get("/health")
def health():
    return jsonify({"status": "ok", "app": "SQOT Future Engine", "version": "2.0"})

if __name__ == "__main__":
    print("\nSQOT 2.0 is running at http://127.0.0.1:5000\nPress CTRL+C to stop the server.\n")
    app.run(host="127.0.0.1", port=5000, debug=False)
