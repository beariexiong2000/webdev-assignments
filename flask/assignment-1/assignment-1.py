import math
from flask import Flask, jsonify

app = Flask(__name__)


def is_prime(n: int) -> bool:
    if n <= 1:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    limit = math.isqrt(n)
    for i in range(3, limit + 1, 2):
        if n % i == 0:
            return False
    return True


@app.route("/prime_number/<number_str>")
def check_prime(number_str):
    num = int(number_str)
    return jsonify({
        "Number": num,
        "isPrime": is_prime(num),
    })


if __name__ == "__main__":
    app.run(port=3000)