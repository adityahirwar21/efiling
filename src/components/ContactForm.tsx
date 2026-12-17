import { useRef, useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { isValidEmail, normalizeIndianMobile, submitLead } from "../lib/leads";
import { SITE, telLink } from "../config/site";
import { useRevealOnMount } from "../lib/scroll";

type Field = "firstName" | "lastName" | "email" | "phone" | "message" | "consent";
type Errors = Partial<Record<Field, string>>;

const inputClass =
  "w-full rounded-xl border px-4 py-3 focus:outline-none focus:border-brand-blue transition";

export const ContactForm = () => {
  const [values, setValues] = useState({ firstName: "", lastName: "", email: "", phone: "", message: "" });
  const [consent, setConsent] = useState(false);
  const [botcheck, setBotcheck] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const submittingRef = useRef(false);

  const set = (field: keyof typeof values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  const validate = (): Errors => {
    const next: Errors = {};
    if (values.firstName.trim().length < 1) next.firstName = "Please enter your first name.";
    if (values.lastName.trim().length < 1) next.lastName = "Please enter your last name.";
    if (!isValidEmail(values.email)) next.email = "Please enter a valid email address.";
    if (!normalizeIndianMobile(values.phone)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (values.message.trim().length < 5) next.message = "Please tell us a little about your requirement.";
    if (!consent) next.consent = "Please agree so we can contact you.";
    return next;
  };

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const found = validate();
    setErrors(found);
    const mobile = normalizeIndianMobile(values.phone);
    if (Object.keys(found).length > 0 || !mobile) return;

    const fullName = `${values.firstName.trim()} ${values.lastName.trim()}`;
    submittingRef.current = true;
    setStatus("submitting");
    setServerError("");

    const result = await submitLead({
      subject: `Contact enquiry – ${fullName}`,
      name: fullName,
      phone: mobile,
      email: values.email,
      botcheck,
      fields: {
        message: values.message.trim(),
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

  const box = "bg-white rounded-3xl shadow-xl border border-slate-200 p-10 lg:p-12";

  if (status === "success") {
    return <ContactSuccess className={`${box} text-center`} firstName={values.firstName.trim()} />;
  }


  const field = (name: Field) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });
  const error = (name: Field) =>
    errors[name] ? <p id={`contact-${name}-error`} className="mt-1 text-sm text-red-600">{errors[name]}</p> : null;
  const border = (name: Field) => (errors[name] ? "border-red-400" : "border-slate-200");
  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className={box}>
      {/* Honeypot: hidden from people, bots tend to fill it */}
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

      <h2 className="text-3xl font-bold text-slate-900">Get in Touch</h2>
      <p className="mt-3 text-slate-500 text-sm">Our team typically responds within 2–12 hours.</p>

      <div className="mt-10 space-y-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="contact-firstName" className="sr-only">First Name</label>
            <input id="contact-firstName" type="text" placeholder="First Name" autoComplete="given-name"
              value={values.firstName} onChange={set("firstName")}
              className={`${inputClass} ${border("firstName")}`} {...field("firstName")} />
            {error("firstName")}
          </div>
          <div>
            <label htmlFor="contact-lastName" className="sr-only">Last Name</label>
            <input id="contact-lastName" type="text" placeholder="Last Name" autoComplete="family-name"
              value={values.lastName} onChange={set("lastName")}
              className={`${inputClass} ${border("lastName")}`} {...field("lastName")} />
            {error("lastName")}
          </div>
        </div>

        <div>
          <label htmlFor="contact-email" className="sr-only">Email Address</label>
          <input id="contact-email" type="email" placeholder="Email Address" autoComplete="email"
            value={values.email} onChange={set("email")}
            className={`${inputClass} ${border("email")}`} {...field("email")} />
          {error("email")}
        </div>

        <div>
          <label htmlFor="contact-phone" className="sr-only">Mobile Number</label>
          <input id="contact-phone" type="tel" inputMode="numeric" maxLength={16} placeholder="10-digit Mobile Number"
            autoComplete="tel-national" value={values.phone} onChange={set("phone")}
            className={`${inputClass} ${border("phone")}`} {...field("phone")} />
          {error("phone")}
        </div>

        <div>
          <label htmlFor="contact-message" className="sr-only">Your requirement</label>
          <textarea id="contact-message" rows={5} placeholder="Tell us about your requirement..."
            value={values.message} onChange={set("message")}
            className={`${inputClass} ${border("message")}`} {...field("message")} />
          {error("message")}
        </div>

        <div>
          <label className="flex items-start gap-3 text-sm text-slate-500 cursor-pointer">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-brand-blue" {...field("consent")} />
            <span>
              I agree to be contacted by {SITE.name} about this enquiry. See our{" "}
              <Link to="/privacy" className="underline hover:text-brand-blue">Privacy Policy</Link>.
            </span>
          </label>
          {error("consent")}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-8 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-2xl hover:scale-[1.02] transition disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {submitting ? <Loader2 size={18} className="animate-spin" /> : null}
          {submitting ? "Sending..." : "Submit Request"}
          {!submitting && <ArrowRight size={18} />}
        </button>

        {status === "error" && (
          <p role="alert" className="text-center text-sm text-red-600 font-medium">
            {serverError} You can also call{" "}
            <a href={telLink} className="underline">{SITE.phoneDisplay}</a>.
          </p>
        )}

        <p className="text-xs text-slate-400 text-center">🔒 Your data is encrypted and 100% confidential.</p>
      </div>
    </form>
  );
};

const ContactSuccess = ({ className, firstName }: { className: string; firstName: string }) => {
  const ref = useRevealOnMount<HTMLDivElement>();
  return (
    <div ref={ref} role="status" className={className}>
      <CheckCircle2 size={56} className="mx-auto text-emerald-500" />
      <h2 className="mt-6 text-3xl font-bold text-slate-900">Message received</h2>
      <p className="mt-4 text-slate-500">
        Thank you, {firstName}. Our team will get back to you during office hours.
      </p>
    </div>
  );
};
