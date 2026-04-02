import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <span className="text-2xl font-display font-bold gold-text">CONEY PRIME</span>
            <p className="text-xs tracking-widest text-muted-foreground uppercase mt-1">Global Ads. Global Reach.</p>
            <p className="text-muted-foreground text-sm mt-4 leading-relaxed">
              AI-powered video marketing that helps businesses scale faster.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-sans text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {["Services", "Portfolio", "Pricing", "About"].map((link) => (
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
            <h4 className="font-semibold mb-4 font-sans text-sm">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>hello@coneyprime.com</li>
              <li>WhatsApp Available</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CONEY PRIME. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
