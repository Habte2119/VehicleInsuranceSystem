import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Shield,
  Car,
  FileCheck,
  Headset,
  ChevronRight,
  ChevronDown,
  CheckCircle,
  Calculator,
  Camera,
  FileText,
  Sparkles,
  Building2,
  Award,
  Clock,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import FeatureCard from "./FeatureCard";
import HeroSection from "./HeroSection";
import TestimonialCard from "./TestimonialCard";
import InsurancePlanCard from "./InsurancePlanCard";

const HOW_IT_WORKS_STEPS = [
  {
    id: 1,
    step: "01",
    title: "Request an Instant Quote",
    short: "Get Quote",
    icon: Calculator,
    duration: "~2 mins",
    description:
      "Enter your vehicle details, choose your coverage tier (Basic, Standard, or Comprehensive), and customize deductibles or add-ons. Abay Insurance calculates your exact ETB premium transparently.",
    highlights: [
      "Supports private cars, SUVs, taxis & commercial fleets",
      "Transparent deductible & multi-vehicle discount preview",
      "Save or proceed straight to policy activation",
    ],
    ctaLabel: "Try Quote Calculator",
    ctaTo: "/get-quote",
  },
  {
    id: 2,
    step: "02",
    title: "Activate & Download Digital Policy",
    short: "Policy PDF",
    icon: FileText,
    duration: "Instant",
    description:
      "Complete checkout to bind your coverage immediately. Your vehicle and policy are stored securely in your Abay Insurance Customer Portal, with an official downloadable PDF certificate generated on demand.",
    highlights: [
      "Official Abay Insurance S.C. PDF policy certificate",
      "Full coverage breakdown & grace period details",
      "Manage multiple vehicles from one dashboard",
    ],
    ctaLabel: "Explore Plans",
    ctaTo: "/plans",
  },
  {
    id: 3,
    step: "03",
    title: "File Claims With Damage Photos",
    short: "File Claim",
    icon: Camera,
    duration: "~3 mins",
    description:
      "If an incident occurs, submit a claim directly from your dashboard with incident details, preferred repair shop, estimated cost in ETB, and uploaded damage photos or supporting documents.",
    highlights: [
      "Upload multiple incident photos & PDF reports",
      "Choose your preferred or Abay partner garage",
      "Real-time claim ID tracking (CLM-XXXX)",
    ],
    ctaLabel: "Open Customer Portal",
    ctaTo: "/login",
  },
  {
    id: 4,
    step: "04",
    title: "Fast Adjudication & Settlement PDF",
    short: "Get Paid",
    icon: FileCheck,
    duration: "24–48 hrs",
    description:
      "Abay Insurance adjusters inspect your submitted evidence, enforce policy limits accurately, and update your claim status live — generating an official Settlement Letter PDF upon approval.",
    highlights: [
      "Live status updates (Pending, Under Review, Approved)",
      "Instant in-app notifications & audit trail",
      "Official Settlement Notice PDF download",
    ],
    ctaLabel: "Contact Support",
    ctaTo: "/contact",
  },
];

const HOME_FAQS = [
  {
    q: "What is Abay Insurance's digital Vehicle Insurance System?",
    a: "It is Abay Insurance S.C.'s online platform for managing motor insurance from start to finish — calculating ETB quotes, purchasing policies, downloading official PDF certificates, registering vehicles, filing photo-verified claims, and tracking payouts.",
  },
  {
    q: "What currency are quotes, premiums, and payouts shown in?",
    a: "All estimates, policy premiums, coverage limits, deductibles, and claim settlement notices across the platform and generated PDFs are denominated in Ethiopian Birr (ETB).",
  },
  {
    q: "How do I submit damage evidence when filing a claim?",
    a: "After logging in to your Customer Portal, open Claims, choose your active policy, fill in the incident details, and upload clear vehicle damage photos or police/workshop PDFs directly from your device.",
  },
  {
    q: "Can I insure more than one vehicle under a single account?",
    a: "Yes. You can register multiple private or commercial vehicles inside one Abay Insurance account, manage separate policies for each, and benefit from multi-vehicle fleet discounts up to 15%.",
  },
  {
    q: "How can I reach Abay Insurance support?",
    a: "Use the Contact Us page to submit a tracked support ticket anytime, or log in to your dashboard to review notifications and claim updates directly from our underwriting and adjuster team.",
  },
];

const Main = () => {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [activeStepId, setActiveStepId] = useState(1);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Interactive mini estimator state
  const [estTier, setEstTier] = useState("Standard");
  const [estValue, setEstValue] = useState(1200000);
  const [estDeductible, setEstDeductible] = useState(500);
  const [estModel, setEstModel] = useState("");
  const [estEmail, setEstEmail] = useState("");

  const activeStep =
    HOW_IT_WORKS_STEPS.find((s) => s.id === activeStepId) || HOW_IT_WORKS_STEPS[0];

  const plans = useMemo(() => {
    const isAnnual = billingCycle === "annual";
    const formatPrice = (monthly) =>
      isAnnual
        ? `${Math.round(monthly * 12 * 0.9).toLocaleString()} ETB`
        : `${monthly} ETB`;

    return [
      {
        title: "Basic",
        price: formatPrice(59),
        period: isAnnual ? "yearly" : "monthly",
        subnote: isAnnual ? "Includes 10% annual savings" : "Billed monthly • No lock-in",
        description: "Essential third-party protection for budget-conscious drivers.",
        features: [
          "Third-party bodily injury liability",
          "Property damage protection (25,000 ETB)",
          "Basic emergency roadside jumpstart",
          "Instant digital proof of insurance PDF",
        ],
        buttonText: "Choose Basic",
      },
      {
        title: "Standard",
        price: formatPrice(89),
        period: isAnnual ? "yearly" : "monthly",
        popular: true,
        subnote: isAnnual ? "Includes 10% annual savings" : "Best value for everyday driving",
        description: "Our most popular comprehensive choice for everyday personal vehicles.",
        features: [
          "Everything in Basic included",
          "Full collision damage (500 ETB deductible)",
          "Theft, fire & weather hazard protection",
          "Enhanced roadside towing & breakdown aid",
          "Fast-track 24-hour claim adjudication",
        ],
        buttonText: "Choose Standard",
      },
      {
        title: "Comprehensive",
        price: formatPrice(139),
        period: isAnnual ? "yearly" : "monthly",
        subnote: isAnnual ? "Includes 10% annual savings" : "Maximum peace of mind",
        description: "Ultimate bumper-to-bumper protection for SUVs, new & fleet vehicles.",
        features: [
          "Everything in Standard included",
          "Zero-deductible glass & windshield repair",
          "Rental vehicle reimbursement (50 ETB/day)",
          "New vehicle replacement guarantee",
          "24/7 VIP priority claims concierge",
        ],
        buttonText: "Choose Comprehensive",
      },
    ];
  }, [billingCycle]);

  const liveEstimate = useMemo(() => {
    const baseMap = { Basic: 59, Standard: 89, Comprehensive: 139 };
    const deductibleFactor = estDeductible === 250 ? 1.25 : estDeductible === 1000 ? 0.85 : 1;
    const valueFactor = 1 + Math.max(0, (estValue - 800000) / 8000000);
    const monthly = Math.round((baseMap[estTier] || 89) * deductibleFactor * valueFactor);
    const annual = Math.round(monthly * 12 * 0.9);
    return { monthly, annual };
  }, [estTier, estValue, estDeductible]);

  const ActiveStepIcon = activeStep.icon;

  return (
    <main className="flex-1 bg-white dark:bg-slate-950 transition-colors">
      {/* 1. Interactive Hero Section */}
      <HeroSection />

      {/* 2. About Abay Insurance Snapshot Band */}
      <section className="py-12 bg-gradient-to-r from-sky-50 via-blue-50/90 to-slate-100 dark:from-slate-900 dark:via-slate-900/95 dark:to-slate-800 text-slate-900 dark:text-white border-y border-sky-200/80 dark:border-slate-800 transition-colors">
        <div className="container px-4 mx-auto md:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-blue-200/80 dark:border-slate-700 text-blue-800 dark:text-amber-300 text-xs font-bold uppercase tracking-wider shadow-xs">
                <Building2 className="w-3.5 h-3.5 text-amber-500" />
                <span>Abay Insurance S.C. • Ethiopia</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                Reliable Ethiopian motor protection, now fully digital.
              </h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Built for Abay Insurance policyholders and adjusters, this platform replaces slow paper workflows with instant ETB quotes, secure vehicle management, photo-backed claims, and official PDF documents.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {[
                { label: "Coverage Currency", value: "ETB", sub: "Transparent pricing" },
                { label: "Avg. Quote Time", value: "< 2 min", sub: "Online calculator" },
                { label: "Claim Verification", value: "Photo + PDF", sub: "Digital evidence" },
                { label: "Fleet Discount", value: "Up to 15%", sub: "Multi-vehicle accounts" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white/85 dark:bg-slate-800/80 backdrop-blur-sm border border-sky-200/80 dark:border-slate-700/80 rounded-2xl p-4 shadow-xs hover:shadow-md hover:border-blue-300 dark:hover:border-sky-600/60 transition"
                >
                  <div className="text-lg sm:text-xl font-black text-blue-800 dark:text-amber-300">
                    {item.value}
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">{item.label}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive "How It Works" Stepper */}
      <section
        className="py-20 bg-white dark:bg-slate-950 transition-colors"
        id="how-it-works"
      >
        <div className="container px-4 mx-auto md:px-6 max-w-6xl">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-sky-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1.5 rounded-full border border-blue-200 dark:border-blue-800/50">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Simple Digital Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
              How Abay Insurance Works
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-base md:text-lg">
              Click any step below to explore how you move from quote to payout online.
            </p>
          </div>

          {/* Step Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {HOW_IT_WORKS_STEPS.map((s) => {
              const Icon = s.icon;
              const isActive = s.id === activeStepId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveStepId(s.id)}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                    isActive
                      ? "bg-blue-700 text-white border-blue-700 shadow-lg shadow-blue-700/20 -translate-y-0.5"
                      : "bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-sky-600"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive
                        ? "bg-white/20 text-amber-300"
                        : "bg-white dark:bg-slate-800 text-blue-700 dark:text-sky-400 border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-[10px] font-black uppercase tracking-wider ${
                        isActive ? "text-amber-300" : "text-slate-400"
                      }`}
                    >
                      Step {s.step}
                    </div>
                    <div className="text-sm font-bold truncate">{s.short}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Card */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm transition-all">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 rounded-full bg-blue-700 text-white">
                    Step {activeStep.step}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    {activeStep.duration}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {activeStep.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeStep.description}
                </p>
                <div className="pt-2">
                  <Link to={activeStep.ctaTo}>
                    <button className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm px-5 py-3 rounded-xl shadow-md shadow-blue-700/20 transition cursor-pointer">
                      <span>{activeStep.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              </div>

              <div className="md:col-span-5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-sky-400 flex items-center justify-center border border-blue-100 dark:border-blue-800/50">
                    <ActiveStepIcon className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                    What's Included
                  </div>
                </div>
                <ul className="space-y-3">
                  {activeStep.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Advantages / Features Section */}
      <section
        className="py-20 bg-slate-50 dark:bg-slate-950/70 border-y border-slate-200/60 dark:border-slate-800/80 transition-colors"
        id="features"
      >
        <div className="container px-4 mx-auto md:px-6 max-w-6xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-sky-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1.5 rounded-full border border-blue-200 dark:border-blue-800/50">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              Core Advantages
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
              Why Choose Abay Insurance
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed">
              Modern digital tools backed by transparent Ethiopian motor insurance coverage and rapid claims adjudication.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={Shield}
              tag="Popular"
              title="Comprehensive Coverage"
              description="Protect against collision, weather, fire, theft, and third-party liabilities with clear coverage ceilings in ETB."
            />
            <FeatureCard
              icon={FileCheck}
              tag="Digital"
              title="Easy Claims Process"
              description="Submit damage photos and supporting documents online, track review status live, and download settlement letters."
            />
            <FeatureCard
              icon={Car}
              tag="Save 15%"
              title="Multi-Vehicle Fleet Support"
              description="Insure personal family vehicles or business fleets under one unified Abay Insurance account with fleet discounts."
            />
            <FeatureCard
              icon={Headset}
              tag="24/7"
              title="Dedicated Claims Support"
              description="Reach our customer care and underwriting team anytime with tracked support tickets and instant notifications."
            />
            <FeatureCard
              icon={CheckCircle}
              tag="Instant"
              title="Automated Policy PDFs"
              description="Receive verified Abay Insurance S.C. policy certificates, statements, and loss-run reports ready for download."
            />
            <FeatureCard
              icon={Calculator}
              tag="Flexible"
              title="Tailored Coverage Tiers"
              description="Customize deductibles (250, 500, or 1,000 ETB), liability limits, and optional add-ons that fit your budget."
            />
          </div>
        </div>
      </section>

      {/* 5. Insurance Plans with Interactive Billing Toggle */}
      <section className="py-20 bg-white dark:bg-slate-950 transition-colors" id="plans">
        <div className="container px-4 mx-auto md:px-6">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-sky-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800/50">
              Pricing & Packages (ETB)
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
              Abay Insurance Coverage Plans
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-base md:text-lg">
              Choose the right level of protection tailored for your vehicle and daily drive.
            </p>

            {/* Monthly / Annual Switch */}
            <div className="mt-6 inline-flex items-center p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`px-5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("annual")}
                className={`px-5 py-2 rounded-xl text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
                  billingCycle === "annual"
                    ? "bg-blue-700 text-white shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <span>Annual</span>
                <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.5 rounded-full">
                  -10%
                </span>
              </button>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-3 items-stretch max-w-6xl mx-auto">
            {plans.map((plan) => (
              <InsurancePlanCard key={plan.title} {...plan} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/plans"
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 dark:text-sky-400 hover:text-blue-800 dark:hover:text-sky-300 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800/60 px-6 py-3 rounded-xl transition shadow-sm"
            >
              <span>View Full Plan Comparison, Deductibles & FAQs</span>
              <span className="text-base">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section
        className="py-20 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200/60 dark:border-slate-800/80 transition-colors"
        id="testimonials"
      >
        <div className="container px-4 mx-auto md:px-6">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-sky-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800/50">
              Verified Feedback
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
              What Abay Policyholders Say
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-base md:text-lg">
              Trusted by drivers and commercial fleet owners across Ethiopia.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
            <TestimonialCard
              name="Abel Birhanu"
              title="Toyota RAV4 Owner"
              city="Addis Ababa"
              testimonial="Filing a claim was incredibly simple. Their online system made the entire approval smooth, transparent, and settled in 48 hours."
              rating={5}
            />
            <TestimonialCard
              name="Hana Kamil"
              title="Honda CR-V Owner"
              city="Bahir Dar"
              testimonial="The customer service at Abay Insurance is exceptional. They helped me find the perfect coverage tier and bundle discounts for my family cars."
              rating={5}
            />
            <TestimonialCard
              name="Habte Hailu"
              title="Ford F-150 Fleet Owner"
              city="Adama"
              testimonial="After comparing multiple insurance systems, Abay Insurance offered the best transparent ETB rates and immediate automated digital certificate downloads."
              rating={5}
            />
          </div>
        </div>
      </section>

      {/* 7. Interactive Quick Quote Estimator */}
      <section
        className="py-20 bg-gradient-to-br from-blue-50/90 via-sky-50/40 to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950 text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-800 transition-colors"
        id="cta"
      >
        <div className="container px-4 mx-auto md:px-6 max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block px-3.5 py-1 bg-blue-100 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-400/30 text-blue-800 dark:text-sky-300 text-xs font-bold rounded-full uppercase tracking-wider">
                Interactive Premium Estimator
              </span>
              <h2 className="text-3xl font-extrabold md:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
                Estimate your Abay Insurance rate in seconds.
              </h2>
              <p className="text-slate-600 dark:text-slate-300 md:text-lg leading-relaxed">
                Adjust your plan tier, vehicle value, and deductible on the right to preview an instant ETB estimate — no account required.
              </p>

              {/* Live Output Summary */}
              <div className="grid grid-cols-2 gap-3 pt-2 max-w-md">
                <div className="bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800/60 rounded-2xl p-4 shadow-sm">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Est. Monthly
                  </div>
                  <div className="text-2xl font-black text-blue-700 dark:text-sky-400 mt-1">
                    {liveEstimate.monthly.toLocaleString()} ETB
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl p-4 shadow-sm">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Est. Annual (-10%)
                  </div>
                  <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                    {liveEstimate.annual.toLocaleString()} ETB
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold">
                <span className="text-emerald-700 dark:text-emerald-400">✓ Instant Digital Policy</span>
                <span className="text-blue-700 dark:text-sky-400">✓ 98.4% Claim Approval</span>
                <span className="text-slate-600 dark:text-slate-300">✓ Transparent ETB Rates</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-7 sm:p-8 shadow-xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white transition-colors">
                <div className="mb-5">
                  <span className="text-[11px] font-bold text-blue-700 dark:text-sky-400 uppercase tracking-wider block mb-1">
                    Abay Online Calculator
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                    Customize Your Estimate
                  </h3>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    navigate(
                      `/get-quote?plan=${encodeURIComponent(estTier)}&model=${encodeURIComponent(
                        estModel
                      )}&email=${encodeURIComponent(estEmail)}`
                    );
                  }}
                  className="space-y-4"
                >
                  {/* Tier Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Coverage Tier
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Basic", "Standard", "Comprehensive"].map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setEstTier(tier)}
                          className={`py-2 px-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            estTier === tier
                              ? "bg-blue-700 text-white border-blue-700 shadow-sm"
                              : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400"
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Vehicle Value Slider */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <label className="font-bold text-slate-700 dark:text-slate-300">
                        Vehicle Market Value
                      </label>
                      <span className="font-black text-blue-700 dark:text-sky-400">
                        {estValue.toLocaleString()} ETB
                      </span>
                    </div>
                    <input
                      type="range"
                      min="300000"
                      max="6000000"
                      step="100000"
                      value={estValue}
                      onChange={(e) => setEstValue(Number(e.target.value))}
                      className="w-full accent-blue-700 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                      <span>300k ETB</span>
                      <span>6M ETB</span>
                    </div>
                  </div>

                  {/* Deductible Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Deductible Amount
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[250, 500, 1000].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setEstDeductible(d)}
                          className={`py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            estDeductible === d
                              ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                              : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400"
                          }`}
                        >
                          {d.toLocaleString()} ETB
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        Vehicle Make & Model
                      </label>
                      <input
                        name="model"
                        type="text"
                        value={estModel}
                        onChange={(e) => setEstModel(e.target.value)}
                        placeholder="e.g. Toyota Corolla"
                        required
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        Your Email Address
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={estEmail}
                        onChange={(e) => setEstEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-800 to-blue-600 hover:from-blue-900 hover:to-blue-700 text-white font-bold py-3.5 px-5 rounded-xl text-sm shadow-lg shadow-blue-700/25 transition cursor-pointer"
                  >
                    <span>Continue With Official {estTier} Quote</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-center text-slate-400 dark:text-slate-500">
                    No credit card required. Free, no-obligation Abay Insurance estimate.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Interactive FAQ Accordion */}
      <section className="py-20 bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800 transition-colors" id="faq">
        <div className="container px-4 mx-auto md:px-6 max-w-4xl">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-sky-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800/50">
              <HelpCircle className="w-3.5 h-3.5" />
              Quick Answers
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? "bg-blue-50/50 dark:bg-slate-900 border-blue-300 dark:border-sky-700/60 shadow-sm"
                      : "bg-slate-50/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-blue-700 dark:text-sky-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Main;
