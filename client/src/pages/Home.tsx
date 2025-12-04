import { Button } from "@/components/ui/button";
import { Check, ChevronRight, ArrowRight, MapPin, Globe, ShieldCheck, Users, Wrench, Briefcase, Plane } from "lucide-react";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import ServiceCard from "@/components/ServiceCard";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

// Import assets
import heroImage from "@assets/generated_images/cinematic_airliner_in_flight.png";
import aircraftImage from "@assets/generated_images/aircraft_parked_on_tarmac.png";
import engineImage from "@assets/generated_images/jet_engine_close_up.png";
import mroImage from "@assets/generated_images/aircraft_hangar_maintenance.png";
import trainingImage from "@assets/generated_images/aviation_training_simulator.png";
import manpowerImage from "@assets/generated_images/aviation_professionals.png";
import meetingImage from "@assets/generated_images/corporate_aviation_meeting.png";
import mapImage from "@assets/generated_images/global_flight_network_map.png";

export default function Home() {
  const services = [
    {
      title: "Aircraft & Components Supply",
      description: "Comprehensive supply solutions for commercial, business, cargo, and military aircraft. We source and deliver high-quality components worldwide.",
      image: aircraftImage
    },
    {
      title: "Engine Supply & Support",
      description: "Full lifecycle support for aircraft engines. Purchase, lease, and maintenance management for all major engine types.",
      image: engineImage
    },
    {
      title: "MRO Setup (Part-145)",
      description: "End-to-end guidance for establishing Part-145 Maintenance Organizations. Regulatory compliance, facility planning, and certification.",
      image: mroImage
    },
    {
      title: "Training Academies (Part-147)",
      description: "Setting up world-class aviation training centers. Curriculum development, simulator acquisition, and EASA/FAA certification support.",
      image: trainingImage
    },
    {
      title: "Airline Setup Services",
      description: "From concept to takeoff. We assist with Air Operator Certificate (AOC) acquisition, fleet planning, and operational manual development.",
      image: meetingImage
    },
    {
      title: "Manpower & Recruitment",
      description: "Sourcing elite aviation talent. Pilots, engineers, cabin crew, and executive management for airlines and MROs globally.",
      image: manpowerImage
    },
  ];

  const processSteps = [
    { number: "01", title: "Consult", description: "We analyze your specific aviation needs and regulatory requirements." },
    { number: "02", title: "Plan", description: "Developing a comprehensive strategic roadmap for implementation." },
    { number: "03", title: "Execute", description: "Deploying resources and managing the setup with precision." },
    { number: "04", title: "Support", description: "Ongoing operational support and quality assurance." },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
          <img 
            src={heroImage} 
            alt="Aviation Hero" 
            className="w-full h-full object-cover animate-in fade-in duration-1000 zoom-in-50"
          />
        </div>
        
        <div className="container relative z-20 px-4 md:px-6 text-center md:text-left mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl"
          >
            <div className="inline-block px-3 py-1 mb-6 border border-white/30 rounded-full bg-white/10 backdrop-blur-md text-white text-sm font-medium uppercase tracking-widest">
              Global Aviation Excellence
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6 drop-shadow-lg">
              Complete Aviation Solutions <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                From Aircraft to Operations
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl leading-relaxed drop-shadow-md">
              Your trusted partner for aircraft supply, MRO setup, training academies, manpower, and strategic aviation consulting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-blue-700 text-white font-bold px-8 py-6 text-lg rounded-sm uppercase tracking-wide shadow-lg hover:shadow-primary/50 transition-all" asChild>
                <a href="#services">Explore Services</a>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-primary bg-white hover:bg-slate-100 font-bold px-8 py-6 text-lg rounded-sm uppercase tracking-wide backdrop-blur-sm" asChild>
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <Section id="about" className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h4 className="text-primary font-bold uppercase tracking-widest mb-2">Who We Are</h4>
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-slate-900 dark:text-white">
                Engineering the Future of Aviation
              </h2>
              <div className="w-20 h-1 bg-primary mb-6" />
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              AeroPrime Solutions is a premier aviation consultancy and service provider dedicated to delivering end-to-end solutions for the global aerospace industry. With decades of combined experience, our team of experts bridges the gap between complex regulatory requirements and operational efficiency.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We don't just supply parts; we build capabilities. From setting up certified maintenance organizations to establishing world-class training academies, we empower aviation businesses to soar.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              {[
                "Global Network",
                "Regulatory Experts",
                "Turnkey Solutions",
                "24/7 Support"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-full text-primary">
                    <Check className="h-5 w-5" />
                  </div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-slate-100 dark:bg-slate-800 rounded-xl -z-10 transform rotate-2" />
            <img 
              src={meetingImage} 
              alt="Aviation Consulting" 
              className="w-full rounded-lg shadow-2xl border border-slate-200 dark:border-slate-700 grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-8 -left-8 bg-primary text-white p-8 rounded-none shadow-xl hidden md:block max-w-xs">
              <p className="font-heading text-3xl font-bold mb-2">25+</p>
              <p className="text-sm opacity-90 font-medium uppercase tracking-wider">Years of Aviation Excellence</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Section */}
      <Section id="services" background="muted">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-primary font-bold uppercase tracking-widest mb-2">Our Expertise</h4>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-slate-900 dark:text-white">
            Comprehensive Aviation Services
          </h2>
          <p className="text-muted-foreground text-lg">
            Delivering value across the entire aviation lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard 
              key={index}
              title={service.title}
              description={service.description}
              image={service.image}
            />
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white uppercase font-bold tracking-wider px-8">
            View All Solutions
          </Button>
        </div>
      </Section>

      {/* Process Section */}
      <Section id="process" className="bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h4 className="text-blue-400 font-bold uppercase tracking-widest mb-2">How We Work</h4>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8">
              Streamlined Execution
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Our proven methodology ensures that complex aviation projects are delivered on time, within budget, and in full compliance with international regulations.
            </p>
            <Button className="bg-white text-slate-900 hover:bg-slate-200 font-bold uppercase tracking-wide">
              Start Your Project
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {processSteps.map((step, i) => (
              <div key={i} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-6 hover:border-blue-500 transition-colors group">
                <div className="text-4xl font-heading font-bold text-slate-700 group-hover:text-blue-500 transition-colors mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
                <p className="text-slate-400 text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Industries Section */}
      <Section id="industries">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Industries We Serve</h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
          {[
            { icon: Plane, name: "Commercial Airlines" },
            { icon: Wrench, name: "MRO Facilities" },
            { icon: Users, name: "Training Academies" },
            { icon: Briefcase, name: "Charter Operators" },
            { icon: ShieldCheck, name: "Defense & Military" },
          ].map((industry, i) => (
            <div key={i} className="flex flex-col items-center gap-4 p-6 rounded-lg hover:bg-muted/50 transition-colors group">
              <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-full group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <industry.icon className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200">{industry.name}</h3>
            </div>
          ))}
        </div>
      </Section>

      {/* Map Section */}
      <Section className="py-0 bg-slate-950 relative h-[600px] flex items-center">
        <div className="absolute inset-0 z-0 opacity-60">
           <img 
              src={mapImage} 
              alt="Global Reach" 
              className="w-full h-full object-cover"
            />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10" />
        
        <div className="container relative z-20 px-4 md:px-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4 text-blue-400">
              <Globe className="h-5 w-5" />
              <span className="font-bold uppercase tracking-widest">Global Reach</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Support Where You Need It
            </h2>
            <p className="text-slate-300 text-lg mb-8">
              With a strategic network of partners and line stations, we provide support across major aviation hubs in Europe, Middle East, Asia, and the Americas.
            </p>
            
            <div className="space-y-4">
              {["London, UK (HQ)", "Dubai, UAE", "Singapore", "Miami, USA"].map((loc) => (
                <div key={loc} className="flex items-center gap-3 text-white/80">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="font-medium">{loc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" background="muted">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h4 className="text-primary font-bold uppercase tracking-widest mb-2">Get In Touch</h4>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-slate-900 dark:text-white">
              Ready to Elevate Your Operations?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contact our team today to discuss your aviation requirements. Whether you need aircraft components, MRO setup consultancy, or manpower solutions, we are here to help.
            </p>
            
            <div className="bg-white dark:bg-slate-800 p-8 shadow-lg border-l-4 border-primary mb-8">
              <h3 className="font-bold text-xl mb-2">Direct Contact</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">For urgent inquiries regarding AOG (Aircraft on Ground) or critical support:</p>
              <div className="flex items-center gap-2 text-2xl font-bold text-primary hover:text-blue-700 transition-colors">
                <a href="mailto:arshadali.adams@gmail.com">arshadali.adams@gmail.com</a>
              </div>
            </div>
          </div>
          
          <div>
            <ContactForm />
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
