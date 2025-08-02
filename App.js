import React, { useRef } from 'react';
import './App.css';

function App() {
  const videoRef = useRef(null);

  const capture = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
    const imgBase64 = canvas.toDataURL('image/jpeg');

    const response = await fetch('http://localhost:5000/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: imgBase64 }),
    });

    const result = await response.json();
    alert(result.message);
  };

  const startCamera = () => {
    navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
      videoRef.current.srcObject = stream;
    });
  };

  return (
    <div className="container mt-5 text-center">
      <h1>Facial Authentication</h1>
      <video ref={videoRef} autoPlay className="border" width="480" height="360" />
      <br />
      <button className="btn btn-primary m-3" onClick={startCamera}>Start Camera</button>
      <button className="btn btn-success" onClick={capture}>Capture & Verify</button>
    </div>
  );
}

export default App;
