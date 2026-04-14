import React, { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { useNavigate } from "react-router-dom";

const socket = io("http://localhost:5000");

function VideoCall({ roomId }) {
  const navigate = useNavigate();

  const localVideo = useRef();
  const remoteVideo = useRef();
  const peerConnection = useRef(null);
  const localStream = useRef(null);

  useEffect(() => {
    startVideo();

    socket.emit("join-room", roomId);

    socket.on("user-joined", async (userId) => {
      const offer = await peerConnection.current.createOffer();
      await peerConnection.current.setLocalDescription(offer);

      socket.emit("offer", { offer, to: userId });
    });

    socket.on("offer", async ({ offer, from }) => {
      await peerConnection.current.setRemoteDescription(offer);

      const answer = await peerConnection.current.createAnswer();
      await peerConnection.current.setLocalDescription(answer);

      socket.emit("answer", { answer, to: from });
    });

    socket.on("answer", async ({ answer }) => {
      await peerConnection.current.setRemoteDescription(answer);
    });

    socket.on("ice-candidate", async ({ candidate }) => {
      try {
        await peerConnection.current.addIceCandidate(candidate);
      } catch (e) {
        console.error("ICE error:", e);
      }
    });

    // Cleanup when component unmounts
    return () => {
      socket.off("user-joined");
      socket.off("offer");
      socket.off("answer");
      socket.off("ice-candidate");

      handleCleanup();
    };
  }, [roomId]);

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      localStream.current = stream;
      localVideo.current.srcObject = stream;

      peerConnection.current = new RTCPeerConnection();

      stream.getTracks().forEach((track) => {
        peerConnection.current.addTrack(track, stream);
      });

      peerConnection.current.ontrack = (event) => {
        remoteVideo.current.srcObject = event.streams[0];
      };

      peerConnection.current.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit("ice-candidate", {
            candidate: event.candidate,
          });
        }
      };
    } catch (error) {
      console.error("Error accessing media devices:", error);
      alert("Camera/Microphone access denied");
    }
  };

  // 🔴 CLEANUP FUNCTION
  const handleCleanup = () => {
    // Stop camera & mic
    if (localStream.current) {
      localStream.current.getTracks().forEach((track) => track.stop());
    }

    // Close peer connection
    if (peerConnection.current) {
      peerConnection.current.close();
    }

    // Disconnect socket
    socket.disconnect();
  };

  // 🔴 END CALL FUNCTION
  const handleEndCall = () => {
    handleCleanup();

    const user = JSON.parse(localStorage.getItem("user"));

    if (user?.role === "employer") {
      navigate("/employer/dashboard");
    } else {
      navigate("/jobseeker/dashboard");
    }
  };

  return (
    <div className="video-container">
      <h2 className="title">🎥 Video Interview Room</h2>

      <div className="video-grid">
        <div className="video-box">
          <p>You</p>
          <video ref={localVideo} autoPlay muted />
        </div>

        <div className="video-box">
          <p>Recuriter</p>
          <video ref={remoteVideo} autoPlay />
        </div>
      </div>

      <div className="controls">
        <button className="end-btn" onClick={handleEndCall}>
          End Call
        </button>
      </div>

      {/* CSS */}
      <style>{`
        body {
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
          background: linear-gradient(135deg, #667eea, #764ba2);
        }

        .video-container {
          text-align: center;
          padding: 30px;
          color: white;
        }

        .title {
          margin-bottom: 20px;
        }

        .video-grid {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .video-box {
          background: rgba(255, 255, 255, 0.1);
          padding: 15px;
          border-radius: 12px;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }

        .video-box p {
          margin-bottom: 8px;
          font-size: 14px;
        }

        video {
          width: 320px;
          height: 240px;
          border-radius: 10px;
          background: black;
        }

        .controls {
          margin-top: 20px;
        }

        .end-btn {
          background: #dc3545;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
        }

        .end-btn:hover {
          background: #c82333;
        }

        @media (max-width: 768px) {
          video {
            width: 100%;
            height: auto;
          }
        }
      `}</style>
    </div>
  );
}

export default VideoCall;