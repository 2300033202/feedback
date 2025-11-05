import React, { useEffect, useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaHome, FaPlusSquare, FaRegFileAlt, FaUser, FaCamera, FaEdit, FaCheckCircle
} from "react-icons/fa";

// ------------------ Header ------------------
const HeaderBar = ({ username, onLogout }) => (
  <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600 shadow h-[60px] flex items-center px-7">
    <span className="text-2xl font-extrabold text-white">Grievance Portal</span>
    <div className="ml-auto flex items-center gap-3">
      <span className="text-white text-base md:text-lg">Welcome, {username || "User"}</span>
      <button
        className="ml-3 bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white font-semibold py-2 px-6 rounded-full text-base shadow"
        onClick={onLogout}
      >
        Logout
      </button>
    </div>
  </header>
);

// ------------------ Bottom Nav ------------------
const CenteredBottomNav = ({ active }) => (
  <nav className="fixed bottom-5 w-full z-50 flex justify-center pointer-events-none">
    <div
      className="pointer-events-auto flex justify-between items-center
        rounded-[2.2rem] shadow-xl bg-white/95 border border-gray-100
        px-7 py-2 max-w-[420px] w-[90vw]"
    >
      <Link to="/dashboard" className={`flex flex-col items-center mx-2 ${active === "dashboard" ? "text-blue-600" : "text-gray-700 hover:text-pink-500"}`}><FaHome size={24} /><span className="text-xs mt-1">Dashboard</span></Link>
      <Link to="/complaints" className={`flex flex-col items-center mx-2 ${active === "complaints" ? "text-blue-600" : "text-gray-700 hover:text-pink-500"}`}><FaPlusSquare size={24} /><span className="text-xs mt-1">Submit</span></Link>
      <Link to="/mycomplaints" className={`flex flex-col items-center mx-2 ${active === "mycomplaints" ? "text-blue-600" : "text-gray-700 hover:text-pink-500"}`}><FaRegFileAlt size={24} /><span className="text-xs mt-1">My Complaints</span></Link>
      <Link to="/profile" className={`flex flex-col items-center mx-2 ${active === "profile" ? "text-blue-600" : "text-gray-700 hover:text-pink-500"}`}><FaUser size={24} /><span className="text-xs mt-1">Profile</span></Link>
    </div>
  </nav>
);

// ------------------ Profile Page ------------------
export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [profilePic, setProfilePic] = useState("");
  const fileInputRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:8419/users/profile", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (res.status === 401 || res.status === 403) {
          alert("Session expired. Please login again.");
          localStorage.clear();
          navigate("/login");
          return;
        }

        const data = await res.json();
        setProfile(data);
      } catch (err) {
        console.error("Profile fetch failed:", err);
        setError("Failed to load profile.");
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfilePic(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const saveProfile = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:8419/users/update", {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: profile.phone,
          address: profile.address,
        }),
      });
      if (!res.ok) throw new Error("Update failed");
      setError("✅ Profile updated successfully!");
      setEditing(false);
      setTimeout(() => setError(""), 2500);
    } catch {
      setError("❌ Failed to update profile.");
    }
  };

  if (!profile)
    return (
      <div className="flex justify-center items-center min-h-screen text-lg">
        Loading profile...
      </div>
    );

  return (
    <>
      <HeaderBar username={profile.fullname} onLogout={handleLogout} />
      <main className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 pt-[80px] flex flex-col items-center pb-32">
        <div className="w-full max-w-[480px] my-8 px-3">
          <div className="relative bg-white/90 rounded-[2.5rem] shadow-xl p-8 text-center">
            {error && (
              <div className={`mb-4 rounded-xl p-3 font-semibold ${error.includes("✅") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {error}
              </div>
            )}

            {/* Profile Picture */}
            <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-pink-400 flex items-center justify-center bg-gradient-to-br from-pink-100 to-purple-100 shadow-lg">
              {profilePic ? (
                <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <FaUser className="w-[90%] h-[90%] text-purple-200" />
              )}
              <button
                onClick={() => fileInputRef.current.click()}
                className="absolute bottom-0 right-0 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white p-2 rounded-full shadow-md hover:scale-105 transition-transform"
              >
                <FaCamera size={18} />
              </button>
              <input type="file" ref={fileInputRef} accept="image/*" className="hidden" onChange={handleFileSelect} />
            </div>

            <h2 className="text-2xl font-extrabold mt-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              {profile.fullname}
            </h2>
            <p className="text-sm text-gray-500 mt-1">Verified {profile.role}</p>

            {/* Profile Details */}
            <div className="text-left mt-6 space-y-2 text-gray-700">
              <p><strong>Email:</strong> {profile.email}</p>
              <p><strong>Phone:</strong>{" "}
                {editing ? (
                  <input
                    type="text"
                    className="border p-1 rounded-lg w-48"
                    value={profile.phone || ""}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  />
                ) : profile.phone || "--"}
              </p>
              <p><strong>Address:</strong>{" "}
                {editing ? (
                  <input
                    type="text"
                    className="border p-1 rounded-lg w-48"
                    value={profile.address || ""}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                  />
                ) : profile.address || "--"}
              </p>
            </div>

            {!editing ? (
              <button
                className="mt-6 py-3 px-8 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white rounded-2xl font-bold shadow hover:scale-105 transition-transform text-base flex items-center gap-2 mx-auto"
                onClick={() => setEditing(true)}
              >
                <FaEdit /> Edit Profile
              </button>
            ) : (
              <button
                className="mt-6 py-3 px-8 bg-gradient-to-r from-green-400 to-purple-400 text-white rounded-2xl font-bold shadow hover:scale-105 transition-transform text-base flex items-center gap-2 mx-auto"
                onClick={saveProfile}
              >
                <FaCheckCircle /> Save Changes
              </button>
            )}
          </div>
        </div>
        <CenteredBottomNav active="profile" />
      </main>
    </>
  );
}
