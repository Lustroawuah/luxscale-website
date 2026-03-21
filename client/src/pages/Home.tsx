import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Target, Brain } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Luxscale Marketing Agency - Home Page
 * Design: Dark Minimalist with Neon Accents
 * Color Scheme: Deep charcoal (#0A0E27) background with electric blue (#00D9FF) and magenta (#FF006E) accents
 * Typography: Sora (display) + Inter (body)
 * Animation: Smooth, purposeful transitions reflecting precision and energy
 */

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      } as any,
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="container flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-display text-2xl font-bold"
          >
            <span className="text-primary">Lux</span>
            <span className="text-foreground">scale</span>
          </motion.div>
          <div className="hidden md:flex gap-8">
            <a href="#services" className="hover:text-primary transition-colors">
              Services
            </a>
            <a href="#results" className="hover:text-primary transition-colors">
              Results
            </a>
            <a href="#cta" className="hover:text-primary transition-colors">
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663449095373/7CgchPW7mGv2rWNEtTV4E4/luxscale-hero-main-aLyHHoQkdhEJWtN2P78Vuc.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <motion.div
          className="container relative z-10 max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Scale Your Business{" "}
            <span className="text-primary">Exponentially</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl"
          >
            At Luxscale, we transform businesses through high-performing Meta Ads, expertly crafted funnels, and cutting-edge AI automations. Generate qualified leads, convert them to loyal customers, and scale to $1M+ monthly revenue.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex gap-4 flex-wrap"
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow-blue hover-glow-blue font-semibold"
            >
              Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
            >
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background border-t border-border">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-primary">Core Services</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive solutions designed to drive growth, conversions, and lasting customer relationships.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Meta Ads Service */}
            <motion.div
              variants={itemVariants}
              className="group relative p-8 bg-card rounded-lg border border-border hover:border-primary transition-all duration-300 hover-glow-blue"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3">Meta Ads</h3>
                <p className="text-muted-foreground mb-4">
                  High-performing ad campaigns that capture attention, drive traffic, and maximize your ROI on Facebook and Instagram.
                </p>
                <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </motion.div>

            {/* Funnels Service */}
            <motion.div
              variants={itemVariants}
              className="group relative p-8 bg-card rounded-lg border border-border hover:border-secondary transition-all duration-300 hover-glow-magenta"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/30 transition-colors">
                  <Zap className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3">Sales Funnels</h3>
                <p className="text-muted-foreground mb-4">
                  Expertly designed conversion funnels that guide prospects through the customer journey and turn leads into loyal customers.
                </p>
                <div className="flex items-center text-secondary font-semibold group-hover:translate-x-2 transition-transform">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </motion.div>

            {/* AI Automations Service */}
            <motion.div
              variants={itemVariants}
              className="group relative p-8 bg-card rounded-lg border border-border hover:border-primary transition-all duration-300 hover-glow-blue"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <Brain className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3">AI Automations</h3>
                <p className="text-muted-foreground mb-4">
                  Intelligent systems that automate lead nurturing, CRM management, and customer retention to scale without scaling headcount.
                </p>
                <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="py-20 bg-card/50 border-t border-border">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Proven <span className="text-primary">Results</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our clients consistently achieve remarkable growth through our data-driven strategies.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { label: "Avg Lead Growth", value: "340%", icon: "📈" },
              { label: "Conversion Rate", value: "12.5%", icon: "🎯" },
              { label: "ROI Multiple", value: "8.5x", icon: "💰" },
              { label: "Client Retention", value: "95%", icon: "⭐" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-6 bg-background rounded-lg border border-border text-center hover:border-primary transition-colors"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="font-display text-3xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        className="py-20 bg-background border-t border-border relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"
            style={{ opacity: 0.1 }}
          />
          <div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl"
            style={{ opacity: 0.1 }}
          />
        </div>

        <motion.div
          className="container relative z-10 max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="text-primary">Scale</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join hundreds of businesses that have transformed their growth trajectory with Luxscale. Let's build your path to $1M+ monthly revenue.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow-blue hover-glow-blue font-semibold"
            >
              Schedule Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-muted text-foreground hover:bg-muted/10"
            >
              View Case Studies
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-border">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-display font-bold mb-4">Luxscale</h3>
              <p className="text-muted-foreground text-sm">
                Scaling businesses globally through Meta Ads, Funnels & AI Automation.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Meta Ads</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Sales Funnels</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">AI Automations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2026 Luxscale Marketing Agency. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
