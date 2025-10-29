from flask import Flask, request, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)  # ✅ allows React to connect

@app.route("/schedule", methods=["POST"])
def schedule():
    data = request.get_json()
    jobs = data.get("jobs", [])

    if not jobs:
        return jsonify({"result": "No jobs received."})

    # 🧠 Simple energy-efficient scheduling logic
    servers = [{"id": i + 1, "users": 0, "energy": 0, "jobs": []} for i in range(3)]
    for job in sorted(jobs, key=lambda x: x["energy"]):
        best_server = min(servers, key=lambda s: s["energy"])
        best_server["jobs"].append(job["name"])
        best_server["users"] += int(job["users"])
        best_server["energy"] += int(job["energy"])

    # 🧾 Format output
    result_text = "SERVER UTILIZATION REPORT\n\n"
    for s in servers:
        result_text += (
            f"Server {s['id']}:\n"
            f"  Jobs → {', '.join(s['jobs']) or 'None'}\n"
            f"  Total Users → {s['users']}\n"
            f"  Energy Used → {s['energy']} kWh\n\n"
        )

    total_energy = sum(s["energy"] for s in servers)
    result_text += f"⚡ Total Energy Consumed: {total_energy} kWh\n"
    result_text += "✅ Energy-efficient scheduling complete."

    return jsonify({"result": result_text})

if __name__ == "__main__":
    app.run(debug=True)
