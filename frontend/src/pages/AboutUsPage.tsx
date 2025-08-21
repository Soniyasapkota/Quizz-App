import { BookOpen, Users, Award, Target, Mail, Heart } from "lucide-react";

function AboutUsPage() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          About{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            QuizApp
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          We're passionate about making learning accessible, engaging, and effective for everyone. 
          Our platform transforms the way people acquire and test their knowledge.
        </p>
      </div>

      {/* Mission Section */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-12">
        <div className="text-center mb-8">
          <div className="bg-indigo-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Target className="h-8 w-8 text-indigo-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            To democratize education by providing an intuitive, comprehensive quiz platform that helps 
            learners test their knowledge, track their progress, and achieve their educational goals.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center">
          <div className="bg-indigo-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
            <BookOpen className="h-6 w-6 text-indigo-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Interactive Learning</h3>
          <p className="text-sm text-gray-600">Engaging quizzes with instant feedback and explanations</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center">
          <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Users className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Community Driven</h3>
          <p className="text-sm text-gray-600">Connect with learners and educators from around the world</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center">
          <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Award className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Achievement System</h3>
          <p className="text-sm text-gray-600">Earn badges and track your learning milestones</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center">
          <div className="bg-orange-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Heart className="h-6 w-6 text-orange-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">User Focused</h3>
          <p className="text-sm text-gray-600">Designed with learners' needs and preferences in mind</p>
        </div>
      </div>

      {/* Story Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8 mb-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Story</h2>
          <div className="space-y-6 text-gray-700">
            <p className="text-lg leading-relaxed">
              QuizApp was born from a simple observation: traditional learning methods often lack the engagement 
              and immediate feedback that modern learners need. Our founders, a team of educators and technologists, 
              recognized the potential of interactive quizzes to transform how people learn and retain information.
            </p>
            <p className="text-lg leading-relaxed">
              Since our launch, we've helped thousands of learners across various subjects and skill levels. 
              Our platform has grown from a simple quiz tool to a comprehensive learning ecosystem that adapts 
              to each user's learning style and pace.
            </p>
            <p className="text-lg leading-relaxed">
              Today, we continue to innovate and expand our platform, always keeping our core mission in mind: 
              making quality education accessible to everyone, everywhere.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Impact</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-indigo-600 mb-2">50K+</div>
            <div className="text-gray-600 font-medium">Active Learners</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-600 mb-2">1,000+</div>
            <div className="text-gray-600 font-medium">Quiz Categories</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-600 mb-2">5M+</div>
            <div className="text-gray-600 font-medium">Questions Answered</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-orange-600 mb-2">98%</div>
            <div className="text-gray-600 font-medium">User Satisfaction</div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 text-center">
        <div className="bg-indigo-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Mail className="h-8 w-8 text-indigo-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
        <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
          Have questions, suggestions, or just want to say hello? We'd love to hear from you!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:hello@quizapp.com"
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 font-medium"
          >
            Send us an Email
          </a>
          <a
            href="https://twitter.com/quizapp"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white text-gray-700 border-2 border-gray-300 rounded-xl hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200 font-medium"
          >
            Follow us on Twitter
          </a>
        </div>
      </div>
    </div>
  );
}

export default AboutUsPage;