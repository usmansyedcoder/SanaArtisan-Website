import { useState } from "react";
import Navbar from "../components/Navbar";
import StaffCard from "../components/StaffCard";
import Footer from "../components/Footer";
import { staff as initialStaff } from "../data/staff";
import {
  Plus,
  Search,
  Filter,
  Users,
  Briefcase,
  X,
  Sparkles,
  ChevronDown,
} from "lucide-react";

export default function Home() {
  const [staff, setStaff] = useState(initialStaff);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    gender: "",
    image: "",
    description: "",
    mobile: "",
    email: "",
    cv: "",
  });

  // Filter & Search States
  const [filter, setFilter] = useState("All artisans");
  const [genderFilter, setGenderFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  // Get unique roles for filter dropdown
  const uniqueRoles = [
    "All artisans",
    ...new Set(staff.map((person) => person.role)),
  ];

  // Filtered and sorted staff
  const filteredStaff = staff
    .filter((person) => {
      const matchesSearch =
        person.name.toLowerCase().includes(search.toLowerCase()) ||
        person.role.toLowerCase().includes(search.toLowerCase()) ||
        person.description.toLowerCase().includes(search.toLowerCase());

      const matchesRoleFilter =
        filter === "All artisans" || person.role === filter;
      const matchesGenderFilter =
        genderFilter === "All" || person.gender === genderFilter;

      return matchesSearch && matchesRoleFilter && matchesGenderFilter;
    })
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      } else if (sortBy === "role") {
        return a.role.localeCompare(b.role);
      }
      return 0;
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newStaff = {
      id: Date.now(),
      ...formData,
      image:
        formData.image ||
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    };
    setStaff([newStaff, ...staff]);
    setShowForm(false);
    setFormData({
      name: "",
      role: "",
      gender: "",
      image: "",
      description: "",
      mobile: "",
      email: "",
      cv: "",
    });
  };

  const activeFiltersCount = [
    filter !== "All artisans",
    genderFilter !== "All",
    search !== "",
    sortBy !== "default",
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navbar />

      {/* Hero Section with Decorative Elements */}
      <section className="relative pt-28 pb-12 text-center overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-sm">
            <Sparkles size={16} className="text-blue-600" />
            <span className="text-sm font-medium text-gray-700">
              Meet Our Talented Team
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Our Dedicated
            </span>
            <br />
            <span className="text-gray-900">Team of Experts</span>
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Meet the talented professionals driving SANA's mission forward
            through innovation and excellence.
          </p>
        </div>
      </section>

      {/* Search Bar Section */}
      <div className="max-w-7xl mx-auto px-4 mb-4">
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-4 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar with Icon */}
            <div className="flex-1 relative group">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors"
                size={20}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, role or description..."
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-700 placeholder-gray-400"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* Add Button */}
            <button
              onClick={() => setShowForm(true)}
              className="lg:w-auto px-6 py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-green-700 transition-all duration-300 shadow-lg shadow-green-200 flex items-center justify-center gap-2 group"
            >
              <Plus
                size={18}
                className="group-hover:rotate-90 transition-transform duration-300"
              />
              <span>Add Team Member</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filters Section - ALWAYS VISIBLE */}
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-gray-100">
          {/* Filter Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-gray-700 font-medium">
                <Filter size={18} className="text-blue-600" />
                <span>Filters</span>
              </div>

              {activeFiltersCount > 0 && (
                <button
                  onClick={() => {
                    setSearch("");
                    setFilter("All artisans");
                    setGenderFilter("All");
                    setSortBy("default");
                  }}
                  className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full"
                >
                  <X size={14} />
                  Clear all ({activeFiltersCount})
                </button>
              )}
            </div>

            {/* Results Count */}
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">
                {filteredStaff.length}
              </span>{" "}
              results
              {filteredStaff.length !== staff.length && (
                <span className="text-gray-400 ml-1">of {staff.length}</span>
              )}
            </p>
          </div>

          {/* Filters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Role Filter */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-medium text-gray-700">
                <Briefcase size={16} className="mr-2 text-blue-600" />
                Technology / Role
              </label>
              <div className="relative">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-10 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer text-gray-700"
                >
                  {uniqueRoles.map((role) => (
                    <option key={role}>{role}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              </div>
            </div>

            {/* Gender Filter */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-medium text-gray-700">
                <Users size={16} className="mr-2 text-blue-600" />
                Gender
              </label>
              <div className="relative">
                <select
                  value={genderFilter}
                  onChange={(e) => setGenderFilter(e.target.value)}
                  className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-10 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer text-gray-700"
                >
                  <option>All</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              </div>
            </div>

            {/* Sort By */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-medium text-gray-700">
                <Filter size={16} className="mr-2 text-blue-600" />
                Sort By
              </label>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-10 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer text-gray-700"
                >
                  <option value="default">Default</option>
                  <option value="name">Name (A-Z)</option>
                  <option value="role">Role</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-medium text-gray-700">
                <Sparkles size={16} className="mr-2 text-blue-600" />
                Quick Stats
              </label>
              <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total Staff:</span>
                  <span className="font-semibold text-gray-900">
                    {staff.length}
                  </span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-600">Male:</span>
                  <span className="font-semibold text-gray-900">
                    {staff.filter((p) => p.gender === "Male").length}
                  </span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-600">Female:</span>
                  <span className="font-semibold text-gray-900">
                    {staff.filter((p) => p.gender === "Female").length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Staff Grid */}
      <section className="py-8 pb-32">
        <div className="max-w-7xl mx-auto px-4">
          {filteredStaff.length > 0 ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredStaff.map((person, index) => (
                  <div
                    key={person.id}
                    className="animate-fadeInUp"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <StaffCard staff={person} />
                  </div>
                ))}
              </div>

              {/* Results Summary */}
              <div className="text-center mt-12 text-sm text-gray-500">
                Showing {filteredStaff.length} of {staff.length} team members
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <div className="w-32 h-32 bg-gray-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                No staff found
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                We couldn't find any staff members matching your criteria. Try
                adjusting your filters or search terms.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setFilter("All artisans");
                  setGenderFilter("All");
                  setSortBy("default");
                }}
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Add Staff Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scaleIn">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Add New Team Member
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Fill in the details to add a new staff member
                </p>
              </div>
              <button
                onClick={() => setShowForm(false)}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Role / Technology <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select role...</option>
                    <option>SEO</option>
                    <option>Tailor</option>
                    <option>Beautician</option>
                    <option>Trainee</option>
                    <option>Digital Marketing</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) =>
                      setFormData({ ...formData, gender: e.target.value })
                    }
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select gender...</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                    placeholder="https://example.com/image.jpg"
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Mobile <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) =>
                      setFormData({ ...formData, mobile: e.target.value })
                    }
                    placeholder="+92 300 1234567"
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="john@example.com"
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    CV URL
                  </label>
                  <input
                    type="url"
                    value={formData.cv}
                    onChange={(e) =>
                      setFormData({ ...formData, cv: e.target.value })
                    }
                    placeholder="https://example.com/cv.pdf"
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={4}
                  placeholder="Write a short bio about the staff member..."
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  required
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
                >
                  Add Team Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />

      {/* Animation styles */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
