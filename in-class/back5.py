from flask import Flask, Response, request, send_from_directory
import json

# 初始化 Flask 应用实例
app = Flask(__name__)


# 1. 示例 API 路由：计算加法或求和（对应图中上半部分片段）
@app.route("/sum")
def calculate_sum():
    # 这里可以接收请求参数并计算总和
    # total_sum = ...
    response_data = {
        "status": "success",
        "result": "total_sum",
    }
    return response_data


# 2. 示例 API 路由：计算减法，支持动态路由传参 <number1> 和 <number2>
@app.route("/minus/<number1>/<number2>")
def calculate_minus(number1, number2):
    try:
        # 将传入的字符串参数转换为浮点数并计算减法
        response = {
            "number1": number1,
            "number2": number2,
            "result": float(number1) - float(number2),
        }
        return response
    except ValueError:
        # 如果用户传的不是有效数字，捕获异常并返回 400 错误提示
        response = {
            "message": "Invalid number given",
            "status": 400,
        }
        json_response = json.dumps(response)
        http_response = Response(
            response=json_response, status=400, mimetype="application/json"
        )
        return http_response


# 3. 静态页面托管路由：访问 /home 时自动返回 static 文件夹下的 index.html 首页
@app.route("/home")
def serve_home():
    return send_from_directory(app.static_folder, "index.html")


# 4. 全局 404 错误处理器：当用户访问了不存在的网址时触发
@app.errorhandler(404)
def page_not_found(error_code):
    response = {
        "error": "Not Found",
        "message": "The requested URL was not found on the server.",
        "status": 404,
    }
    return response, 404


# 5. 主程序入口：当直接运行此文件时，启动开发服务器并监听 3000 端口
if __name__ == "__main__":
    app.run(debug=True, port=3000)