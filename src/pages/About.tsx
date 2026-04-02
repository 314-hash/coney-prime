import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Target, Users, Zap, Award } from "lucide-react";

const values = [
  { icon: Target, title: "Results-Driven", description: "Every video we create is designed to convert viewers into customers." },
  { icon: Users, title: "Client-Focused", description: "Your success is our success. We treat every project as our own." },
  { icon: Zap, title: "AI-Powered", description: "Leveraging cutting-edge AI technology to produce stunning video content." },
  { icon: Award, title: "Premium Quality", description: "We never compromise on quality. Every frame is crafted to perfection." },
];

const About = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">About Us</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
              We Are <span className="gold-text">CONEY PRIME</span>
            </h1>
            <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
              CONEY PRIME is a premium AI marketing agency that specializes in creating high-converting video ads and marketing systems. We help businesses of all sizes scale their revenue through the power of AI-driven video marketing.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="text-center p-6 rounded-2xl border border-border bg-card hover:gold-border transition-all duration-500">
                <div className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center mx-auto mb-4">
                  <v.icon size={24} className="text-primary-foreground" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
    <Footer />
  </div>
);

export default About;
