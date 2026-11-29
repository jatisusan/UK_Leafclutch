import { parsePhoneNumberFromString } from "libphonenumber-js";
import type { ContactData, SiteSettings } from "@/types/content";
import ContactForm from "../ui/ContactForm";

type Props = {
  data: ContactData;
  contact: SiteSettings["data"]["contact"];
};

const Contact = ({ data, contact }: Props) => {
  const { heading, body, next_steps, form, privacy_note } = data;

  // The API sends E.164 (+442079460958). Show it the UK way.
  const parsed = contact.phone
    ? parsePhoneNumberFromString(contact.phone)
    : undefined;
  const phoneDisplay = parsed?.formatNational() ?? contact.phone;
  const hours = contact.hours?.summary;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-padding scroll-mt-20 bg-primary text-white"
    >
      <div className="section-inner grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16">
        <div className="lg:col-start-1 lg:row-start-1">
          <h2
            id="contact-heading"
            className="font-jakarta text-3xl font-bold leading-tight sm:text-4xl"
          >
            {heading}
          </h2>
          {body && (
            <p className="mt-4 max-w-prose text-base leading-relaxed text-text-light sm:text-lg">
              {body}
            </p>
          )}
        </div>

        {/* Form goes here */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactForm services={form.services} privacyNote={privacy_note} />
        </div>

        <aside
          aria-label="What happens next and other ways to reach us"
          className="space-y-10 lg:col-start-1 lg:row-start-2"
        >
          <div>
            <h3 className="font-jakarta text-lg font-bold">
              What happens next
            </h3>
            <ol className="mt-4 space-y-4">
              {next_steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-text-light text-sm font-semibold text-primary"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-text-light sm:text-base">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="font-jakarta text-lg font-bold">
              Prefer to write or call?
            </h3>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="text-sm text-text-light">Email</dt>
                <dd>{contact.email}</dd>
              </div>

              {contact.phone && (
                <div>
                  <dt className="text-sm text-text-light">Phone</dt>
                  <dd>
                    <p>{phoneDisplay}</p>
                    {contact.phone_hours && (
                      <p className="text-sm text-text-light">
                        {contact.phone_hours}
                      </p>
                    )}
                  </dd>
                </div>
              )}

              {hours && (
                <div>
                  <dt className="text-sm text-text-light">Hours (UK time)</dt>
                  <dd>{hours}</dd>
                </div>
              )}
            </dl>
          </div>
        </aside>
      </div>
      <div className="border-t border-white/20 mt-8" />
    </section>
  );
};

export default Contact;
