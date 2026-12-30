import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import {
  Mail,
  Phone,
  Clock,
  MapPin,
  Globe,
  Send,
  RefreshCw,
  CheckCircle2,
  Copy,
  Check,
  Shield,
  MessageSquare,
} from "lucide-react";
import api from "../lib/axios";
import useAuthStore from "../store/authStore";

export default function ContactUs() {
  const [searchParams] = useSearchParams();
  const { user } = useAuthStore();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const subjectParam = searchParams.get("subject") || "";
    setForm((prev) => ({
      ...prev,
      name: prev.name || (user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() : ""),
      email: prev.email || user?.email || "",
      phone: prev.phone || user?.profile?.phone || "",
      subject: prev.subject || subjectParam,
    }));
  }, [user, searchParams]);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.post("/contact", form);

      if (res.data?.success) {
        setTicketId(res.data.ticketId || "");
        setSubmitted(true);
        toast.success(
          res.data.message || "Your inquiry has been sent to our customer care team."
        );
      } else {
        toast.error(res.data?.message || "Failed to submit inquiry.");
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to submit inquiry. Please try again or call our hotline."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyTicket = () => {
    if (!ticketId) return;
    navigator.clipboard.writeText(ticketId);
    setCopied(true);
    toast.success("Ticket ID copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-100 transition-colors">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sky-50 via-blue-50/70 to-slate-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-900 text-slate-900 dark:text-white py-14 sm:py-18 px-4 md:px-8 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800/60 text-blue-800 dark:text-sky-300 text-xs font-bold rounded-full uppercase tracking-wider mb-4 shadow-xs">
            <img src="/abay-logo.svg" alt="Abay" className="w-4 h-4 rounded-sm" />
            <span>Abay Insurance S.C. • Support & Claims Desk</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-4">
            Contact Abay Insurance
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Have questions about motor coverage in ETB, filing an accident claim, or managing fleet policies? Reach Abay Insurance S.C.'s head office and customer care team in Addis Ababa.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-14 px-4 md:px-8 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8 sm:gap-10">
          {/* Contact Information Cards */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4 transition-colors">
              <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/40 text-blue-700 dark:text-sky-400 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Abay Head Office</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                 Addis Ababa, Ethiopia
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  P.O. Box: 5879
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4 transition-colors">
              <div className="w-11 h-11 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border border-sky-100 dark:border-sky-800/40 text-blue-700 dark:text-sky-400 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Phone & Claims Desk</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Speak directly with Abay Insurance support.</p>
                <a href="tel:+251115535300" className="text-sm font-bold text-blue-700 dark:text-sky-400 mt-1.5 block hover:underline">
                  +251 10611602
                </a>
          
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4 transition-colors">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-800/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Email & Official Site</h3>
                <a href="mailto:info@abayinsurance.com" className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1.5 block hover:underline break-all">
                abayinsurance@gmail.com
                </a>

              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4 transition-colors">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-100 dark:border-amber-800/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Operating Hours</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Online Portal & Claims: <strong className="text-slate-900 dark:text-white">24/7</strong></p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">Head Office: Mon – Fri, 8:00 AM – 5:00 PM</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Sat: 8:00 AM – 12:00 PM</p>
              </div>
            </div>

            <div className="bg-sky-50/80 dark:bg-slate-800/70 p-4 rounded-2xl border border-sky-200/80 dark:border-slate-700 flex items-center gap-3">
              <Shield className="w-5 h-5 text-blue-700 dark:text-amber-300 shrink-0" />
              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                Every inquiry sent to <strong>Abay Insurance S.C.</strong> gets a tracked reference ticket for fast follow-up.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-7 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="w-5 h-5 text-blue-700 dark:text-sky-400" />
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Send an Inquiry to Abay Insurance</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6">Our motor underwriting and claims specialists will respond promptly with your reference ticket.</p>

            {submitted ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-3xl p-8 sm:p-10 text-center text-emerald-900 dark:text-emerald-100">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-black text-2xl text-emerald-950 dark:text-emerald-100">Inquiry Logged Successfully!</h3>
                <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 mt-2 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{form.name}</strong>. Your support inquiry has been submitted and queued for our claims and underwriting team.
                </p>

                {ticketId && (
                  <div className="my-6 inline-flex items-center gap-3 bg-white dark:bg-slate-900 px-5 py-3 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 shadow-sm">
                    <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                      Reference Ticket:
                    </span>
                    <span className="font-mono font-bold text-base text-slate-900 dark:text-white">
                      {ticketId}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyTicket}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition cursor-pointer"
                      title="Copy Reference Ticket"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setTicketId("");
                      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
                    }}
                    className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition shadow-md shadow-emerald-600/20 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      disabled={submitting}
                      placeholder="e.g. Abebe Kebede"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-800 transition disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      disabled={submitting}
                      placeholder="e.g. abebe@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-800 transition disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      disabled={submitting}
                      placeholder="+251 9XX XXX XXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-800 transition disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Subject / Department
                    </label>
                    <select
                      disabled={submitting}
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 transition disabled:opacity-60"
                    >
                      <option value="">Select a department...</option>
                      <option value="Motor Policy Inquiry">Motor Policy Inquiry</option>
                      <option value="Accident & Claims Support">Accident & Claims Support</option>
                      <option value="Quote & Pricing (ETB)">Quote & Pricing (ETB)</option>
                      <option value="Fleet / Commercial Insurance">Fleet / Commercial Insurance</option>
                      <option value="Certificate & PDF Support">Certificate & PDF Support</option>
                      <option value="General Support">General Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    disabled={submitting}
                    rows={4}
                    placeholder="Describe how we can assist you..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-800 transition resize-none disabled:opacity-60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl text-sm shadow-lg shadow-blue-600/25 transition cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Transmitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}