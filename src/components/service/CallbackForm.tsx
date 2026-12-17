import { useRef, useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Loader2 } from "lucide-react";
import { isValidEmail, normalizeIndianMobile, submitLead } from "../../lib/leads";
import { SITE, telLink } from "../../config/site";
import { useRevealOnMount } from "../../lib/scroll";

interface CallbackFormProps {
  serviceName: string;
}

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"name" | "phone" | "email" | "consent", string>>;

const inputClass =
  "w-full bg-slate-50 border rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue transition-all";

export const CallbackForm = ({ serviceName }: CallbackFormProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [botcheck, setBotcheck] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  // A ref blocks double submits even before React re-renders the disabled button
  const submittingRef = useRef(false);

  const validate = (): { errors: Errors; mobile: string | null } => {
    const next: Errors = {};
    const mobile = normalizeIndianMobile(phone);
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!mobile) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (email.trim() && !isValidEmail(email)) next.email = "Enter a valid email or leave it empty.";
    if (!consent) next.consent = "Please agree so we can contact you.";
    return { errors: next, mobile };
  };

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const { errors: found, mobile } = validate();
    setErrors(found);
    if (Object.keys(found).length > 0 || !mobile) return;

    submittingRef.current = true;
    setStatus("submitting");
    setServerError("");

    const result = await submitLead({
      subject: `Callback request – ${serviceName}`,
      name,
      phone: mobile,
      email,
      botcheck,
      fields: {
        service: serviceName,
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

  if (status === "success") {
    return <CallbackSuccess firstName={name.trim().split(" ")[0]} serviceName={serviceName} />;
  }

  const submitting = status === "submitting";

  return (
    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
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

      <div>
        <label htmlFor="cb-name" className="sr-only">Full Name</label>
        <input
          id="cb-name"
          name="name"
          autoComplete="name"
          className={`${inputClass} ${errors.name ? "border-red-400" : "border-slate-200"}`}
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "cb-name-error" : undefined}
        />
        {errors.name && <p id="cb-name-error" className="mt-1 ml-2 text-sm text-red-600">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="cb-phone" className="sr-only">Mobile Number</label>
        <input
          id="cb-phone"
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={16}
          className={`${inputClass} ${errors.phone ? "border-red-400" : "border-slate-200"}`}
          placeholder="10-digit Mobile Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "cb-phone-error" : undefined}
        />
        {errors.phone && <p id="cb-phone-error" className="mt-1 ml-2 text-sm text-red-600">{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="cb-email" className="sr-only">Email (optional)</label>
        <input
          id="cb-email"
          name="email"
          type="email"
          autoComplete="email"
          className={`${inputClass} ${errors.email ? "border-red-400" : "border-slate-200"}`}
          placeholder="Email (optional)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "cb-email-error" : undefined}
        />
        {errors.email && <p id="cb-email-error" className="mt-1 ml-2 text-sm text-red-600">{errors.email}</p>}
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
        {errors.consent && <p className="mt-1 ml-7 text-sm text-red-600">{errors.consent}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-brand-blue text-white rounded-2xl py-5 font-black text-lg shadow-lg shadow-brand-blue/20 hover:bg-slate-900 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {submitting && <Loader2 size={20} className="animate-spin" />}
        {submitting ? "Sending..." : "Request a Callback"}
      </button>

      {status === "error" && (
        <p role="alert" className="text-center text-sm text-red-600 font-medium">
          {serverError} You can also call{" "}
          <a href={telLink} className="underline">{SITE.phoneDisplay}</a>.
        </p>
      )}

      <p className="text-center text-[11px] text-slate-400 font-medium uppercase tracking-widest mt-6">
        🔒 Data Encrypted & Secure
      </p>
    </form>
  );
};

const CallbackSuccess = ({ firstName, serviceName }: { firstName: string; serviceName: string }) => {
  const ref = useRevealOnMount<HTMLDivElement>();
  return (
    <div ref={ref} role="status" className="text-center py-6">
      <CheckCircle2 size={56} className="mx-auto text-emerald-500" />
      <h4 className="mt-6 text-2xl font-black text-slate-900">Request received</h4>
      <p className="mt-3 text-slate-500 font-medium">
        Thank you, {firstName}. Our team will call you about{" "}
        <strong className="text-slate-700">{serviceName}</strong> during office hours.
      </p>
    </div>
  );
};
