export const metadata = { title: "Contact — The Tech & Creative Hybrid" };

// Contact form to be built — will POST to /api/contact.
export default function ContactPage() {
  return (
    <>
      <h1 className="text-4xl font-semibold tracking-tight">
        Tell us what you&apos;re building.
      </h1>
      <p className="mt-6 max-w-2xl text-muted">
        Contact form coming soon. Reach us at{" "}
        <a href="mailto:hello@tchybrid.com" className="text-accent">
          hello@tchybrid.com
        </a>
        .
      </p>
    </>
  );
}
