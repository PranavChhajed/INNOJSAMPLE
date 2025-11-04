import { ArrowRight, Users, Code, Music, Briefcase } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">I</span>
              </div>
              <span
                className="text-2xl font-bold text-gray-900"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                InnoMate
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <a
                href="#about"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                About
              </a>
              <a
                href="#features"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                Features
              </a>
              <a
                href="/music"
                className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors"
              >
                Get Started
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h1
              className="text-[clamp(2.5rem,8vw,5rem)] leading-[0.9] font-bold text-gray-900 mb-6"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Turn Your Ideas Into
              <br />
              <span className="relative">
                Reality
                <svg
                  className="absolute left-0 w-full h-3 -bottom-2"
                  viewBox="0 0 300 12"
                  fill="none"
                >
                  <path
                    d="M4 8C100 4 200 4 296 8"
                    stroke="#60A5FA"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p
              className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Connect with collaborators, find mentors, and join a community of
              innovators. InnoMate helps students turn groundbreaking ideas into
              reality through seamless collaboration.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="/music"
              className="bg-gray-900 text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all transform hover:scale-105 font-medium text-center"
            >
              Start Collaborating
            </a>
            <a
              href="#features"
              className="border border-gray-300 text-gray-700 px-8 py-4 rounded-full hover:bg-gray-50 transition-colors font-medium text-center"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Section Selection */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Choose Your Path
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Whether you're into technology or creative arts, find your perfect
              collaboration space
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Tech Section */}
            <div className="group cursor-pointer">
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <Code size={32} className="text-blue-600" />
                  </div>
                  <ArrowRight
                    size={24}
                    className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all"
                  />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Tech Innovation
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Connect with developers, designers, and tech entrepreneurs.
                  Build apps, websites, and digital solutions that solve real
                  problems.
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                    Web Development
                  </span>
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                    Mobile Apps
                  </span>
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                    AI/ML
                  </span>
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                    Blockchain
                  </span>
                </div>

                <div className="text-gray-500 text-sm">
                  Coming Soon - Enhanced Features
                </div>
              </div>
            </div>

            {/* Non-Tech Section - Music Focus */}
            <a href="/music" className="group cursor-pointer">
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                    <Music size={32} className="text-purple-600" />
                  </div>
                  <ArrowRight
                    size={24}
                    className="text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all"
                  />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Music Collaboration
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Find bandmates, jam partners, or collaborate on music
                  projects. Connect with musicians, producers, and music
                  enthusiasts.
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm">
                    Form a Band
                  </span>
                  <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm">
                    Jam Sessions
                  </span>
                  <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm">
                    Music Production
                  </span>
                  <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm">
                    Freelance
                  </span>
                </div>

                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium inline-block">
                  ✨ Fully Featured
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Everything You Need to Collaborate
            </h2>
            <p className="text-xl text-gray-600">
              Powerful tools to help you find the right people and build amazing
              projects together
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Smart Matching
              </h3>
              <p className="text-gray-600">
                Our algorithm connects you with collaborators who complement
                your skills and share your vision.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Briefcase size={32} className="text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Project Workspaces
              </h3>
              <p className="text-gray-600">
                Dedicated spaces for each project with tools for communication,
                file sharing, and progress tracking.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Music size={32} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Skill-Based Communities
              </h3>
              <p className="text-gray-600">
                Join communities based on your interests and skills, from music
                production to app development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            About InnoMate
          </h2>
          <div className="text-lg text-gray-600 leading-relaxed space-y-6">
            <p>
              InnoMate is a dedicated platform designed to help students find
              the right collaborators, mentors, and resources to turn their
              groundbreaking ideas into reality.
            </p>
            <p>
              Many students face challenges such as a lack of beginner-friendly
              platforms, limited access to reliable mentorship, and difficulty
              in forming interdisciplinary teams.
            </p>
            <p>
              InnoMate addresses these gaps by enabling seamless collaboration
              of students across diverse fields including sports, movie
              production, and music, providing them with expert guidance and
              mentorship from teachers, alumni, and market leaders.
            </p>
          </div>

          <div className="mt-12">
            <a
              href="/music"
              className="bg-purple-600 text-white px-8 py-4 rounded-full hover:bg-purple-700 transition-colors font-medium"
            >
              Join the Community
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">I</span>
            </div>
            <span className="text-2xl font-bold">InnoMate</span>
          </div>

          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Empowering the next generation of innovators through seamless
            collaboration and community-driven learning.
          </p>

          <div className="flex justify-center gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
