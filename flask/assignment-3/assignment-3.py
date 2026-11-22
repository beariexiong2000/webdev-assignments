import json
from flask import Flask, jsonify, request, Response

app = Flask(__name__)

DICTIONARY_FILE = "dictionary.json"


def load_dictionary():
    with open(DICTIONARY_FILE, encoding="utf-8") as file:
        return json.load(file)


def save_dictionary(data):
    with open(DICTIONARY_FILE, "w", encoding="utf-8") as file:
        json.dump(data, file, ensure_ascii=False, indent=2)


@app.route("/add")
def add_word():
    en = request.args.get("en")
    fi = request.args.get("fi")

    if not en or not fi:
        return Response(
            response=json.dumps({"error": "Both 'en' and 'fi' query parameters are required"}),
            status=400,
            mimetype="application/json",
        )

    en_key = en.strip().lower()
    fi_val = fi.strip()

    dictionary = load_dictionary()
    dictionary[en_key] = fi_val
    save_dictionary(dictionary)

    return jsonify({
        "added": {
            "English": en_key,
            "Finnish": fi_val,
        }
    })


@app.route("/translate/<word>")
def translate(word):
    dictionary = load_dictionary()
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
    dictionary = load_dictionary()
    return jsonify(list(dictionary.keys()))


if __name__ == "__main__":
    app.run(port=3000)