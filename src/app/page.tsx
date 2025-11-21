import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  Check,
  ChevronRight,
  Cloud,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react";
import BookFreeDemoButton from "@/components/book-free-demo-button";

export const metadata = { title: "CALMS International | Home" };

export default function Home() {
  const whyChoose = [
    {
      icon: Cloud,
      title: "Cloud-Based Platform & Scalability",
      text: "Deploy globally with ease and reliability using our cloud-native architecture.",
    },
    {
      icon: ShieldCheck,
      title: "Data-Centric Security & Compliance",
      text: "Protect your data with enterprise-grade security and global compliance standards.",
    },
    {
      icon: BarChart3,
      title: "Data-Driven Insights",
      text: "Empower smarter decisions with real-time analytics and measurable ROI.",
    },
    {
      icon: Briefcase,
      title: "Proven Industry Expertise",
      text: "Trusted by leading enterprises and institutions across various sectors worldwide.",
    },
    {
      icon: Smartphone,
      title: "Mobile Security Integration",
      text: "Compatible with iOS and Android for seamless workforce management on the go.",
    },
    {
      icon: Zap,
      title: "Real-Time Performance",
      text: "Experience zero latency with our high-performance, optimized cloud infrastructure.",
    },
  ];

  const solutions = [
    {
      id: "vims",
      label: "ViMS",
      title: "Visitor Management System",
      desc: "Streamline visitor check-ins, enhance security, and improve the visitor experience.",
      href: "/solutions/vims",
    },
    {
      id: "tams",
      label: "TAMS",
      title: "Time Attendance Management System",
      desc: "Ensure accurate time tracking, payroll integration, and workforce productivity.",
      href: "/solutions/tams",
    },
    {
      id: "ims",
      label: "IMS",
      title: "Incident Management System",
      desc: "Report, track, and resolve incidents efficiently to maintain a safe environment.",
      href: "/solutions/ims",
    },
    {
      id: "gts",
      label: "GTS",
      title: "Guard Tour System",
      desc: "Monitor security patrols in real-time and ensure comprehensive site coverage.",
      href: "/solutions/gts",
    },
  ];

  const sectors = [
    { src: "/images/sectors/sector-corporate.jpg", label: "Corporate" },
    { src: "/images/sectors/sector-schools.jpg", label: "Education" },
    { src: "/images/sectors/sector-hospitals.jpg", label: "Healthcare" },
    { src: "/images/sectors/sector-gated.jpg", label: "Residential" },
    { src: "/images/sectors/sector-construction.jpg", label: "Construction" },
    { src: "/images/sectors/sector-events.jpg", label: "Events" },
  ];

  return (
    <div className="flex flex-col font-sans text-[#333]">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[600px] md:h-[700px] flex items-center bg-slate-900 overflow-hidden">
        {/* Background Image Placeholder - using a dark overlay for now */}
        <div className="absolute inset-0 z-0">
           {/* Ideally this would be a real image of a meeting room/office */}
           <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 z-10" />
           {/* Placeholder for the actual background image if available later */}
           {/* <Image src="/images/hero-bg.jpg" alt="Background" fill className="object-cover opacity-50" /> */}
        </div>

        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 md:px-12 text-white">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Driving Innovation in Smart ID, Security & Workforce Solutions
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
              Flexible Deployment. Scalable Performance. Trusted by Sectors Across Industries.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <BookFreeDemoButton />
              <Link
                href="#solutions"
                className="px-8 py-2 rounded-full font-semibold border border-white text-white hover:bg-white hover:text-[#0154D6] transition-colors"
              >
                Explore Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT CALMS CLOUD */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="relative w-full aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden shadow-lg border border-gray-200">
               <Image
                 src="/images/Tab.png"
                 alt="CALMS Cloud Dashboard"
                 fill
                 className="object-contain p-4"
               />
            </div>

            {/* Right Content */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1b2b55]">
                About CALMS Cloud
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  CALMS Cloud is a comprehensive & flexible cloud-native solution designed to help organizations manage security, workforce management, and facility operations from a single unified platform. It integrates visitor management, time attendance, incident management, and guard tour systems into one seamless ecosystem.
                </p>
                <p>
                  Experience the power of a centralized cloud platform that optimizes operations, enhances security, and provides real-time insights for better decision-making.
                </p>
                <p>
                  Deploy globally with ease. CALMS Cloud ensures your data is secure, compliant, and always accessible, empowering your workforce to perform at their best, anytime, anywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE CALMS CLOUD */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1b2b55] mb-4">
            Why Choose CALMS Cloud?
          </h2>
          <div className="w-20 h-1 bg-[#0154D6] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto mb-16">
            A centralized cloud platform designed to optimize operations and drive growth.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChoose.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-left border border-gray-100"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-[#0154D6] mb-6">
                  <item.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#1b2b55] mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMPLETE SOLUTION SUITE */}
      <section id="solutions" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b2b55] mb-4">
              Complete Solution Suite
            </h2>
            <div className="w-20 h-1 bg-[#0154D6] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our powerful software working together to transform your security and workforce management.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((sol) => (
              <div
                key={sol.id}
                className="bg-white border border-gray-200 rounded-xl p-8 hover:border-[#0154D6] transition-colors group"
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="bg-[#0154D6] text-white text-sm font-bold px-4 py-1.5 rounded">
                    {sol.label}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#1b2b55] mb-3 group-hover:text-[#0154D6] transition-colors">
                  {sol.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {sol.desc}
                </p>
                <Link
                  href={sol.href}
                  className="inline-flex items-center text-[#0154D6] font-semibold hover:gap-2 transition-all"
                >
                  Learn more <ChevronRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
             <Link
                href="/solutions"
                className="inline-block bg-[#0154D6] text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors"
              >
                View All Solutions
              </Link>
          </div>
        </div>
      </section>

      {/* 5. TRUSTED ACROSS INDUSTRIES */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1b2b55] mb-4">
            Trusted Across Industries
          </h2>
          <div className="w-20 h-1 bg-[#0154D6] mx-auto mb-12"></div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {sectors.map((sector, idx) => (
              <div key={idx} className="relative group overflow-hidden rounded-xl aspect-[3/4]">
                <Image
                  src={sector.src}
                  alt={sector.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-sm font-bold">
                  {sector.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
