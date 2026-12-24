import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Linkedin, BadgeCheck } from 'lucide-react';
import Logo from '../ui/Logo';

const COPYRIGHT_YEAR = 2026;

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[18rem_auto_auto_auto_auto] xl:justify-between xl:pr-16 gap-8">
          <div className="md:col-span-2 xl:col-span-1">
            <Logo inverted />
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Dr. Ram Prabhu is dedicated to helping you look and feel your best.
              We offer a range of aesthetic and reconstructive procedures with a focus on natural results.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="https://instagram.com/dr.ramprabhu_plasticsurgeon" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com/ramprabhu.musham" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://youtube.com/@drramprabhumusham" className="text-gray-400 hover:text-white transition-colors" aria-label="YouTube">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a2.994 2.994 0 0 0-2.112-2.12C19.228 3.5 12 3.5 12 3.5s-7.228 0-9.386.566a2.994 2.994 0 0 0-2.112 2.12C0 8.348 0 12 0 12s0 3.652.502 5.814a2.994 2.994 0 0 0 2.112 2.12C4.772 20.5 12 20.5 12 20.5s7.228 0 9.386-.566a2.994 2.994 0 0 0 2.112-2.12C24 15.652 24 12 24 12s0-3.652-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
              </a>
              <a href="https://linkedin.com/in/ramprabhu-musham-78b2ba20" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Blog
                </Link>
              </li>

              <li>
                <Link to="/faq" className="text-gray-400 hover:text-white transition-colors text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/gynecomastia" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Gynecomastia
                </Link>
              </li>
              <li>
                <Link to="/liposuction-hyderabad" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Liposuction
                </Link>
              </li>
              <li>
                <Link to="/services/breast-procedures" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Breast Procedures
                </Link>
              </li>
              <li>
                <Link to="/lipoma-removal-hyderabad" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Lipoma Treatment
                </Link>
              </li>
              <li>
                <Link to="/blog/sebaceous-cyst-removal-treatment-hyderabad" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Sebaceous Cyst
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Aesthetic Procedures
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Our Addresses</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin size={18} className="mr-2 mt-1 shrink-0 text-gray-400" />
                <div className="text-gray-400 text-sm">
                  <p className="font-semibold text-white">Address 1</p>
                  <p>
                    Lux Hospitals,<br />
                    Plot No.116 Lumbini Avenue,<br />
                    Gachibowli Near IKEA,<br />
                    Hyderabad – 500081
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin size={18} className="mr-2 mt-1 shrink-0 text-gray-400" />
                <div className="text-gray-400 text-sm">
                  <p className="font-semibold text-white">Address 2</p>
                  <p>
                    560-A-50-III, Road No. 92,<br />
                    MLA Colony, Jubilee Hills,<br />
                    Hyderabad, Telangana – 500034
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone size={18} className="mr-2 mt-1 shrink-0 text-gray-400" />
                <div className="text-gray-400 text-sm">
                  <p>WhatsApp: 07969084444</p>
                  <p>Call: 07969084439</p>
                </div>
              </li>
              <li className="flex items-start">
                <Mail size={18} className="mr-2 mt-1 shrink-0 text-gray-400" />
                <span className="text-gray-400 text-sm">ram.musham@gmail.com</span>
              </li>
              <li className="flex items-start">
                <Clock size={18} className="mr-2 mt-1 shrink-0 text-gray-400" />
                <div className="text-gray-400 text-sm">
                  <p>VISIT OUR CLINIC -<br />GACHIBOWLI, HYDERABAD</p>
                  <p>TIMINGS- 9:00 AM - 4:00 PM</p>
                </div>
              </li>
              <li className="flex items-start">
                <BadgeCheck size={18} className="mr-2 mt-1 shrink-0 text-gray-400" />
                <span className="text-gray-400 text-sm">
                  Telangana State Medical Council<br />
                  Registration No. 66931
                </span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-800 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {COPYRIGHT_YEAR} Dr. Ram Prabhu. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <ul className="flex space-x-6">
              <li>
                <Link to="/privacy-policy" className="text-gray-500 hover:text-white text-sm transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-gray-500 hover:text-white text-sm transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/sitemap" className="text-gray-500 hover:text-white text-sm transition-colors">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
