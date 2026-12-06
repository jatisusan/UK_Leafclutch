import type { Landing, LegalPage, SiteSettings } from "@/lib/api/types";

const PLACEHOLDER_IMAGE = {
  id: "00000000-0000-4000-8000-000000000101",
  url: "/hero-bg.webp",
  alt: "Placeholder project image",
  width: 1600,
  height: 1000,
};

const SOFTWARE_CATEGORY_ID = "00000000-0000-4000-8000-000000000001";

export const mockLanding: Landing = {
  seo: {
    meta_title: "Placeholder page title",
    meta_description: "Placeholder page description.",
    default_social_image_media_id: null,
  },
  sections: [
    {
      key: "hero",
      position: 1,
      payload: {
        section_key: "hero",
        headline: "Placeholder headline",
        introduction: "Placeholder introduction.",
        primary_action: {
          label: "Placeholder primary action",
          href: "#contact",
        },
        secondary_action: {
          label: "Placeholder secondary action",
          href: "#work",
        },
        media_id: null,
      },
    },
    {
      key: "proof_figures",
      position: 2,
      payload: { section_key: "proof_figures", heading: null },
    },
    {
      key: "services",
      position: 3,
      payload: {
        section_key: "services",
        heading: null,
        introduction: "Placeholder services introduction.",
      },
    },
    {
      key: "not_sure",
      position: 4,
      payload: {
        section_key: "not_sure",
        heading: "Placeholder prompt heading",
        body: "Placeholder prompt text.",
        action: { label: "Placeholder action", href: "#contact" },
      },
    },
    {
      key: "featured_work",
      position: 5,
      payload: {
        section_key: "featured_work",
        heading: null,
        introduction: null,
      },
    },
    {
      key: "how_we_work",
      position: 6,
      payload: {
        section_key: "how_we_work",
        heading: null,
        introduction: "Placeholder process introduction.",
        stages: [
          {
            title: "Placeholder stage one",
            body: "Placeholder stage description.",
          },
        ],
        code_ownership_note: null,
        security_note: null,
        uk_hours_note: null,
      },
    },
    {
      key: "about",
      position: 7,
      payload: {
        section_key: "about",
        heading: null,
        body: "Placeholder about text.",
        media_id: null,
      },
    },
    {
      key: "testimonials",
      position: 8,
      payload: {
        section_key: "testimonials",
        heading: null,
        introduction: null,
      },
    },
    {
      key: "faqs",
      position: 9,
      payload: {
        section_key: "faqs",
        heading: null,
        introduction: "Placeholder FAQs introduction.",
      },
    },
    {
      key: "contact",
      position: 10,
      payload: {
        section_key: "contact",
        heading: null,
        introduction: "Placeholder contact introduction.",
        response_time_text: null,
        what_happens_next: null,
        calendar_link: null,
      },
    },
  ],
  services: [
    {
      category: {
        id: SOFTWARE_CATEGORY_ID,
        slug: "placeholder-category",
        name: "Placeholder category",
        description: "Placeholder category description.",
      },
      items: [
        {
          id: "00000000-0000-4000-8000-000000000011",
          slug: "placeholder-service",
          title: "Placeholder service 1",
          short_description: "Placeholder service summary.",
        },
        {
          id: "00000000-0000-4000-8000-000000000012",
          slug: "placeholder-service",
          title: "Placeholder service 2",
          short_description: "Placeholder service summary.",
        },
      ],
    },
    {
      category: {
        id: SOFTWARE_CATEGORY_ID,
        slug: "placeholder-category",
        name: "Placeholder category",
        description: "Placeholder category description.",
      },
      items: [
        {
          id: "00000000-0000-4000-8000-000000000013",
          slug: "placeholder-service",
          title: "Placeholder service 1",
          short_description: "Placeholder service summary.",
        },
        {
          id: "00000000-0000-4000-8000-000000000014",
          slug: "placeholder-service",
          title: "Placeholder service 2",
          short_description: "Placeholder service summary.",
        },
      ],
    },
    {
      category: {
        id: SOFTWARE_CATEGORY_ID,
        slug: "placeholder-category",
        name: "Placeholder category",
        description: "Placeholder category description.",
      },
      items: [
        {
          id: "00000000-0000-4000-8000-000000000015",
          slug: "placeholder-service",
          title: "Placeholder service 1",
          short_description: "Placeholder service summary.",
        },
        {
          id: "00000000-0000-4000-8000-000000000016",
          slug: "placeholder-service",
          title: "Placeholder service 2",
          short_description: "Placeholder service summary.",
        },
      ],
    },
    {
      category: {
        id: SOFTWARE_CATEGORY_ID,
        slug: "placeholder-category",
        name: "Placeholder category",
        description: "Placeholder category description.",
      },
      items: [
        {
          id: "00000000-0000-4000-8000-000000000017",
          slug: "placeholder-service",
          title: "Placeholder service 1",
          short_description: "Placeholder service summary.",
        },
        {
          id: "00000000-0000-4000-8000-000000000018",
          slug: "placeholder-service",
          title: "Placeholder service 2",
          short_description: "Placeholder service summary.",
        },
      ],
    },
  ],
  featured_projects: [
    {
      id: "00000000-0000-4000-8000-000000000021",
      slug: "placeholder-project",
      title: "Placeholder project",
      client_need: "Placeholder client need.",
      work_done: "Placeholder work completed.",
      result: null,
      technologies: ["Placeholder technology"],
      category: null,
      media: [{ role: "screenshot", media: PLACEHOLDER_IMAGE }],
    },
  ],
  proof_figures: [
    {
      id: "00000000-0000-4000-8000-000000000041",
      value: "10+",
      label: "Products",
      context: "Placeholder context.",
    },
  ],
  testimonials: [
    {
      id: "00000000-0000-4000-8000-000000000051",
      quote: "Placeholder testimonial quote.",
      attribution_name: "Placeholder attribution",
      attribution_role: null,
      attribution_organisation: null,
    },
  ],
  client_logos: [],
  faqs: [
    {
      id: "00000000-0000-4000-8000-000000000031",
      question: "Placeholder question?",
      answer: "Placeholder answer.",
    },
  ],
};

export const mockSettings: SiteSettings = {
  legal_name: "Placeholder legal name",
  country_of_incorporation: "Placeholder country",
  geographic_address: "Placeholder address",
  contact_email: "hello@example.com",
  phone: null,
  working_hours: [],
  footer_links: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  legal_pages: [
    {
      key: "privacy",
      slug: "privacy",
      title: "Privacy Notice",
      path: "/privacy",
    },
    {
      key: "cookies",
      slug: "cookies",
      title: "Cookie Policy",
      path: "/cookies",
    },
    {
      key: "terms",
      slug: "terms",
      title: "Terms and Conditions",
      path: "/terms",
    },
    {
      key: "accessibility",
      slug: "accessibility",
      title: "Accessibility",
      path: "/accessibility",
    },
  ],
  privacy_notice: null,
  seo_defaults: {
    meta_title: "Placeholder site title",
    meta_description: "Placeholder site description.",
    default_social_image_media_id: null,
  },
};

export const mockLegalPages: LegalPage[] = [
  {
    key: "privacy",
    slug: "privacy",
    title: "Privacy Notice",
    body: `
This notice explains what personal information LeafClutch Technologies collects when you use this website or send us an enquiry, what we do with it, and what your rights are. We've tried to keep it plain. If something isn't clear, email us and we'll explain.

## Who we are

This website is run by Leafclutch Technologies.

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
`,
    version_number: 1,
    effective_on: "2026-01-01",
  },
  {
    key: "cookies",
    slug: "cookies",
    title: "Cookie Policy",
    body: "Placeholder legal page content.",
    version_number: 1,
    effective_on: "2026-01-01",
  },
  {
    key: "terms",
    slug: "terms",
    title: "Terms and Conditions",
    body: "Placeholder legal page content.",
    version_number: 1,
    effective_on: "2026-01-01",
  },
  {
    key: "accessibility",
    slug: "accessibility",
    title: "Accessibility",
    body: "Placeholder legal page content.",
    version_number: 1,
    effective_on: "2026-01-01",
  },
];
