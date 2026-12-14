"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

// Collects the details needed to prepare the residential lease agreement
// (C.A.R. Form RLMM) for a monthly stay. Submissions are emailed to the host
// through the same Formspree endpoint as the inquiry form, with a distinct
// subject line so they are easy to tell apart.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/maqloyrw";
const MIN_NIGHTS = 31;

interface FormData {
  name: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  additionalTenants: string;
  otherOccupants: string;
  arrival: string;
  departure: string;
  pets: string;
  petDetails: string;
  vehicles: string;
  notes: string;
  _gotcha: string;
}

interface FormErrors {
  [key: string]: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  street: "",
  city: "",
  region: "",
  postalCode: "",
  country: "",
  additionalTenants: "",
  otherOccupants: "",
  arrival: "",
  departure: "",
  pets: "",
  petDetails: "",
  vehicles: "",
  notes: "",
  _gotcha: "",
};

const inputClasses =
  "w-full bg-transparent border border-charcoal px-4 py-3 font-sans text-sm text-text placeholder:text-text-muted/60 rounded-none focus:outline-none focus:border-sage transition-colors duration-400";

const labelClasses =
  "font-sans text-xs uppercase tracking-[0.15em] text-charcoal mb-2 block";

const hintClasses = "font-sans text-xs text-text-muted mt-2 leading-relaxed";

const errorClasses = "font-sans text-xs text-error mt-1";

function nightsBetween(arrival: string, departure: string): number {
  const start = new Date(`${arrival}T00:00:00`);
  const end = new Date(`${departure}T00:00:00`);
  return Math.round((end.getTime() - start.getTime()) / 86_400_000);
}

function FieldGroup({
  number,
  title,
  description,
  children,
}: {
  number: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="border-t border-charcoal/15 pt-10">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-baseline gap-4 mb-2">
        <span className="font-serif text-2xl text-brass" aria-hidden="true">
          {number}
        </span>
        <h3 className="font-serif font-light uppercase tracking-[2px] text-xl md:text-2xl text-ink">
          {title}
        </h3>
      </div>
      <p className="font-sans text-sm text-text-muted leading-relaxed mb-8">
        {description}
      </p>
      <div className="flex flex-col gap-6">{children}</div>
    </fieldset>
  );
}

export default function LeaseDetailsForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const formLoadedAt = useRef(Date.now());

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!formData.name.trim()) next.name = "Please enter your full legal name";
    if (!formData.email.trim()) {
      next.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = "Please enter a valid email";
    }
    if (!formData.phone.trim()) next.phone = "Phone number is required";
    if (!formData.street.trim()) next.street = "Street address is required";
    if (!formData.city.trim()) next.city = "City is required";
    if (!formData.region.trim()) next.region = "State or region is required";
    if (!formData.postalCode.trim()) next.postalCode = "Postal code is required";
    if (!formData.country.trim()) next.country = "Country is required";
    if (!formData.arrival) next.arrival = "Please choose your arrival date";
    if (!formData.departure) {
      next.departure = "Please choose your departure date";
    } else if (formData.arrival) {
      const nights = nightsBetween(formData.arrival, formData.departure);
      if (nights < MIN_NIGHTS) {
        next.departure = `Residencies at Summit House are ${MIN_NIGHTS} nights or longer`;
      }
    }
    if (!formData.pets) next.pets = "Please let us know";
    if (formData.pets === "Yes" && !formData.petDetails.trim()) {
      next.petDetails = "Please tell us a little about your pet";
    }
    return next;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name] || errors.form) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        delete next.form;
        return next;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors({
        ...validationErrors,
        form: "A few details still need your attention above.",
      });
      return;
    }

    // Honeypot and timing checks — same approach as the inquiry form.
    if (formData._gotcha || Date.now() - formLoadedAt.current < 3000) {
      setSubmitted(true);
      return;
    }

    const nights = nightsBetween(formData.arrival, formData.departure);
    const payload = {
      _subject: `Lease details — ${formData.name.trim()}`,
      form: "Lease details (Summit House Napa)",
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      "Current home address": [
        formData.street.trim(),
        `${formData.city.trim()}, ${formData.region.trim()} ${formData.postalCode.trim()}`,
        formData.country.trim(),
      ].join("\n"),
      "Additional adults signing the lease":
        formData.additionalTenants.trim() || "None",
      "Others living at the residence": formData.otherOccupants.trim() || "None",
      "Arrival date": formData.arrival,
      "Departure date": formData.departure,
      Nights: String(nights),
      Pets: formData.pets,
      "Pet details": formData.petDetails.trim() || "—",
      Vehicles: formData.vehicles.trim() || "—",
      Notes: formData.notes.trim() || "—",
    };

    setSubmitting(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setSubmitted(true);
        trackEvent("lease_details_submitted", { nights });
      } else {
        setErrors({
          form: "Something went wrong. Please try again or email stay@summithousenapa.com.",
        });
      }
    } catch {
      setErrors({
        form: "Something went wrong. Please try again or email stay@summithousenapa.com.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="details" className="bg-parchment py-16 md:py-24">
      <div className="mx-auto max-w-2xl px-6 md:px-12">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-center py-16"
              role="status"
            >
              <h3 className="font-serif font-light uppercase tracking-[2px] text-xl md:text-2xl text-ink mb-4">
                Thank you.
              </h3>
              <p className="font-sans text-base text-text-muted leading-relaxed max-w-md mx-auto">
                Your details are with us. We will prepare your lease agreement
                and send it to you for review. The summit is waiting.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              noValidate
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-12"
            >
              <FieldGroup
                number="01"
                title="About You"
                description="Your name as it should appear on the lease agreement, and where we can reach you."
              >
                <div>
                  <label htmlFor="name" className={labelClasses}>
                    Full Legal Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                  {errors.name && <p className={errorClasses}>{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className={labelClasses}>
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                    {errors.email && <p className={errorClasses}>{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClasses}>
                      Phone *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                    {errors.phone && <p className={errorClasses}>{errors.phone}</p>}
                  </div>
                </div>
              </FieldGroup>

              <FieldGroup
                number="02"
                title="Current Home Address"
                description="Your permanent address, for the lease agreement and any formal notices."
              >
                <div>
                  <label htmlFor="street" className={labelClasses}>
                    Street Address *
                  </label>
                  <input
                    id="street"
                    name="street"
                    type="text"
                    autoComplete="street-address"
                    value={formData.street}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                  {errors.street && <p className={errorClasses}>{errors.street}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="city" className={labelClasses}>
                      City *
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      value={formData.city}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                    {errors.city && <p className={errorClasses}>{errors.city}</p>}
                  </div>
                  <div>
                    <label htmlFor="region" className={labelClasses}>
                      State / Region *
                    </label>
                    <input
                      id="region"
                      name="region"
                      type="text"
                      autoComplete="address-level1"
                      value={formData.region}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                    {errors.region && <p className={errorClasses}>{errors.region}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="postalCode" className={labelClasses}>
                      Postal Code *
                    </label>
                    <input
                      id="postalCode"
                      name="postalCode"
                      type="text"
                      autoComplete="postal-code"
                      value={formData.postalCode}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                    {errors.postalCode && (
                      <p className={errorClasses}>{errors.postalCode}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="country" className={labelClasses}>
                      Country *
                    </label>
                    <input
                      id="country"
                      name="country"
                      type="text"
                      autoComplete="country-name"
                      value={formData.country}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                    {errors.country && <p className={errorClasses}>{errors.country}</p>}
                  </div>
                </div>
              </FieldGroup>

              <FieldGroup
                number="03"
                title="Your Residency"
                description="The dates you plan to arrive and depart, and who will be living at Summit House with you."
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="arrival" className={labelClasses}>
                      Arrival Date *
                    </label>
                    <input
                      id="arrival"
                      name="arrival"
                      type="date"
                      value={formData.arrival}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                    {errors.arrival && <p className={errorClasses}>{errors.arrival}</p>}
                  </div>
                  <div>
                    <label htmlFor="departure" className={labelClasses}>
                      Departure Date *
                    </label>
                    <input
                      id="departure"
                      name="departure"
                      type="date"
                      min={formData.arrival || undefined}
                      value={formData.departure}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                    {errors.departure && (
                      <p className={errorClasses}>{errors.departure}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="additionalTenants" className={labelClasses}>
                    Other Adults Signing the Lease
                  </label>
                  <textarea
                    id="additionalTenants"
                    name="additionalTenants"
                    rows={3}
                    value={formData.additionalTenants}
                    onChange={handleChange}
                    className={`${inputClasses} resize-none`}
                  />
                  <p className={hintClasses}>
                    Full legal name and email for each. Leave blank if you are
                    the only one signing.
                  </p>
                </div>

                <div>
                  <label htmlFor="otherOccupants" className={labelClasses}>
                    Others Living at the Residence
                  </label>
                  <textarea
                    id="otherOccupants"
                    name="otherOccupants"
                    rows={3}
                    value={formData.otherOccupants}
                    onChange={handleChange}
                    className={`${inputClasses} resize-none`}
                  />
                  <p className={hintClasses}>
                    Names of anyone else staying for the full residency, such as
                    children or family members.
                  </p>
                </div>
              </FieldGroup>

              <FieldGroup
                number="04"
                title="Pets & Vehicles"
                description="So the lease agreement reflects everyone, and everything, arriving with you."
              >
                <div>
                  <span id="pets-label" className={labelClasses}>
                    Will a pet be joining you? *
                  </span>
                  <div
                    role="radiogroup"
                    aria-labelledby="pets-label"
                    className="flex gap-8"
                  >
                    {["Yes", "No"].map((option) => (
                      <label
                        key={option}
                        className="flex items-center gap-3 font-sans text-sm text-text cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="pets"
                          value={option}
                          checked={formData.pets === option}
                          onChange={handleChange}
                          className="h-4 w-4 accent-ink"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                  {errors.pets && <p className={errorClasses}>{errors.pets}</p>}
                </div>

                {formData.pets === "Yes" && (
                  <div>
                    <label htmlFor="petDetails" className={labelClasses}>
                      About Your Pet *
                    </label>
                    <textarea
                      id="petDetails"
                      name="petDetails"
                      rows={3}
                      value={formData.petDetails}
                      onChange={handleChange}
                      className={`${inputClasses} resize-none`}
                    />
                    <p className={hintClasses}>
                      Type, breed, age, and approximate weight.
                    </p>
                    {errors.petDetails && (
                      <p className={errorClasses}>{errors.petDetails}</p>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="vehicles" className={labelClasses}>
                    Vehicles
                  </label>
                  <input
                    id="vehicles"
                    name="vehicles"
                    type="text"
                    value={formData.vehicles}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                  <p className={hintClasses}>
                    How many vehicles you expect to bring, and whether any are
                    electric.
                  </p>
                </div>

                <div>
                  <label htmlFor="notes" className={labelClasses}>
                    Anything Else
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    value={formData.notes}
                    onChange={handleChange}
                    className={`${inputClasses} resize-none`}
                  />
                  <p className={hintClasses}>
                    Questions, requests, or anything we should know as we
                    prepare for your arrival.
                  </p>
                </div>
              </FieldGroup>

              {/* Honeypot — invisible to humans, bots auto-fill it */}
              <div
                style={{ position: "absolute", left: "-9999px", top: "-9999px" }}
                aria-hidden="true"
              >
                <label htmlFor="lease_gotcha">Do not fill this</label>
                <input
                  id="lease_gotcha"
                  name="_gotcha"
                  type="text"
                  value={formData._gotcha}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="border-t border-charcoal/15 pt-10 flex flex-col gap-6">
                <p className="font-sans text-xs text-text-muted leading-relaxed">
                  Your details are used only to prepare your lease agreement
                  and are never shared.
                </p>
                {errors.form && (
                  <p className="font-sans text-sm text-error" role="alert">
                    {errors.form}
                  </p>
                )}
                <div>
                  <Button variant="primary" type="submit" disabled={submitting}>
                    {submitting ? "Sending..." : "Send My Details"}
                  </Button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
