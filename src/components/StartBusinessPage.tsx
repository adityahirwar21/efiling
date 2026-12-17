import { useRef, useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2 } from "lucide-react";
import { categories } from "../data/services";
import { isValidEmail, normalizeIndianMobile, submitLead } from "../lib/leads";
import { SITE, telLink } from "../config/site";
import { usePageMeta } from "../lib/seo";
import { useRevealOnMount } from "../lib/scroll";

const NOT_SURE = "not-sure";
const STEPS = ["What you need", "Your business", "Contact details"] as const;

type Errors = Partial<Record<"category" | "city" | "name" | "phone" | "email" | "consent", string>>;

const inputClass =
  "w-full rounded-xl border px-4 py-3 bg-white focus:outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 transition";

const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? <p id={id} className="mt-1 text-sm text-red-600">{message}</p> : null;

export const StartBusinessPage = () => {
  usePageMeta({
    title: "Start Your Business",
    path: "/start-business",
    description:
      "Tell us what you need in three quick steps: company registration, GST, trademark, tax or compliance. Our team will call you with the right plan.",
  });
  const [step, setStep] = useState(0);

  // Step 1
  const [categoryId, setCategoryId] = useState("");
  const [serviceId, setServiceId] = useState("");
  // Step 2
  const [stage, setStage] = useState("New business");
  const [businessName, setBusinessName] = useState("");
  const [city, setCity] = useState("");
  // Step 3
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [botcheck, setBotcheck] = useState("");

  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const submittingRef = useRef(false);

  const category = categories.find((c) => c.id === categoryId);
  const service = category?.services.find((s) => s.id === serviceId);
  const needLabel =
    categoryId === NOT_SURE ? "Not sure yet – needs advice" : service ? service.name : category?.name ?? "";

  const validateStep = (index: number): Errors => {
    const next: Errors = {};
    if (index === 0 && !categoryId) next.category = "Please choose what you need help with.";
    if (index === 1 && city.trim().length < 2) next.city = "Please enter your city.";
    if (index === 2) {
      if (name.trim().length < 2) next.name = "Please enter your name.";
      if (!normalizeIndianMobile(phone)) next.phone = "Enter a valid 10-digit Indian mobile number.";
      if (email.trim() && !isValidEmail(email)) next.email = "Enter a valid email or leave it empty.";
      if (!consent) next.consent = "Please agree so we can contact you.";
    }
    return next;
  };

  const goNext = () => {
    const found = validateStep(step);
    setErrors(found);
    // Uses the step from this render (not a functional update), so a fast
    // double click moves forward one step only and never skips validation.
    if (Object.keys(found).length === 0) setStep(Math.min(step + 1, STEPS.length - 1));
  };

  const goBack = () => {
    setErrors({});
    setStep(Math.max(step - 1, 0));
  };

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    if (step < STEPS.length - 1) return goNext();
    if (submittingRef.current) return;

    const found = validateStep(2);
    setErrors(found);
    const mobile = normalizeIndianMobile(phone);
    if (Object.keys(found).length > 0 || !mobile) return;

    submittingRef.current = true;
    setStatus("submitting");
    setServerError("");

    const result = await submitLead({
      subject: `Start business enquiry – ${needLabel}`,
      name,
      phone: mobile,
      email,
      botcheck,
      fields: {
        need: needLabel,
        category: category?.name ?? "Not sure",
        business_stage: stage,
        business_name: businessName.trim() || "-",
        city: city.trim(),
        message: message.trim() || "-",
        page_url: window.location.href,
        consent: `Agreed to be contacted about this enquiry (${new Date().toISOString()})`,
      },
    });

    submittingRef.current = false;
    if (result.ok) {
      setStatus("success");
    } else {
      setStatus("error");
      setServerError(result.error ?? "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-20 text-white">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[800px] h-[400px] bg-brand-blue/20 blur-[140px] pointer-events-none" />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-6xl font-bold"
          >
            Start Your <span className="text-brand-blue">Business</span>
          </motion.h1>
          <p className="mt-5 text-lg text-slate-400">
            Answer three quick questions and our team will call you with the right plan.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-2xl px-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 lg:p-12 shadow-xl">
            {status === "success" ? (
              <EnquirySuccess firstName={name.trim().split(" ")[0]} needLabel={needLabel} />
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot */}
                <input
                  type="text"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  value={botcheck}
                  onChange={(e) => setBotcheck(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Progress */}
                <ol className="mb-10 flex items-center gap-2" aria-label="Progress">
                  {STEPS.map((label, i) => (
                    <li key={label} className="flex flex-1 items-center gap-2">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          i < step
                            ? "bg-emerald-500 text-white"
                            : i === step
                              ? "bg-brand-blue text-white"
                              : "bg-slate-100 text-slate-400"
                        }`}
                        aria-current={i === step ? "step" : undefined}
                      >
                        {i < step ? <Check size={16} /> : i + 1}
                      </span>
                      <span className={`hidden sm:block text-sm font-semibold ${i === step ? "text-slate-900" : "text-slate-400"}`}>
                        {label}
                      </span>
                      {i < STEPS.length - 1 && <span className="h-px flex-1 bg-slate-200" />}
                    </li>
                  ))}
                </ol>

                {/* STEP 1 */}
                {step === 0 && (
                  <fieldset>
                    <legend className="text-2xl font-bold text-slate-900">What do you need help with?</legend>
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {[...categories.map((c) => ({ id: c.id, name: c.name })), { id: NOT_SURE, name: "Not sure yet" }].map(
                        (option) => (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => {
                              setCategoryId(option.id);
                              setServiceId("");
                              setErrors({});
                            }}
                            aria-pressed={categoryId === option.id}
                            className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                              categoryId === option.id
                                ? "border-brand-blue bg-brand-blue/5 text-brand-blue"
                                : "border-slate-200 text-slate-700 hover:border-slate-300"
                            }`}
                          >
                            {option.name}
                          </button>
                        ),
                      )}
                    </div>
                    <FieldError id="sb-category-error" message={errors.category} />

                    {category && (
                      <div className="mt-6">
                        <label htmlFor="sb-service" className="block text-sm font-semibold text-slate-700 mb-2">
                          Which service? <span className="font-normal text-slate-400">(optional)</span>
                        </label>
                        <select
                          id="sb-service"
                          value={serviceId}
                          onChange={(e) => setServiceId(e.target.value)}
                          className={`${inputClass} border-slate-200`}
                        >
                          <option value="">Not sure / help me choose</option>
                          {category.services.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </fieldset>
                )}

                {/* STEP 2 */}
                {step === 1 && (
                  <fieldset className="space-y-6">
                    <legend className="text-2xl font-bold text-slate-900">Tell us about your business</legend>

                    <div className="grid grid-cols-2 gap-3">
                      {["New business", "Existing business"].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setStage(option)}
                          aria-pressed={stage === option}
                          className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                            stage === option
                              ? "border-brand-blue bg-brand-blue/5 text-brand-blue"
                              : "border-slate-200 text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label htmlFor="sb-business" className="block text-sm font-semibold text-slate-700 mb-2">
                        Business name <span className="font-normal text-slate-400">(optional)</span>
                      </label>
                      <input
                        id="sb-business"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        className={`${inputClass} border-slate-200`}
                        autoComplete="organization"
                      />
                    </div>

                    <div>
                      <label htmlFor="sb-city" className="block text-sm font-semibold text-slate-700 mb-2">
                        City
                      </label>
                      <input
                        id="sb-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className={`${inputClass} ${errors.city ? "border-red-400" : "border-slate-200"}`}
                        autoComplete="address-level2"
                        aria-invalid={Boolean(errors.city)}
                        aria-describedby={errors.city ? "sb-city-error" : undefined}
                      />
                      <FieldError id="sb-city-error" message={errors.city} />
                    </div>
                  </fieldset>
                )}

                {/* STEP 3 */}
                {step === 2 && (
                  <fieldset className="space-y-5">
                    <legend className="text-2xl font-bold text-slate-900">How can we reach you?</legend>

                    <div>
                      <label htmlFor="sb-name" className="block text-sm font-semibold text-slate-700 mb-2">Full name</label>
                      <input
                        id="sb-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`${inputClass} ${errors.name ? "border-red-400" : "border-slate-200"}`}
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "sb-name-error" : undefined}
                      />
                      <FieldError id="sb-name-error" message={errors.name} />
                    </div>

                    <div>
                      <label htmlFor="sb-phone" className="block text-sm font-semibold text-slate-700 mb-2">Mobile number</label>
                      <input
                        id="sb-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={16}
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`${inputClass} ${errors.phone ? "border-red-400" : "border-slate-200"}`}
                        autoComplete="tel-national"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "sb-phone-error" : undefined}
                      />
                      <FieldError id="sb-phone-error" message={errors.phone} />
                    </div>

                    <div>
                      <label htmlFor="sb-email" className="block text-sm font-semibold text-slate-700 mb-2">
                        Email <span className="font-normal text-slate-400">(optional)</span>
                      </label>
                      <input
                        id="sb-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`${inputClass} ${errors.email ? "border-red-400" : "border-slate-200"}`}
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "sb-email-error" : undefined}
                      />
                      <FieldError id="sb-email-error" message={errors.email} />
                    </div>

                    <div>
                      <label htmlFor="sb-message" className="block text-sm font-semibold text-slate-700 mb-2">
                        Anything else? <span className="font-normal text-slate-400">(optional)</span>
                      </label>
                      <textarea
                        id="sb-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={`${inputClass} border-slate-200`}
                      />
                    </div>

                    <div>
                      <label className="flex items-start gap-3 text-sm text-slate-500 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={consent}
                          onChange={(e) => setConsent(e.target.checked)}
                          className="mt-1 h-4 w-4 shrink-0 accent-brand-blue"
                          aria-invalid={Boolean(errors.consent)}
                        />
                        <span>
                          I agree to be contacted by {SITE.name} about this enquiry. See our{" "}
                          <Link to="/privacy" className="underline hover:text-brand-blue">Privacy Policy</Link>.
                        </span>
                      </label>
                      <FieldError id="sb-consent-error" message={errors.consent} />
                    </div>
                  </fieldset>
                )}

                {/* NAV */}
                <div className="mt-10 flex items-center justify-between gap-4">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={goBack}
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-3 font-semibold text-slate-600 hover:bg-slate-50 transition"
                    >
                      <ArrowLeft size={18} /> Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < STEPS.length - 1 ? (
                    <button
                      type="button"
                      onClick={goNext}
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-8 py-3 font-bold text-white hover:bg-slate-900 transition"
                    >
                      Next <ArrowRight size={18} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-8 py-3 font-bold text-white hover:bg-slate-900 transition disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {status === "submitting" && <Loader2 size={18} className="animate-spin" />}
                      {status === "submitting" ? "Sending..." : "Submit Enquiry"}
                    </button>
                  )}
                </div>

                {status === "error" && (
                  <p role="alert" className="mt-6 text-center text-sm text-red-600 font-medium">
                    {serverError} You can also call{" "}
                    <a href={telLink} className="underline">{SITE.phoneDisplay}</a>.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

const EnquirySuccess = ({ firstName, needLabel }: { firstName: string; needLabel: string }) => {
  const ref = useRevealOnMount<HTMLDivElement>();
  return (
    <div ref={ref} role="status" className="text-center py-8">
      <CheckCircle2 size={64} className="mx-auto text-emerald-500" />
      <h2 className="mt-6 text-3xl font-black text-slate-900">Thank you, {firstName}!</h2>
      <p className="mt-4 text-slate-500">
        We've received your enquiry about <strong className="text-slate-700">{needLabel}</strong>. Our team
        will call you during office hours.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-xl bg-brand-blue px-8 py-3 font-bold text-white hover:bg-slate-900 transition"
      >
        Back to Home
      </Link>
    </div>
  );
};
