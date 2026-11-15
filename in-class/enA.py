# 报错执行：  python in-class/static/enA.py
# create the flask and establish the local server
from flask import Flask, Response, send_from_directory, request
import json

app = Flask(__name__)

# define endpoint /home
@app.route("/")
def serve_home():
    return send_from_directory("static", "index.html")

# define endpoint /plus (带有 try...except 容错保护)
@app.route("/plus")
def calculate_sum():
    try:
        # 获取参数
        arguments = request.args
        number1 = float(arguments.get("number1"))
        number2 = float(arguments.get("number2"))

        # 正常计算逻辑
        response_data = {
            "number1": number1,
            "number2": number2,
            "result": number1 + number2
        }
        return response_data

    except (TypeError, ValueError):
        # 如果用户输入的不是数字（比如输入了字母 abc），会触发这里的错误拦截
        error_response = {
            "message": "Invalid number given. Please provide valid numbers for calculation.",
            "status": 400
        }
        # 将错误信息转成 JSON 并返回 400 状态码
        return json.dumps(error_response), 400, {"ContentType": "application/json"}

# error handler (404 错误处理)
@app.errorhandler(404)
def page_not_found(error_code):
    response = {
        "message": "Invalid endpoint",
        "status": 404
    }
    json_response = json.dumps(response)
    http_response = Response(json_response, status=404, mimetype="application/json")
    return http_response

# start app
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=3000, use_reloader=True)