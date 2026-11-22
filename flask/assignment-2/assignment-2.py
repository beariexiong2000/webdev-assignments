import json
from flask import Flask, jsonify, Response

app = Flask(__name__)

with open("dictionary.json", encoding="utf-8") as file:
    dictionary = json.load(file)


@app.route("/translate/<word>")
def translate(word):
    key = word.lower()
    if key in dictionary:
        return jsonify({
            "English": word,
            "Finnish": dictionary[key],
        })
    return Response(
        response=json.dumps({"error": "Word not found"}),
        status=404,
        mimetype="application/json",
    )


@app.route("/words")
def list_words():
    return jsonify(list(dictionary.keys()))


if __name__ == "__main__":
    app.run(port=3000)