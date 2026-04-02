import { useState } from "react";
import { Send, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    role: "",
    businessType: "",
    website: "",
    runningAds: "",
    adSuccess: "",
    monthlyAdSpend: "",
    monthlyRevenue: "",
    interestedInCall: "",
    howDidYouHear: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({
      fullName: "", email: "", role: "", businessType: "", website: "",
      runningAds: "", adSuccess: "", monthlyAdSpend: "", monthlyRevenue: "",
      interestedInCall: "", howDidYouHear: "", message: "",
    });
  };

  const inputClass = "w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground";

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">Contact Us</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
              Let's Build Something{" "}
              <span className="gold-text">Incredible</span>
            </h2>
            <p className="text-muted-foreground mt-6 leading-relaxed">
              Ready to transform your marketing with AI video ads? Get in touch and let's discuss how we can help your business grow.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:gold-border transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center">
                  <MessageCircle size={20} className="text-primary-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Chat on WhatsApp</div>
                  <div className="text-xs text-muted-foreground">Get instant support</div>
                </div>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-medium mb-2 block">Full Name</label>
                <input type="text" required maxLength={100} value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className={inputClass} placeholder="Your full name" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <input type="email" required maxLength={255} value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClass} placeholder="your@email.com" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-medium mb-2 block">Role in the Company</label>
                <input type="text" required maxLength={100} value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className={inputClass} placeholder="e.g. CEO, Marketing Manager" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Business Type</label>
                <input type="text" required maxLength={100} value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className={inputClass} placeholder="e.g. E-commerce, SaaS, Real Estate" />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Website</label>
              <input type="url" maxLength={255} value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className={inputClass} placeholder="https://yourwebsite.com" />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Are you running ads?</label>
              <select value={formData.runningAds}
                onChange={(e) => setFormData({ ...formData, runningAds: e.target.value })}
                className={inputClass} required>
                <option value="">Select an option</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Please tell us about how successful it has been</label>
              <textarea maxLength={500} rows={3} value={formData.adSuccess}
                onChange={(e) => setFormData({ ...formData, adSuccess: e.target.value })}
                className={`${inputClass} resize-none`} placeholder="Describe your ad performance so far..." />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-medium mb-2 block">Current Monthly Ad Spend</label>
                <input type="text" maxLength={50} value={formData.monthlyAdSpend}
                  onChange={(e) => setFormData({ ...formData, monthlyAdSpend: e.target.value })}
                  className={inputClass} placeholder="e.g. $500, $5,000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Current Monthly Revenue</label>
                <input type="text" maxLength={50} value={formData.monthlyRevenue}
                  onChange={(e) => setFormData({ ...formData, monthlyRevenue: e.target.value })}
                  className={inputClass} placeholder="e.g. $10,000, $100,000" />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Would you be interested in jumping on a call?</label>
              <select value={formData.interestedInCall}
                onChange={(e) => setFormData({ ...formData, interestedInCall: e.target.value })}
                className={inputClass} required>
                <option value="">Select an option</option>
                <option value="yes">Yes, I'd love to!</option>
                <option value="maybe">Maybe, send me more info first</option>
                <option value="no">No, just email for now</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">How did you hear about us?</label>
              <select value={formData.howDidYouHear}
                onChange={(e) => setFormData({ ...formData, howDidYouHear: e.target.value })}
                className={inputClass} required>
                <option value="">Select an option</option>
                <option value="social-media">Social Media</option>
                <option value="google">Google Search</option>
                <option value="referral">Referral</option>
                <option value="youtube">YouTube</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Message</label>
              <textarea required maxLength={1000} rows={4} value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`${inputClass} resize-none`} placeholder="Tell us about your project..." />
            </div>

            <button type="submit"
              className="w-full gold-gradient text-primary-foreground py-4 rounded-lg font-semibold transition-transform duration-200 hover:scale-[1.02] flex items-center justify-center gap-2">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
