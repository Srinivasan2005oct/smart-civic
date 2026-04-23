import React, { useRef, useState, useEffect, useCallback } from "react";
import Webcam from "react-webcam";
import "./ComplaintForm.css";

function ComplaintForm() {
  const webcamRef = useRef(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [hasCameraError, setHasCameraError] = useState(false);
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState("Pothole");
  const [submitStatus, setSubmitStatus] = useState("Click capture to start");
  const [loading, setLoading] = useState(false);

  const reverseGeocode = useCallback(async (lat, lon) => {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&addressdetails=1`);
      const data = await res.json();
      return data.display_name || `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
    } catch {
      return `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
    }
  }, []);

  const getLocationAndPlaceName = useCallback(() => {
    return new Promise(async (resolve, reject) => {
      setLocationLoading(true);
      setSubmitStatus("📍 Detecting location...");
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          const placeName = await reverseGeocode(lat, lon);
          setLocation({ lat, lon, placeName });
          setLocationLoading(false);
          setSubmitStatus("✅ Ready to submit!");
          resolve();
        },
        (err) => {
          setLocationLoading(false);
          setSubmitStatus("❌ Allow location access");
          reject(err);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  }, [reverseGeocode]);

  const capture = useCallback(async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      setSubmitStatus("❌ No image captured");
      return;
    }

    setImage(imageSrc);
    setSubmitStatus("📸 Photo OK! Getting address...");
    try {
      await getLocationAndPlaceName();
    } catch (e) {
      setSubmitStatus("❌ Location failed");
    }
  }, [getLocationAndPlaceName]);

  const copyLocation = useCallback(async () => {
    if (location) {
      const locStr = `${location.placeName} (${location.lat.toFixed(6)}, ${location.lon.toFixed(6)})`;  
      await navigator.clipboard.writeText(locStr);
      setSubmitStatus("📋 Copied!");
      setTimeout(() => setSubmitStatus("✅ Ready!"), 1500);
    }
  }, [location]);

  const submitComplaint = useCallback(async () => {
    if (!image || !location || !name || !phone) {
      setSubmitStatus("❌ Fill name, phone, capture photo, allow location");
      return;
    }

    setLoading(true);
    setSubmitStatus("🚀 Submitting...");
    try {
      const res = await fetch("http://localhost:5000/complaint", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          name, phone, category, placeName: location.placeName,
          latitude: location.lat, longitude: location.lon,
          image, status: "Pending"
        })
      });
      if (res.ok) {
        setSubmitStatus("✅ Success! 🎉");
        setTimeout(() => {
          setImage(null);
          setLocation(null);
          setName('');
          setPhone('');
          setCategory("Pothole");
          setSubmitStatus("Ready for next complaint");
        }, 3000);
      } else {
        setSubmitStatus("❌ Server error");
      }
    } catch {
      setSubmitStatus("❌ Network error");
    }
    setLoading(false);
  }, [image, location, name, phone, category]);

  const handleUserMedia = useCallback(() => {
    setHasCameraError(false);
    setCameraReady(true);
    setSubmitStatus("✅ Camera OK - click capture");
  }, []);

  const handleUserMediaError = useCallback(() => {
    setHasCameraError(true);
    setSubmitStatus("⚠️ Enable camera permission");
  }, []);

  useEffect(() => {
    return () => {
      if (webcamRef.current?.video?.srcObject) {
        webcamRef.current.video.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="complaint-form">
      <div className="form-card">
        <h2>Register Complaint</h2>

        <div className="webcam-container">
          <div className={`camera-status ${hasCameraError ? 'error' : !cameraReady ? 'loading' : 'ready'}`}>
            {hasCameraError ? '⚠️ Camera' : !cameraReady ? '🔄 Camera' : '✅ Camera'}
          </div>
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            width={640}
            height={480}
            videoConstraints={{ facingMode: "environment" }}
            mirrored={false}
            onUserMedia={handleUserMedia}
            onUserMediaError={handleUserMediaError}
          />
        </div>

        <button 
          className="btn btn-primary full-width button-capture" 
          onClick={capture}
          style={{margin: '2rem 0', padding: '1.5rem'}}
        >
          📸 Capture Live Photo
        </button>

        {image && (
          <div className="captured-image">
            <img src={image} alt="Preview" className="preview-image" />
            <button className="btn btn-secondary full-width" onClick={() => setImage(null)} style={{marginTop: '1rem'}}>
              📸 Retake
            </button>
          </div>
        )}

        {locationLoading && (
          <div className="location-section">
            <div className="spinner geo-spinner"></div>
            <span>📍 Address lookup...</span>
          </div>
        )}

        {location && (
          <div className="location-section">
            <div className="location-display">
              📍 <strong>{location.placeName}</strong>
              <div>({location.lat.toFixed(4)}, {location.lon.toFixed(4)})</div>
            </div>
            <button className="btn btn-outline copy-btn" onClick={copyLocation}>
              📋 Copy
            </button>
          </div>
        )}

        <div className="form-group">
          <input 
            className="form-input" 
            placeholder="Full Name *" 
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <input 
            className="form-input" 
            type="tel" 
            placeholder="Phone Number *" 
            value={phone}
            onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0,12))}
            maxLength="12"
          />
        </div>

        <div className="form-group">
          <select className="form-input" value={category} onChange={e => setCategory(e.target.value)}>
            <option>Pothole</option>
            <option>Garbage</option>
            <option>Streetlight</option>
            <option>Water Leak</option>
            <option>Drain</option>
          </select>
        </div>

        <div className={`status-message ${submitStatus.includes('✅') || submitStatus.includes('🎉') ? 'success' : ''}`}>
          {submitStatus}
        </div>

        <button 
          className="btn btn-primary submit-btn full-width" 
          onClick={submitComplaint}
          disabled={loading}
          style={{position: 'relative', zIndex: 1000, pointerEvents: 'auto'}}
        >
          {loading ? '⏳ Sending...' : '✅ Submit Complaint'}
        </button>
      </div>
    </div>
  );
}

export default ComplaintForm;
