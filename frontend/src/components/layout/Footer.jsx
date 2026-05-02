import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();

  // Don't show footer on admin pages
  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">TrekTrove</h3>
            <p className="text-sm mb-4">
              Your trusted partner for unforgettable travel experiences around the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400 transition-colors">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <FiInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-primary-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/trips" className="hover:text-primary-400 transition-colors">
                  All Trips
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Trip Types */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Trip Types</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/trips?type=Adventure" className="hover:text-primary-400 transition-colors">
                  Adventure
                </Link>
              </li>
              <li>
                <Link to="/trips?type=Cultural" className="hover:text-primary-400 transition-colors">
                  Cultural
                </Link>
              </li>
              <li>
                <Link to="/trips?type=Beach" className="hover:text-primary-400 transition-colors">
                  Beach
                </Link>
              </li>
              <li>
                <Link to="/trips?type=Mountain" className="hover:text-primary-400 transition-colors">
                  Mountain
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <FiMail />
                <span>info@trektrove.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiPhone />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-2">
                <FiMapPin className="mt-1" />
                <span>123 Travel Street<br />Adventure City, AC 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} TrekTrove. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
