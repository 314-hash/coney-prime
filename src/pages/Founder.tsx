import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import founderImg from "@/assets/founder.png";

const Founder = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-20">
      <section className="section-padding">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <img
              src={founderImg}
              alt="Coney Sørvaag - Founder of CONEY PRIME"
              className="w-40 h-40 rounded-full object-cover mx-auto mb-6 border-4 border-primary/30 shadow-lg"
            />
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">Our Story</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
              Founder <span className="gold-text">Story</span>
            </h1>
          </div>

          <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
            <p>
              Coney Sørvaag is the founder of CONEY PRIME, a modern AI-driven marketing agency built on vision, resilience, and purpose.
            </p>
            <p>
              As a mother of three, her journey began with a deep commitment to creating a better life for her family—seeking not only financial stability but also the freedom to spend meaningful time with her children.
            </p>
            <p>
              After exploring multiple business ventures that didn't deliver the results she was looking for, Coney made a strategic shift. She invested in mastering high-converting video advertising—recognizing it as one of the most powerful tools for business growth in the digital age.
            </p>
            <p>
              Through dedication, continuous learning, and a clear vision, she developed a system that helps businesses scale through AI-powered video marketing.
            </p>
            <p>
              Today, CONEY PRIME represents more than a service—it's a growth partner for businesses ready to elevate their brand, attract clients, and increase revenue through premium, results-driven content.
            </p>
          </div>
        </div>
      </section>
    </div>
    <Footer />
  </div>
);

export default Founder;
