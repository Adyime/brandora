import { motion } from "framer-motion";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { FadeInView, ScaleInView } from "@/components/ui/ParallaxWrapper";
import { StaggeredText } from "@/components/ui/StaggeredText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { 
  ArrowRight,
  Check,
  Users,
  TrendingUp,
  Target,
  FileText,
  Calendar,
  MessageSquare,
  Search,
  BarChart3,
  Zap,
  Linkedin,
  Star,
  Award,
  Sparkles,
  Download
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "LinkedIn Profile Optimization",
    description: "Complete profile overhaul to maximize visibility and authority"
  },
  {
    icon: Target,
    title: "Personal Brand Positioning",
    description: "Strategic positioning that establishes you as a thought leader"
  },
  {
    icon: Calendar,
    title: "Content Strategy & Calendar",
    description: "Custom content plans aligned with your goals and audience"
  },
  {
    icon: FileText,
    title: "Daily Content Creation",
    description: "High-quality, engaging posts that drive engagement"
  },
  {
    icon: MessageSquare,
    title: "Engagement & Community Management",
    description: "Active community building and relationship management"
  },
  {
    icon: Search,
    title: "LinkedIn SEO & Visibility Optimization",
    description: "Enhanced discoverability and search ranking"
  }
];

const processSteps = [
  {
    step: 1,
    title: "Profile Audit",
    description: "In-depth analysis of your current profile, positioning, and growth gaps."
  },
  {
    step: 2,
    title: "Strategic Optimization",
    description: "Complete profile overhaul — headline, about section, experience, keywords, and authority positioning."
  },
  {
    step: 3,
    title: "Content Strategy",
    description: "Custom content calendar aligned with your goals, audience, and industry."
  },
  {
    step: 4,
    title: "Daily Management",
    description: "Content creation, posting, engagement, analytics, and continuous optimization."
  }
];

const caseStudies = [
  {
    name: "Riichaa Vallecha",
    role: "IELTS & PTE Mentor | Visa Specialist",
    industry: "Education & Immigration",
    linkedin: "https://www.linkedin.com/in/riichaavallecha/",
    services: [
      "Complete Profile Optimization",
      "Personal Brand & Authority Positioning",
      "Strategic Content Planning",
      "Daily Content Creation",
      "Engagement & Lead Management"
    ],
    results: [
      "Built 95,000+ followers through strategic content",
      "Positioned as a top IELTS & PTE authority",
      "Consistent viral content performance",
      "Daily high-quality inbound leads",
      "Full profile & content management ongoing"
    ]
  },
  {
    name: "Gunjan Lalwani",
    role: "Industry Professional",
    industry: "Professional Excellence",
    linkedin: "https://www.linkedin.com/in/gunjan-lalwani-8b129017a/",
    services: [
      "Complete Profile Optimization",
      "Headline & About Section Rewrite",
      "Experience & Keyword Optimization",
      "Ongoing Content Management"
    ],
    results: [
      "Profile transformed from generic to magnetic",
      "Clear and compelling value proposition",
      "Improved LinkedIn search visibility",
      "Strong professional brand clarity",
      "Daily content & engagement management active"
    ]
  },
  {
    name: "Mohit Lalwani",
    role: "Strategic Professional",
    industry: "Business Excellence",
    linkedin: "https://www.linkedin.com/in/mohit-lalwani-857867187/",
    services: [
      "Profile Audit & Optimization",
      "Personal Brand Positioning",
      "Content Calendar Creation",
      "Engagement Strategy",
      "Full Content Management"
    ],
    results: [
      "LinkedIn presence completely redesigned",
      "Authority-based messaging established",
      "Clear target audience positioning",
      "Consistent posting system implemented",
      "Active profile management in progress"
    ]
  },
  {
    name: "Rajesh Lalwani",
    role: "Industry Specialist",
    industry: "Professional Services",
    linkedin: "https://www.linkedin.com/in/rajesh-lalwani-081808106/",
    services: [
      "Full LinkedIn Profile Overhaul",
      "Value Proposition Development",
      "Strategic Content Framework",
      "Professional Storytelling",
      "Continuous Content Creation"
    ],
    results: [
      "Profile optimized for ideal client attraction",
      "Expertise positioning strengthened",
      "LinkedIn SEO significantly enhanced",
      "Clear content themes defined",
      "Complete profile & content management active"
    ]
  },
  {
    name: "Sagar Lalwani",
    role: "Business Professional",
    industry: "Corporate Excellence",
    linkedin: "https://www.linkedin.com/in/sagar-lalwani-377306197/",
    services: [
      "Strategic Profile Optimization",
      "Brand Voice Development",
      "Thought Leadership Positioning",
      "Content Planning",
      "Daily Profile Management"
    ],
    results: [
      "Professional identity clearly defined",
      "Fully optimized LinkedIn profile",
      "Structured content strategy implemented",
      "Strong brand consistency achieved",
      "Ongoing profile & content oversight"
    ]
  },
  {
    name: "Prakash Lalwani",
    role: "Executive Leader",
    industry: "Leadership & Strategy",
    linkedin: "https://www.linkedin.com/in/prakash-lalwani-54126330/",
    services: [
      "Executive Profile Optimization",
      "Leadership Brand Building",
      "Strategic Content Creation",
      "Network Growth Strategy",
      "Complete LinkedIn Management"
    ],
    results: [
      "Strong executive presence established",
      "Leadership authority communicated clearly",
      "Strategic content calendar executed",
      "Professional network expanded intentionally",
      "Full-service LinkedIn management ongoing"
    ]
  },
  {
    name: "Vicky Ratnani",
    role: "Founder – Vika Tourism",
    industry: "Travel & Tourism Industry",
    linkedin: "#",
    services: [
      "Graphic Design for Social Media",
      "Video Editing & Short-form Content",
      "Brand Visual Consistency",
      "Content Support for Marketing Campaigns"
    ],
    results: [
      "Strong and consistent visual brand identity",
      "Professionally edited videos aligned with brand voice",
      "Enhanced content quality across LinkedIn & social platforms",
      "Improved engagement through high-quality creatives",
      "Ongoing creative support for brand growth"
    ],
    status: "Graphics & video editing support ongoing"
  }
];

const stats = [
  { value: "50+", label: "Clients Managed", icon: Users },
  { value: "100K+", label: "Followers Reached", icon: TrendingUp },
  { value: "100%", label: "Client Satisfaction", icon: Star },
  { value: "360°", label: "Profile & Content Management", icon: Linkedin }
];

const PersonalBranding = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="noise-overlay" />
        <div className="grid-overlay" />
        
        {/* Background shapes */}
        <div className="bg-shape bg-shape-blue w-[500px] h-[500px] -top-40 -right-40 blur-3xl" />
        <div className="bg-shape bg-shape-orange w-96 h-96 bottom-0 left-0 blur-3xl" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <FadeInView>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6">
                LinkedIn Personal Branding Excellence
              </span>
            </FadeInView>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6 text-foreground">
              <StaggeredText text="Transforming Professionals into" />
              <span className="block mt-2 highlight-orange">
                <StaggeredText text="Industry Thought Leaders" delay={0.3} />
              </span>
            </h1>

            <FadeInView delay={0.2}>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
                Strategic Profile Optimization • Content Management • Brand Positioning
              </p>
              <p className="text-xl md:text-2xl font-bold text-foreground mb-12">
                Real Results. Real Impact. Real Growth.
              </p>
            </FadeInView>

            <FadeInView delay={0.3}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <MagneticButton href="https://calendly.com/nandaniramchandani3/30min">
                  <span className="cta-button inline-flex items-center gap-2">
                    Get Your LinkedIn Profile Audit <ArrowRight className="w-5 h-5" />
                  </span>
                </MagneticButton>
                <MagneticButton href="/Brandora Creations Portfolio.pdf" download="Brandora Creations Portfolio.pdf">
                  <span className="neon-button inline-flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Download Portfolio
                  </span>
                </MagneticButton>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Performance Snapshot */}
      <section className="py-20 bg-muted relative overflow-hidden">
        <div className="noise-overlay" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <FadeInView>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Performance Snapshot
              </h2>
            </FadeInView>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <FadeInView key={stat.label} delay={index * 0.1}>
                  <motion.div
                    className="glass-card p-8 text-center"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-4xl md:text-5xl font-display font-bold text-foreground mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground font-semibold">
                      {stat.label}
                    </div>
                  </motion.div>
                </FadeInView>
              );
            })}
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="noise-overlay" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <FadeInView>
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-bold mb-6">
                360° Profile & Content Management
              </span>
            </FadeInView>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-foreground">
              <StaggeredText text="Trusted by professionals, founders, executives, and industry leaders" />
            </h2>

            <FadeInView delay={0.2}>
              <p className="text-lg text-muted-foreground mb-4">
                to build authority and generate opportunities on LinkedIn.
              </p>
            </FadeInView>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <FadeInView delay={0.3}>
              <h3 className="text-2xl font-display font-bold text-center mb-8 text-foreground">
                What We Do
              </h3>
              <p className="text-center text-muted-foreground mb-8">
                From profile optimization to complete content management, we help professionals turn their LinkedIn profiles into authority assets.
              </p>
            </FadeInView>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <FadeInView key={service.title} delay={index * 0.1}>
                  <motion.div
                    className="glass-card p-6 h-full"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-lg font-display font-bold mb-2 text-foreground">
                      {service.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </motion.div>
                </FadeInView>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Success Stories */}
      <section className="py-24 bg-muted relative overflow-hidden">
        <div className="noise-overlay" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <FadeInView>
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-bold mb-6">
                Client Success Stories
              </span>
            </FadeInView>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-foreground">
              <StaggeredText text="Real Results from Real Clients" />
            </h2>
          </div>

          <div className="space-y-8 max-w-6xl mx-auto">
            {caseStudies.map((caseStudy, index) => (
              <FadeInView key={caseStudy.name} delay={index * 0.1}>
                <motion.div
                  className="glass-card p-8"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex flex-col md:flex-row gap-6 mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                        {caseStudy.name}
                      </h3>
                      <p className="text-lg text-muted-foreground mb-1">
                        {caseStudy.role}
                      </p>
                      <p className="text-sm text-muted-foreground mb-4">
                        {caseStudy.industry}
                      </p>
                      {caseStudy.linkedin !== "#" && (
                        <a
                          href={caseStudy.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-primary hover:underline text-sm font-semibold"
                        >
                          <Linkedin className="w-4 h-4" />
                          View LinkedIn Profile
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-display font-bold text-foreground mb-4 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" />
                        Services Delivered:
                      </h4>
                      <ul className="space-y-2">
                        {caseStudy.services.map((service, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                            <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-display font-bold text-foreground mb-4 flex items-center gap-2">
                        <Award className="w-5 h-5 text-accent" />
                        {caseStudy.name === "Vicky Ratnani" ? "Impact Created:" : "Results Achieved:"}
                      </h4>
                      <ul className="space-y-2">
                        {caseStudy.results.map((result, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                            <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                            <span>{result}</span>
                          </li>
                        ))}
                      </ul>
                      {caseStudy.status && (
                        <div className="mt-4 p-3 rounded-lg bg-accent/10 border border-accent/20">
                          <p className="text-sm font-semibold text-foreground">
                            Current Status: {caseStudy.status}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Our Proven Process */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="noise-overlay" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <FadeInView>
              <span className="inline-block px-4 py-1.5 rounded-full bg-warning/20 text-warning-foreground text-sm font-bold mb-6">
                Our Proven Process
              </span>
            </FadeInView>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-foreground">
              <StaggeredText text="From Strategy to Execution" />
            </h2>

            <FadeInView delay={0.2}>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We manage everything.
              </p>
            </FadeInView>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {processSteps.map((step, index) => (
              <FadeInView key={step.step} delay={index * 0.1}>
                <motion.div
                  className="glass-card p-6 h-full"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center text-accent-foreground font-display font-bold text-2xl mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-foreground text-background relative overflow-hidden">
        <div className="noise-overlay opacity-5" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <ScaleInView>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Ready to Build a Powerful Personal Brand on LinkedIn?
              </h2>
            </ScaleInView>
            
            <FadeInView delay={0.2}>
              <p className="text-lg text-background/70 mb-4">
                Join 50+ professionals who have transformed their LinkedIn presence into a growth engine.
              </p>
              <p className="text-base text-background/60 mb-10">
                Profile Optimization • Content Strategy • Complete Management
              </p>
            </FadeInView>

            <FadeInView delay={0.3}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <MagneticButton href="https://calendly.com/nandaniramchandani3/30min">
                  <span className="cta-button inline-flex items-center gap-2">
                    Get Your LinkedIn Profile Audit <ArrowRight className="w-5 h-5" />
                  </span>
                </MagneticButton>
                <MagneticButton href="/Brandora Creations Portfolio.pdf" download="Brandora Creations Portfolio.pdf">
                  <span className="neon-button inline-flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Download Portfolio
                  </span>
                </MagneticButton>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PersonalBranding;
