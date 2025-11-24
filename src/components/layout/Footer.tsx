import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About Column */}
          <div>
            <div className="mb-4 flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent">
                <span className="text-xl font-bold text-accent-foreground">H</span>
              </div>
              <span className="text-lg font-bold">HAC CONSTRUCTION</span>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Building quality from foundation to finish. Licensed, insured, and trusted for over a decade.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="mt-0.5 h-4 w-4 text-accent" />
                <span className="text-sm text-primary-foreground/80">(555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="mt-0.5 h-4 w-4 text-accent" />
                <span className="text-sm text-primary-foreground/80">info@hacconstruction.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="mt-0.5 h-4 w-4 text-accent" />
                <span className="text-sm text-primary-foreground/80">
                  123 Construction Ave<br />
                  Building City, ST 12345
                </span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <p className="text-sm text-primary-foreground/80">
                  License #: 123456789
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm text-primary-foreground/80">
            © {new Date().getFullYear()} HAC Construction LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
