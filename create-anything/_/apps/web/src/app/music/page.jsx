"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  MapPin,
  Music,
  Users,
  Star,
  ArrowLeft,
  Play,
} from "lucide-react";

export default function MusicCollaborationPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch profiles from API
  const fetchProfiles = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (searchTerm) params.append("search", searchTerm);
      if (selectedFilter !== "all")
        params.append("collaborationType", selectedFilter);

      const response = await fetch(`/api/profiles?${params}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch profiles: ${response.status}`);
      }

      const result = await response.json();
      if (result.success) {
        setProfiles(result.data);
      } else {
        throw new Error(result.error || "Failed to fetch profiles");
      }
    } catch (err) {
      console.error("Error fetching profiles:", err);
      setError("Failed to load profiles. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, [selectedFilter, searchTerm]);

  // Debounced search
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchProfiles();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const filterOptions = [
    { id: "all", label: "All Musicians", count: profiles.length },
    {
      id: "band",
      label: "Form a Band",
      count: profiles.filter((p) => p.collaboration_type === "band").length,
    },
    {
      id: "jam",
      label: "Jam Sessions",
      count: profiles.filter((p) => p.collaboration_type === "jam").length,
    },
    {
      id: "hire",
      label: "Available for Hire",
      count: profiles.filter((p) => p.available_for_hire).length,
    },
    {
      id: "hiring",
      label: "Currently Hiring",
      count: profiles.filter((p) => p.is_hiring).length,
    },
  ];

  const getCollaborationBadge = (profile) => {
    if (profile.is_hiring) {
      return (
        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
          Hiring
        </span>
      );
    }
    if (profile.available_for_hire) {
      return (
        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
          Available
        </span>
      );
    }
    if (profile.collaboration_type === "band") {
      return (
        <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
          Band
        </span>
      );
    }
    if (profile.collaboration_type === "jam") {
      return (
        <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
          Jam
        </span>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <a
                href="/"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft size={20} />
                <span>Back to Home</span>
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

            <a
              href="/music/create-profile"
              className="bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700 transition-colors"
            >
              Create Profile
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-purple-700 to-pink-600 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Find Your Perfect Music Collaborator
          </h1>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto mb-8">
            Connect with musicians, form bands, find jam partners, or hire
            talented artists for your projects.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search by name, instrument, or genre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-8">
              <div className="flex items-center gap-2 mb-6">
                <Filter size={20} className="text-gray-600" />
                <h3 className="font-semibold text-gray-900">
                  Collaboration Type
                </h3>
              </div>

              <div className="space-y-3">
                {filterOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedFilter(option.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center justify-between ${
                      selectedFilter === option.id
                        ? "bg-purple-50 text-purple-700 border border-purple-200"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    <span className="font-medium">{option.label}</span>
                    <span className="text-sm bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {option.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Profiles Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {profiles.length} Musicians Found
              </h2>
              <select className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>Sort by Relevance</option>
                <option>Sort by Rating</option>
                <option>Sort by Experience</option>
                <option>Sort by Location</option>
              </select>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-700">{error}</p>
                <button
                  onClick={fetchProfiles}
                  className="mt-2 text-red-600 hover:text-red-800 underline"
                >
                  Try again
                </button>
              </div>
            )}

            {loading ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-pulse"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                      <div>
                        <div className="h-4 bg-gray-300 rounded w-24 mb-2"></div>
                        <div className="h-3 bg-gray-300 rounded w-16"></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-300 rounded"></div>
                      <div className="h-3 bg-gray-300 rounded w-3/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {profiles.map((profile) => (
                  <div
                    key={profile.id}
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow group"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={
                          profile.avatar_url ||
                          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
                        }
                        alt={profile.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <a href={`/profile/${profile.id}`} className="block">
                          <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors hover:text-purple-600">
                            {profile.name}
                          </h3>
                        </a>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <MapPin size={12} />
                          {profile.location || "Location not specified"}
                        </div>
                      </div>
                      {getCollaborationBadge(profile)}
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Music size={14} className="text-gray-400" />
                        <span className="text-sm font-medium text-gray-700">
                          Instruments:
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {(profile.instruments || []).map((instrument) => (
                          <span
                            key={instrument}
                            className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                          >
                            {instrument}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {(profile.genres || []).map((genre) => (
                          <span
                            key={genre}
                            className="bg-purple-50 text-purple-700 px-2 py-1 rounded-full text-xs"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {profile.bio || "No bio available"}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star
                            size={14}
                            className="text-yellow-400 fill-current"
                          />
                          <span className="text-sm font-medium text-gray-700">
                            {profile.rating || "0.0"}
                          </span>
                        </div>
                        <span className="text-sm text-gray-500">
                          • {profile.experience || "No experience listed"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button className="text-purple-600 hover:text-purple-700 p-2 hover:bg-purple-50 rounded-full transition-colors">
                          <Play size={16} />
                        </button>
                        <button className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm hover:bg-purple-700 transition-colors">
                          Connect
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && profiles.length === 0 && !error && (
              <div className="text-center py-12">
                <Music size={48} className="text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No musicians found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your search or filters to find more
                  collaborators.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
