import { useEffect } from "react"; // Add this import
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Award,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { staff } from "../data/staff";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function StaffDetails() {
  const { id } = useParams();
  const person = staff.find((p) => p.id === parseInt(id));

  // Add this useEffect to scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!person) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 flex items-center justify-center">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Staff Not Found
          </h1>
          <Link
            to="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            ← Back to Team
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navbar />
      <div className="w-full">
        {/* Profile Header - Full Width with Image on Top */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-full py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            {/* Back button moved inside header */}
            <div className="mb-4 text-left">
              <Link
                to="/"
                className="inline-flex items-center text-sm text-white/80 hover:text-white font-medium transition-colors"
              >
                <ArrowLeft size={16} className="mr-1.5" /> Back to Team
              </Link>
            </div>

            {/* Profile Image - Centered */}
            <img
              src={person.image}
              alt={person.name}
              className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full object-cover shadow-xl border-4 border-white/90 mb-6"
            />

            {/* Profile Info - Centered Text */}
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {person.name}
            </h1>
            <p className="text-xl text-white/90 font-medium mb-6">
              {person.role}
            </p>

            {/* Contact Info - Centered with Icons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={`tel:${person.mobile}`}
                className="inline-flex items-center justify-center bg-white/20 backdrop-blur-sm px-5 py-2.5 rounded-lg text-white hover:bg-white/30 transition-colors"
              >
                <Phone size={16} className="mr-2" />
                {person.mobile}
              </a>
              <a
                href={`mailto:${person.email}`}
                className="inline-flex items-center justify-center bg-white/20 backdrop-blur-sm px-5 py-2.5 rounded-lg text-white hover:bg-white/30 transition-colors"
              >
                <Mail size={16} className="mr-2" />
                {person.email}
              </a>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto">
            {/* About Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                About {person.name.split(" ")[0]}
              </h2>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8">
                <p className="text-gray-700 leading-relaxed text-center">
                  {person.description}
                </p>
              </div>
            </div>

            {/* Contact & CV Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contact Details */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  Contact
                </h2>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-center">
                      <Phone className="text-blue-600 mr-3" size={20} />
                      <div>
                        <p className="text-sm text-gray-500">Mobile</p>
                        <a
                          href={`tel:${person.mobile}`}
                          className="text-gray-900 font-medium hover:text-blue-600"
                        >
                          {person.mobile}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center justify-center">
                      <Mail className="text-blue-600 mr-3" size={20} />
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <a
                          href={`mailto:${person.email}`}
                          className="text-gray-900 font-medium hover:text-blue-600 break-all"
                        >
                          {person.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Download CV */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  Download CV
                </h2>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8">
                  <a
                    href={person.cv}
                    download
                    className="w-full inline-flex items-center justify-center bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-4 rounded-xl text-lg font-medium hover:from-emerald-600 hover:to-green-700 transition-all duration-300 shadow-md hover:shadow-lg group"
                  >
                    <Download
                      size={20}
                      className="mr-2 group-hover:translate-y-0.5 transition-transform"
                    />
                    Download CV
                  </a>
                  <p className="text-sm text-gray-500 text-center mt-3">
                    PDF Format
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
