"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Upload, Plus, X, Music } from "lucide-react";

export default function CreateProfilePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bio: "",
    location: "",
    experience: "",
    collaboration_type: "jam",
    available_for_hire: false,
    is_hiring: false,
    avatar_url: "",
  });

  const [instruments, setInstruments] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedInstruments, setSelectedInstruments] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  // Fetch available instruments and genres
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [instrumentsRes, genresRes] = await Promise.all([
          fetch("/api/instruments"),
          fetch("/api/genres"),
        ]);

        if (instrumentsRes.ok && genresRes.ok) {
          const instrumentsData = await instrumentsRes.json();
          const genresData = await genresRes.json();
          
          setInstruments(instrumentsData.data || []);
          setGenres(genresData.data || []);
        }
      } catch (err) {
        console.error("Failed to fetch options:", err);
      }
    };

    fetchOptions();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleInstrumentToggle = (instrument) => {
    setSelectedInstruments((prev) =>
      prev.includes(instrument)
        ? prev.filter((i) => i !== instrument)
        : [...prev, instrument]
    );
  };

  const handleGenreToggle = (genre) => {
    setSelectedGenres((prev) =>
      prev.includes(genre)
        ? prev.filter((g) => g !== genre)
        : [...prev, genre]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const profileData = {
        ...formData,
        instruments: selectedInstruments,
        genres: selectedGenres,
      };

      const response = await fetch("/api/profiles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profileData),
      });

      if (!response.ok) {
        throw new Error(`Failed to create profile: ${response.status}`);
      }

      const result = await response.json();
      if (result.success) {
        setSuccess(true);
        setTimeout(() => {
          window.location.href = `/profile/${result.data.id}`;
        }, 2000);
      } else {
        throw new Error(result.error || "Failed to create profile");
      }
    } catch (err) {
      console.error("Error creating profile:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl p-8 shadow-lg text-center max-w-md mx-auto">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Music size={32} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Profile Created Successfully!
          </h2>
          <p className="text-gray-600 mb-6">
            You'll be redirected to your profile page shortly.
          </p>
          <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <a
              href="/music"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={20} />
              <span>Back to Browse</span>
            </a>
            <div className="text-gray-400">|</div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">I</span>
              </div>
              <span className="text-xl font-bold text-gray-900">
                Create Music Profile
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Create Your Music Profile
            </h1>
            <p className="text-gray-600">
              Tell the community about yourself and what you're looking for in a
              musical collaboration.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Basic Information
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="City, State/Country"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Experience Level
                  </label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">Select experience level</option>
                    <option value="Beginner">Beginner (0-2 years)</option>
                    <option value="Intermediate">Intermediate (2-5 years)</option>
                    <option value="Advanced">Advanced (5-10 years)</option>
                    <option value="Professional">Professional (10+ years)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                About You
              </h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Tell us about your musical journey, influences, and what you're passionate about..."
                />
              </div>
            </div>

            {/* Instruments */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Instruments You Play
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {instruments.map((instrument) => (
                  <button
                    key={instrument.id}
                    type="button"
                    onClick={() => handleInstrumentToggle(instrument.name)}
                    className={`px-4 py-2 rounded-lg border transition-colors text-sm ${
                      selectedInstruments.includes(instrument.name)
                        ? "bg-purple-50 border-purple-200 text-purple-700"
                        : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {instrument.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Genres */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Genres You're Into
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {genres.map((genre) => (
                  <button
                    key={genre.id}
                    type="button"
                    onClick={() => handleGenreToggle(genre.name)}
                    className={`px-4 py-2 rounded-lg border transition-colors text-sm ${
                      selectedGenres.includes(genre.name)
                        ? "bg-purple-50 border-purple-200 text-purple-700"
                        : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {genre.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Collaboration Preferences */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Collaboration Preferences
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    What are you looking for? *
                  </label>
                  <select
                    name="collaboration_type"
                    value={formData.collaboration_type}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="jam">Jam Sessions</option>
                    <option value="band">Form a Band</option>
                    <option value="hire">Professional Work</option>
                  </select>
                </div>

                <div className="flex gap-6">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      name="available_for_hire"
                      checked={formData.available_for_hire}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                    />
                    <span className="text-gray-700">Available for hire</span>
                  </label>

                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      name="is_hiring"
                      checked={formData.is_hiring}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                    />
                    <span className="text-gray-700">Currently hiring</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating Profile...
                  </div>
                ) : (
                  "Create My Profile"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}