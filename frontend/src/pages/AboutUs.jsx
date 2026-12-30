import { Link } from "react-router-dom";
import { Shield, Award, Users, ArrowRight, Building2, MapPin, FileCheck2 } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-100 transition-colors">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sky-50 via-blue-50/70 to-slate-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-900 text-slate-900 dark:text-white py-16 sm:py-20 px-4 md:px-8 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800/60 text-blue-800 dark:text-sky-300 text-xs font-bold rounded-full uppercase tracking-wider mb-4 shadow-xs">
            <img src="/abay-logo.svg" alt="Abay" className="w-4 h-4 rounded-sm" />
            <span>Abay Insurance S.C. • About Us</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-5">
            Pioneering Transparent Vehicle Protection in Ethiopia
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Headquartered in Addis Ababa, <strong>Abay Insurance S.C.</strong> delivers reliable, modern motor insurance — combining fair ETB pricing, instant digital policy certificates, and fast photo-verified claims adjudication.
          </p>
        </div>
      </section>

      {/* Metrics Section (consistent with Home page) */}
      <section className="py-14 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-blue-700 dark:text-sky-400">98.4%</div>
            <p className="text-xs md:text-sm font-semibold text-slate-600 dark:text-slate-300 mt-1">Claim Approval Rate</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black text-blue-700 dark:text-sky-400">24–48h</div>
            <p className="text-xs md:text-sm font-semibold text-slate-600 dark:text-slate-300 mt-1">Claim Review Target</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black text-blue-700 dark:text-sky-400">10,000+</div>
            <p className="text-xs md:text-sm font-semibold text-slate-600 dark:text-slate-300 mt-1">Drivers Protected</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black text-blue-700 dark:text-sky-400">4.9 / 5</div>
            <p className="text-xs md:text-sm font-semibold text-slate-600 dark:text-slate-300 mt-1">Policyholder Rating</p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 px-4 md:px-8 max-w-6xl mx-auto">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-7 sm:p-10 shadow-sm grid md:grid-cols-12 gap-8 items-center mb-16">
          <div className="md:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-amber-300">
              <Building2 className="w-4 h-4 text-amber-500" />
              Who We Are
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Built for Ethiopian Drivers & Commercial Fleets
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              This digital Vehicle Insurance Management System modernizes how Abay Insurance S.C. policyholders quote, purchase, renew, and claim motor coverage. Every amount is calculated and issued transparently in Ethiopian Birr (ETB) — with downloadable PDF policy certificates and settlement letters.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-700 dark:text-sky-400" />
                Bole Sub-City (Atlas Area), Addis Ababa
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Verified Digital PDF Certificates
              </span>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-3">
            {[
              { title: "Basic", desc: "Third-party liability & mandatory cover" },
              { title: "Standard", desc: "Collision, theft, fire & weather protection" },
              { title: "Comprehensive", desc: "Full bumper-to-bumper & rental cover" },
              { title: "Fleet", desc: "Multi-vehicle business discounts up to 15%" },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-sky-50/80 dark:bg-slate-800/80 border border-sky-200/70 dark:border-slate-700 rounded-2xl p-4"
              >
                <div className="text-sm font-black text-blue-800 dark:text-sky-400">{item.title}</div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Built on Integrity & Speed</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">Why thousands of vehicle owners trust Abay Insurance S.C. for peace of mind.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-900 p-7 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/50 text-blue-700 dark:text-sky-400 flex items-center justify-center mb-5">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Zero Hidden Conditions</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Every policy document, deductible schedule, and ETB settlement calculation is explained clearly without obscure legal jargon.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-7 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-800/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-5">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Fast Digital Adjudication</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Claims adjusters inspect uploaded damage photos online, enforce coverage limits accurately, and issue Settlement Notice PDFs promptly.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-7 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-100 dark:border-amber-800/50 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-5">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Dedicated Customer Care</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              From your first quote to claim payout, our support team tracks every inquiry with verified ticket references and live updates.
            </p>
          </div>
        </div>

        {/* CTA banner */}
        <div className="mt-16 bg-gradient-to-r from-sky-50 via-blue-50 to-indigo-50 dark:from-slate-800 dark:via-slate-800/95 dark:to-slate-900 border border-blue-200/80 dark:border-slate-700 text-slate-900 dark:text-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">Experience the Abay Insurance Difference</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">Get your vehicle insured online with transparent ETB pricing in under five minutes.</p>
          </div>
          <Link
            to="/get-quote"
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition shadow-md shadow-blue-700/20 shrink-0"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
