from flask import Flask, jsonify
from flask_cors import CORS
import cv2
from ultralytics import YOLO

app = Flask(__name__)
CORS(app)

model = YOLO("yolov8n.pt")

cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)

@app.route("/detect")
def detect():

    ret, frame = cap.read()

    if not ret:
        return jsonify({"event":"normal"})

    results = model(frame)[0]

    person_count = 0
    phone_detected = False

    for box in results.boxes:

        cls = int(box.cls[0])
        label = model.names[cls]

        if label == "person":
            person_count += 1

        if label == "cell phone":
            phone_detected = True

    # detection logic
    if person_count > 1:
        return jsonify({"event":"multiple persons detected"})

    if phone_detected:
        return jsonify({"event":"phone detected"})

    return jsonify({"event":"normal"})


if __name__ == "__main__":
    app.run(port=5000)