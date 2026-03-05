import { Link } from "react-router-dom";
import { Phone, Mail, Globe, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#075985] text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">About SANA</h3>
            <p className="text-[#bae6fd] mb-4">
              Empowering futures through skill development and digital
              innovation.
            </p>
            <div className="flex space-x-4">
              <Link
                to="/apply"
                className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                APPLY FOR TRAINING
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/products"
                  className="text-[#bae6fd] hover:text-white transition-colors"
                >
                  EXPLORE PRODUCTS
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#bae6fd] hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/programs"
                  className="text-[#bae6fd] hover:text-white transition-colors"
                >
                  Programs
                </Link>
              </li>
              <li>
                <Link
                  to="/events"
                  className="text-[#bae6fd] hover:text-white transition-colors"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-[#bae6fd] hover:text-white transition-colors"
                >
                  Artisans
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              JOIN OUR MISSION
            </h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin
                  size={20}
                  className="text-[#7dd3fc] mt-1 flex-shrink-0"
                />
                <p className="text-[#bae6fd] text-sm">
                  House no 1, street19, Main Tajabad Bazaar
                  <br />
                  near Deans Apartments, Peshawar Pakistan
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <Phone size={20} className="text-[#7dd3fc] flex-shrink-0" />
                <a
                  href="tel:+923339107766"
                  className="text-[#bae6fd] hover:text-white transition-colors"
                >
                  +92 333 9107766
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <Mail size={20} className="text-[#7dd3fc] flex-shrink-0" />
                <a
                  href="mailto:skills4aspirants@gmail.com"
                  className="text-[#bae6fd] hover:text-white transition-colors break-all"
                >
                  skills4aspirants@gmail.com
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <Globe size={20} className="text-[#7dd3fc] flex-shrink-0" />
                <a
                  href="https://www.sanaartisan.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#bae6fd] hover:text-white transition-colors"
                >
                  www.sanaartisan.com
                </a>
              </div>
            </div>
          </div>

          {/* Message Button */}
          <div className="flex items-center justify-center md:justify-end">
            <button className="inline-flex items-center px-6 py-4 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl group">
              <MessageCircle
                size={24}
                className="mr-2 group-hover:scale-110 transition-transform"
              />
              Message us
            </button>
          </div>
        </div>

        <div className="border-t border-[#0369a1] my-8"></div>
        <p className="text-center text-[#bae6fd] text-sm">
          Copyright © 2026 Skills Academy for Needy Aspirants (SANA) | All
          Rights Reserved
        </p>
      </div>
    </footer>
  );
}
