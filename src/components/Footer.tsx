import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <div>
            <span className="font-display font-bold gold-text text-3xl">CONEY PRIME</span>
            <p className="tracking-widest uppercase mt-1 text-inherit text-sm">Global Ads. Global Reach.</p>
            <p className="text-muted-foreground text-sm mt-4 leading-relaxed">
              AI-powered video marketing that helps businesses scale faster.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-sans text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {[{ label: "Services", path: "/services" }, { label: "Portfolio", path: "/portfolio" }, { label: "Pricing", path: "/pricing" }, { label: "Founder Story", path: "/founder" }].map((link) => (
                <li key={link}>
                  <Link to={`/${link.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-sans text-sm">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>AI Video Ads</li>
              <li>Logo Design</li>
              <li>Social Media Content</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-sans text-sm">Founder Story</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Coney Sørvaag is the founder of CONEY PRIME, a modern AI-driven marketing agency built on vision, resilience, and purpose.
            </p>
            <Link to="/founder" className="inline-flex items-center gap-1 text-sm text-primary hover:underline mt-3">
              Read full story <ArrowRight size={14} />
            </Link>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-sans text-sm">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>hello@coneyprime.com</li>
              <li>
                <a href="https://www.linkedin.com/company/coneyprime" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@coneyprime" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8">
          <p className="text-sm text-muted-foreground mb-4">
            <span className="font-semibold text-foreground">Refund Policy:</span> We do not offer refunds for products, services or deposits for any reason. All are final Sale.
          </p>
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} CONEY PRIME. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
