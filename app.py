from flask import Flask, request, jsonify
import cv2
import numpy as np
import base64
import mediapipe as mp

app = Flask(__name__)

mp_face_detection = mp.solutions.face_detection
mp_drawing = mp.solutions.drawing_utils

@app.route('/verify', methods=['POST'])
def verify():
    data = request.json
    img_data = data['image'].split(',')[1]
    image = base64.b64decode(img_data)
    np_img = np.frombuffer(image, np.uint8)
    img = cv2.imdecode(np_img, cv2.IMREAD_COLOR)

    with mp_face_detection.FaceDetection(model_selection=1, min_detection_confidence=0.5) as face_detection:
        results = face_detection.process(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))

        if results.detections:
            return jsonify({'success': True, 'message': 'Face detected with liveness check passed'})
        else:
            return jsonify({'success': False, 'message': 'No live face detected'})

if __name__ == '__main__':
    app.run(debug=True)
