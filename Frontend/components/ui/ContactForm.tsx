"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import type { ContactData } from "@/types/content";

const OTHER_SERVICE = "other";

type Props = {
  services: string[];
  privacyNote: ContactData["privacy_note"];
};

export default function ContactForm({ services, privacyNote }: Props) {
  return (
    <form
      aria-label="Enquiry form"
      onSubmit={(event) => event.preventDefault()}
      className="relative space-y-8 rounded-2xl px-4 sm:pl-8"
    >
      {/* Honeypot: off-screen, out of the tab order, hidden from screen readers. */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
      >
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="enquiry-name" className="sr-only">
          Name
        </label>
        <input
          id="enquiry-name"
          name="name"
          type="text"
          placeholder="Your name"
          className="input-field"
        />
      </div>

      <div>
        <label htmlFor="enquiry-email" className="sr-only">
          Email
        </label>
        <input
          id="enquiry-email"
          name="email"
          type="email"
          placeholder="Your email address"
          className="input-field"
        />
      </div>

      <div>
        <label htmlFor="enquiry-company" className="sr-only">
          Company (optional)
        </label>
        <input
          id="enquiry-company"
          name="company"
          type="text"
          placeholder="Company (optional)"
          className="input-field"
        />
      </div>

      {services.length > 0 && (
        <fieldset>
          <legend className="text-sm font-semibold text-white">
            What do you need help with?
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[...services, OTHER_SERVICE].map((value) => (
              <label key={value} className="relative">
                <input
                  type="radio"
                  name="service"
                  value={value}
                  className="peer sr-only"
                />
                <span className="input-radio-button peer-checked:border-white peer-checked:bg-white peer-checked:text-primary peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-white peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-primary">
                  {value === OTHER_SERVICE ? "Something else" : value}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div>
        <label htmlFor="enquiry-message" className="sr-only">
          Message
        </label>
        <p id="enquiry-message-hint" className="mt-0.5 mb-2 text-sm text-white">
          A few lines on what you are trying to do is plenty.
        </p>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          aria-describedby="enquiry-message-hint"
          placeholder="Tell us a little about your project"
          className="input-field input-field-textarea scroll-mt-28 resize-y"
        />
      </div>

      {/* Turnstile widget goes here later. */}

      <button type="submit" className="btn btn-invert pl-5 pr-2">
        Send enquiry
        <span
          aria-hidden="true"
          className="ml-4 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary"
        >
          <ArrowUpRightIcon size={18} className="text-white" />
        </span>
      </button>

      <p className="text-sm leading-relaxed text-text-light text-right">
        {privacyNote.text}{" "}
        <Link
          href="/privacy"
          className={
            "font-medium underline underline-offset-2 hover:no-underline"
          }
        >
          {privacyNote.link_label}
        </Link>
      </p>
    </form>
  );
}
