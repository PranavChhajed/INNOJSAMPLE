"use client";

import { useState, useEffect } from "react";
import {
  ArrowLeft,
  MapPin,
  Music,
  Star,
  Calendar,
  Mail,
  Phone,
  MessageCircle,
  Play,
  Share,
  Edit,
} from "lucide-react";

export default function ProfilePage() {
  const [profileId, setProfileId] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Extract profile ID from URL
    const path = window.location.pathname;
    const segments = path.split("/");
    const id = segments[segments.length - 1];
    setProfileId(id);
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!profileId) return;

      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`/api/profiles/${profileId}`);
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Profile not found");
          }
          throw new Error(`Failed to fetch profile: ${response.status}`);
        }

        const result = await response.json();
        if (result.success) {
          setProfile(result.data);
        } else {
          throw new Error(result.error || "Failed to fetch profile");
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [profileId]);

  const getCollaborationStatus = (profile) => {
    if (profile.is_hiring) {
      return {
        text: "Currently Hiring",
        color: "bg-green-100 text-green-800",
        icon: "🎯",
      };
    }
    if (profile.available_for_hire) {
      return {
        text: "Available for Hire",
        color: "bg-blue-100 text-blue-800",
        icon: "💼",
      };
    }
    if (profile.collaboration_type === "band") {
      return {
        text: "Looking for Band Members",
        color: "bg-purple-100 text-purple-800",
        icon: "🎸",
      };
    }
    if (profile.collaboration_type === "jam") {
      return {
        text: "Open for Jam Sessions",
        color: "bg-orange-100 text-orange-800",
        icon: "🎵",
      };
    }
    return {
      text: "Available",
      color: "bg-gray-100 text-gray-800",
      icon: "👋",
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-48 mb-8"></div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-32 h-32 bg-gray-300 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-8 bg-gray-300 rounded w-64 mb-4"></div>
                  <div className="h-4 bg-gray-300 rounded w-48 mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-32"></div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Profile Not Found
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <a
            href="/music"
            className="bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700 transition-colors"
          >
            Browse Musicians
          </a>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  const status = getCollaborationStatus(profile);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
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
                  InnoMate Music
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="text-gray-600 hover:text-gray-900 p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Share size={20} />
              </button>
              <button className="bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700 transition-colors flex items-center gap-2">
                <MessageCircle size={16} />
                Contact
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 mb-8">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="relative">
              <img
                src={
                  profile.avatar_url ||
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
                }
                alt={profile.name}
                className="w-32 h-32 rounded-full object-cover shadow-lg"
              />
              <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg">
                <div className="w-4 h-4 bg-green-400 rounded-full"></div>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {profile.name}
                  </h1>
                  <div className="flex items-center gap-4 text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>
                        {profile.location || "Location not specified"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>
                        {profile.experience || "No experience listed"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Star
                        size={16}
                        className="text-yellow-400 fill-current"
                      />
                      <span className="font-medium">
                        {profile.rating || "0.0"}
                      </span>
                      <span className="text-gray-500 text-sm">
                        (No reviews yet)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <div
                    className={`px-4 py-2 rounded-full text-sm font-medium ${status.color} flex items-center gap-2`}
                  >
                    <span>{status.icon}</span>
                    {status.text}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
              <p className="text-gray-700 leading-relaxed">
                {profile.bio || "No bio available for this musician."}
              </p>
            </div>

            {/* Musical Skills */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Musical Skills
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <Music size={16} />
                    Instruments
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {(profile.instruments || []).map((instrument) => (
                      <span
                        key={instrument}
                        className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {instrument}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {(profile.genres || []).map((genre) => (
                      <span
                        key={genre}
                        className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Portfolio / Samples */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Portfolio & Samples
              </h2>
              <div className="text-center py-8 text-gray-500">
                <Play size={48} className="mx-auto mb-3 text-gray-300" />
                <p>No music samples uploaded yet</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Card */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Get in Touch
              </h3>

              <div className="space-y-3">
                <button className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2">
                  <MessageCircle size={16} />
                  Send Message
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button className="border border-gray-300 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                    <Mail size={14} />
                    Email
                  </button>
                  <button className="border border-gray-300 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                    <Phone size={14} />
                    Call
                  </button>
                </div>
              </div>
            </div>

            {/* Collaboration Preferences */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Collaboration Info
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-medium capitalize">
                    {profile.collaboration_type}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Available for hire:</span>
                  <span
                    className={`font-medium ${profile.available_for_hire ? "text-green-600" : "text-gray-400"}`}
                  >
                    {profile.available_for_hire ? "Yes" : "No"}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Currently hiring:</span>
                  <span
                    className={`font-medium ${profile.is_hiring ? "text-green-600" : "text-gray-400"}`}
                  >
                    {profile.is_hiring ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </div>

            {/* Activity Stats */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Activity</h3>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Member since:</span>
                  <span className="font-medium">
                    {new Date(profile.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Last active:</span>
                  <span className="font-medium text-green-600">Online now</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Response rate:</span>
                  <span className="font-medium">95%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
