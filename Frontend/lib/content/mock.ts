import type { LandingPage, SiteSettings } from "@/types/content";

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.";

const placeholderImage = {
  url: "/hero-bg.webp",
  alt: "Placeholder image",
  width: 1600,
  height: 1000,
};

export const mockLanding: LandingPage = {
  type: "landing",
  path: "/",
  revision: 1,
  published_at: null,
  seo: {
    title: "Placeholder title",
    description: "Placeholder description",
    og_image: null,
    noindex: false,
  },
  sections: [
    {
      key: "hero",
      type: "hero",
      nav_label: null,
      data: {
        eyebrow: null,
        heading: "Leafclutch Technologies",
        body: LOREM,
        primary_cta: { label: "Discuss your project", href: "#contact" },
        secondary_cta: { label: "See our work", href: "#work" },
      },
    },
    {
      key: "proof",
      type: "proof_figures",
      nav_label: null,
      data: {
        items: [
          { value: "50", suffix: "+", label: "Projects completed" },
          { value: "100", suffix: "+", label: "Clients served" },
          { value: "10", suffix: "+", label: "Team members" },
        ],
      },
    },
    {
      key: "services",
      type: "service_groups",
      nav_label: "Services",
      data: {
        heading: "What we do",
        intro: "One short sentence about what we do.",
        nav_label: "Services",
        groups: [
          {
            title: "Software",
            items: [
              {
                title: "Custom software",
                summary: "Placeholder outcome-led summary.",
              },
              {
                title: "Workflow automation",
                summary: "Placeholder outcome-led summary.",
              },
            ],
          },
          {
            title: "Websites",
            items: [
              {
                title: "Business websites",
                summary: "Placeholder outcome-led summary.",
              },
              {
                title: "Web applications",
                summary: "Placeholder outcome-led summary.",
              },
            ],
          },
          {
            title: "Marketing and design",
            items: [
              {
                title: "Digital marketing",
                summary: "Placeholder outcome-led summary.",
              },
              {
                title: "Graphic design",
                summary: "Placeholder outcome-led summary.",
              },
            ],
          },
        ],
      },
    },
    {
      key: "not-sure",
      type: "not_sure",
      nav_label: null,
      data: {
        heading: "Not sure what you need?",
        body: "Tell us what you're trying to fix and we'll point you the right way.",
        cta: { label: "Tell us about it", href: "#contact" },
      },
    },
    {
      key: "work",
      type: "featured_work",
      nav_label: "Work",
      data: {
        heading: "Featured Work",
        intro: null,
        nav_label: "Work",
        items: [
          {
            id: "project-one",
            title: "Project one",
            client: null,
            client_need: "Placeholder need",
            built: "Placeholder work",
            technologies: ["Next.js", "Python"],
            result: null,
            images: [placeholderImage],
          },
          {
            id: "project-two",
            title: "Project two",
            client: null,
            client_need: "Placeholder need",
            built: "Placeholder work",
            technologies: [],
            result: null,
            images: [placeholderImage],
          },
          {
            id: "project-three",
            title: "Project three",
            client: null,
            client_need: "Placeholder need",
            built: "Placeholder work",
            result: null,
            images: [],
          },
        ],
      },
    },
    {
      key: "process",
      type: "how_we_work",
      nav_label: "How we work",
      data: {
        heading: "How we work",
        intro: "From first call to handover.",
        nav_label: "How we work",
        stages: [
          { title: "Discovery", body: LOREM },
          { title: "Planning", body: LOREM },
          { title: "Development", body: LOREM },
          { title: "Handover", body: LOREM },
        ],
        assurances: [
          { title: "You own the code", body: LOREM },
          { title: "Security", body: LOREM },
          { title: "UK-hours contact", body: LOREM },
        ],
      },
    },
    {
      key: "about",
      type: "about",
      nav_label: "About",
      data: {
        heading: "Built in Nepal, for UK businesses",
        body: [
          "We're a development team in Nepal. We work UK hours and keep you updated in plain English, from first call to handover.",
          "Placeholder paragraph two.",
        ],
        nav_label: "About",
        image: null,
      },
    },
    {
      key: "testimonials",
      type: "testimonials",
      nav_label: null,
      data: {
        heading: "What clients say",
        items: [
          {
            id: "t1",
            quote: "This is a placeholder testimonial.",
            name: "John Doe",
            role: "CEO",
            company: "Acme Inc.",
          },
          {
            id: "t2",
            quote: "Another placeholder testimonial, with the name withheld.",
            name: null,
            role: null,
            company: null,
          },
        ],
      },
    },
    {
      key: "faqs",
      type: "faqs",
      nav_label: null,
      data: {
        heading: "Frequently asked questions",
        items: [
          {
            question: "Placeholder question one?",
            answer: "Placeholder answer.",
          },
          {
            question: "Placeholder question two?",
            answer: "Placeholder answer.",
          },
          {
            question: "Placeholder question three?",
            answer: "Placeholder answer.",
          },
          {
            question: "Placeholder question four?",
            answer: "Placeholder answer.",
          },
          {
            question: "Placeholder question five?",
            answer: "Placeholder answer.",
          },
        ],
      },
    },
    {
      key: "contact",
      type: "contact",
      nav_label: "Contact",
      data: {
        heading: "Tell us about your project",
        body: "One short line about getting in touch.",
        nav_label: "Contact",
        next_steps: [
          {
            title: "We reply within 1 UK working day",
            body: "A real person reads every enquiry.",
          },
          {
            title: "A short first call",
            body: "We talk through what you need.",
          },
        ],
        privacy_note: {
          text: "We only use your details to reply to your enquiry.",
          link_label: "Privacy notice",
        },
        form: {
          services: [
            "Custom software",
            "Workflow automation",
            "Business websites",
            "Web applications",
            "Digital marketing",
            "Graphic design",
          ],
        },
      },
    },
  ],
};

export const mockSettings = {
  revision: 1,
  data: {
    contact: {
      email: "hello@example.com",
      phone: "+442079460958",
      hours: { summary: "Mon to Fri, 9am to 5pm", timezone: "Europe/London" },
    },
  },
} as SiteSettings;


export const mockPrivacy = {
  key: "privacy",
  slug: "privacy",
  title: "Privacy notice",
  version_number: 1,
  effective_on: "2026-12-01",
  body: `
This notice explains what personal information LeafClutch Technologies collects when you use this website or send us an enquiry, what we do with it, and what your rights are. We've tried to keep it plain. If something isn't clear, email us and we'll explain.

## Who we are

This website is run by **[Legal company name]**, trading as LeafClutch. We're a software development company based in [City], Nepal, and we work with clients in the United Kingdom.

- **Registered address:** [Geographic address]
- **Registration number:** [Registration number, registry]
- **Email for privacy questions:** [privacy@example.co.uk]

For the purposes of UK data protection law, we are the data controller for the information described below.

## What we collect

### When you send an enquiry

If you use the contact form, we collect:

- your name and email address
- your company name, if you choose to give it
- the service you're asking about, if you pick one
- the message you write
- the page you sent the form from

We don't ask for anything else, and we don't add you to a marketing list. Please don't put sensitive details in your message, such as health information or passwords.

### When you just visit the site

We use Plausible Analytics to count visits. It doesn't use cookies and doesn't build a profile of you. We see things like which pages were viewed, roughly which country the visit came from, and what type of device was used. We can't tell who you are from it.

Our hosting provider and Cloudflare also process technical data such as your IP address when you load the site. This is needed to deliver the pages and to keep the site secure.

### Spam protection

The enquiry form uses Cloudflare Turnstile to check that a person is sending it. Turnstile may look at details about your browser and connection to do this. Cloudflare explains how in its own privacy policy.

## Why we use your information

| What we do | Why | Our legal basis |
|---|---|---|
| Read and reply to your enquiry | You asked us to get in touch | Our legitimate interests in answering business enquiries |
| Keep a record of enquiries | So we can follow up and show what we've discussed | Legitimate interests |
| Protect the form from spam and abuse | Keeps the site working and our inbox usable | Legitimate interests |
| Count visits with Plausible | Helps us see which pages are useful | Legitimate interests |
| Meet legal obligations | For example, responding to a lawful request | Legal obligation |

Where we rely on legitimate interests, we've considered whether they're outweighed by your rights, and we don't think they are for what's described here.

## Who we share it with

We don't sell your information. We use a small number of providers to run the site, and they only handle data on our instructions:

- **Hosting and database:** [Hosting provider], [Database provider]
- **Email delivery:** Resend, which sends our confirmation to you and the alert to our team
- **Security and spam protection:** Cloudflare
- **Analytics:** Plausible Analytics

We may also share information if the law requires it, or to protect our rights.

## Sending information outside the UK

Our team is in Nepal, so your enquiry will be read there. Nepal doesn't have a UK adequacy decision, so we use [safeguard, for example the UK International Data Transfer Agreement] and limit access to the people who need it to reply. Some of our providers also process data in other countries, and we check that they have suitable protections in place.

## How long we keep it

- **Enquiries:** [12 months] after our last contact with you, then we delete them. If your enquiry becomes a project, we'll keep what we need under our client agreement and tell you how long.
- **Analytics:** Plausible keeps only aggregated figures, not personal records.
- **Server logs:** [30 days].

## Your rights

Under UK data protection law you can ask us to:

1. tell you what information we hold about you and give you a copy
2. correct anything that's wrong
3. delete your information
4. limit how we use it
5. stop using it where we rely on legitimate interests
6. move it to another service in a usable format, in some cases

To use any of these, email [privacy@example.co.uk]. We'll reply within one month. We may need to check who you are first.

## Complaints

Please talk to us first, because we'd like the chance to put things right. You can also complain to the UK regulator, the Information Commissioner's Office (ICO), at [ico.org.uk](https://ico.org.uk) or on 0303 123 1113.

## Cookies

We don't set non-essential cookies without your consent. For details, see our [cookie information](/cookies).

## Changes to this notice

If we change this notice in a way that matters, we'll update the date at the top of the page. Older versions are available if you ask.
`,
}
