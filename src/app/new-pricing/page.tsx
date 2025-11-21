import { Check, Clock, Lightbulb, Plus, Rocket } from "lucide-react";
import VerticalTag from "@/components/vertical-tag";

export const metadata = {
  title: "Pricing",
};

const pricingData = [
  {
    title: "VISITOR MANAGEMENT SYSTEM (ViMS)",
    plans: [
      {
        type: "BASIC",
        price: "FREE",
        period: "FOR STARTERS",
        icon: Lightbulb,
        desc: "Perfect for startups",
        features: ["Limit 50 visitors per month"],
        bgColor: "bg-white",
        borderColor: "border-gray-200",
      },
      {
        type: "STANDARD",
        price: "£1,100",
        period: "PER ANNUM",
        icon: Clock,
        desc: "Get started with the essentials",
        features: [
          "Full Portal Access",
          "Create Pre-Appointment",
          "Create Different Visitor Type",
          "Blacklist Function",
          "Emergency Evacuation Report",
          "Configurable Self-Registration URL based on Visitor Type",
        ],
        bgColor: "bg-gray-50",
        borderColor: "border-transparent",
      },
      {
        type: "PREMIUM",
        price: "£2,200",
        period: "PER ANNUM",
        icon: Rocket,
        desc: "Power up your operations",
        features: [
          "Full Portal Access",
          "Create Pre-Appointment",
          "Generate Visitor QR",
          "Create Different Visitor Type",
          "Blacklist Function",
          "Emergency Evacuation Report",
          "Configurable Self-Registration URL based on Visitor Type",
          "Facility & Hot Desk Booking",
          "Appointment Scheduling",
          "Permit to Work",
          "Dynamic QR",
        ],
        bgColor: "bg-[#E0EEFF]",
        borderColor: "border-blue-100",
      },
    ],
    addons: [
      { name: "Receptionist License", price: "£150" },
      { name: "Self Service Kiosk", price: "£450" },
      { name: "Host App for 500 users", price: "£175" },
      { name: "Integration to Access Control", price: "£900" },
      { name: "Remote Setup & Training", price: "£250" },
    ],
  },
  {
    title: "TIME ATTENDANCE MANAGEMENT SYSTEM (TAMS)",
    plans: [
      {
        type: "BASIC",
        price: "FREE",
        period: "FOR STARTERS",
        icon: Lightbulb,
        desc: "Perfect for startups",
        features: ["Limit 10 Users"],
        bgColor: "bg-white",
        borderColor: "border-gray-200",
      },
      {
        type: "STANDARD",
        price: "£1,465",
        period: "PER ANNUM",
        icon: Clock,
        desc: "Get started with the essentials",
        features: [
          "Basic Shift Report",
          "Mobile Attendance Module (on Android & iOS) for 200 Users",
        ],
        bgColor: "bg-gray-50",
        borderColor: "border-transparent",
      },
      {
        type: "PREMIUM",
        price: "£4,500",
        period: "PER ANNUM",
        icon: Rocket,
        desc: "Power up your operations",
        features: [
          "Complex Shift Management",
          "OT Logic Module",
          "Offense Management and Approval Module",
          "Leave Management Module",
          "Mobile Attendance Module (on Android & iOS) for 1000 Users",
        ],
        bgColor: "bg-[#E0EEFF]",
        borderColor: "border-blue-100",
      },
    ],
    addons: [
      { name: "Host App for 500 users", price: "£335" },
      { name: "Integration to Access Control", price: "£900" },
      { name: "Remote Setup & Training", price: "£250" },
    ],
  },
  {
    title: "INCIDENT MANAGEMENT SYSTEM (IMS)",
    plans: [
      {
        type: "BASIC",
        price: "FREE",
        period: "FOR STARTERS",
        icon: Lightbulb,
        desc: "Perfect for startups",
        features: ["Limit to 50 incident per month"],
        bgColor: "bg-white",
        borderColor: "border-gray-200",
      },
      {
        type: "STANDARD",
        price: "£2,250",
        period: "PER ANNUM",
        icon: Clock,
        desc: "Get started with the essentials",
        features: [
          "Server Management Module",
          "Web Incident Module",
          "Workflow Automation Module included",
          "Dedicated URL Guest Submission Module",
        ],
        bgColor: "bg-[#E0EEFF]",
        borderColor: "border-blue-100",
      },
    ],
    addons: [
      { name: "Mobile App (per unit)", price: "£75" },
      { name: "Integration to Access Control", price: "£900" },
      { name: "Remote Setup & Training", price: "£250" },
    ],
  },
  {
    title: "GUARD TOUR (GTS)",
    plans: [
      {
        type: "BASIC",
        price: "FREE",
        period: "FOR STARTERS",
        icon: Lightbulb,
        desc: "Perfect for startups",
        features: ["1 App with limit to 5 checkpoints (QR/Tag)"],
        bgColor: "bg-white",
        borderColor: "border-gray-200",
      },
      {
        type: "STANDARD",
        price: "£345",
        period: "",
        icon: Clock,
        desc: "Get started with the essentials",
        features: ["Hardware Min purchase 2 Units", "Guard Tour Portal"],
        bgColor: "bg-[#E0EEFF]",
        borderColor: "border-blue-100",
      },
    ],
    addons: [
      { name: "Mobile App (per unit)", price: "£75" },
      { name: "Remote Setup & Training", price: "£250" },
    ],
  },
];

export default function NewPricingPage() {
  return (
    <div className="w-full mx-auto px-4 md:px-6 xl:px-[120px] py-10 md:py-14 font-sans text-[#333]">
      <h1 className="text-center text-3xl md:text-4xl font-extrabold text-[#282828] mb-16 uppercase tracking-wide">
        PRICING
      </h1>

      <div className="space-y-24">
        {pricingData.map((section, idx) => (
          <div key={idx}>
            <h2 className="text-center text-sm md:text-base font-bold text-[#282828] mb-8 uppercase tracking-wider">
              {section.title}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Plans */}
              {section.plans.map((plan, pIdx) => (
                <div
                  key={pIdx}
                  className={`rounded-xl p-6 md:p-8 flex flex-col h-full border ${plan.borderColor} ${plan.bgColor} shadow-sm hover:shadow-md transition-shadow`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-10 h-10 rounded-full bg-[#0154D6] flex items-center justify-center text-white">
                      <plan.icon size={20} fill="white" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#0154D6]">{plan.price}</div>
                      {plan.period && (
                        <div className="text-[10px] font-bold text-[#555] uppercase">
                          {plan.period}
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#282828] mb-1">{plan.type}</h3>
                  <p className="text-xs text-gray-500 italic mb-6">{plan.desc}</p>

                  <ul className="space-y-2 mt-auto">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-[11px] text-gray-600 leading-tight">
                        <span className="mt-0.5 w-1 h-1 rounded-full bg-gray-400 flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-6 pt-4 border-t border-gray-200/50 text-[10px] text-gray-400 text-center">
                     {section.title.split('(')[1]?.replace(')', '') || section.title}
                  </div>
                </div>
              ))}

              {/* Add-ons */}
              <div className="rounded-xl p-6 md:p-8 flex flex-col h-full border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-[#0154D6] flex items-center justify-center text-white">
                    <Plus size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-[#555] uppercase tracking-wide">
                    ADD-ONS
                  </h3>
                </div>
                
                <p className="text-xs text-gray-400 italic mb-4">Enhance your plan with add-ons</p>

                <ul className="space-y-3">
                  {section.addons.map((addon, aIdx) => (
                    <li key={aIdx} className="flex justify-between items-start text-[11px] text-gray-600 leading-tight border-b border-dashed border-gray-200 pb-1 last:border-0">
                      <span className="pr-2">{addon.name}</span>
                      <span className="font-bold text-[#555]">{addon.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Divider line except for the last item */}
            {idx < pricingData.length - 1 && (
              <div className="w-full h-px bg-gray-200 mt-16 mx-auto max-w-4xl"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
