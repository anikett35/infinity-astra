"use client";

/* InvestFlow "Get in touch" banner with the ways to reach us, then the contact form. The app download follows in Download. */
import { useState } from "react";
import { SITE, contact } from "@/lib/content";
import { Reveal } from "./motion";
import { type IconName } from "./Icon";

const field =
  "mt-2 block h-[4.125rem] w-full rounded-[2rem] border border-[#cbd4ee] bg-white px-6 text-[1rem] font-medium text-ink outline-none transition-colors placeholder:font-normal placeholder:text-slate focus:border-blue";
const label = "block text-[0.875rem] font-semibold";

const cards: { icon: IconName; title: string; value: string; href?: string; note?: string }[] = [
  { icon: "phone", title: "Call Us", value: contact.phone, href: contact.phoneHref, note: contact.hours },
  { icon: "mail", title: "Email Us", value: contact.email, href: `mailto:${contact.email}`, note: contact.reply },
  { icon: "pin", title: "Visit Us", value: contact.address },
];

/* The two ways to write or call, shown large in the Get In Touch banner. */
const touch = cards.filter((c) => c.href);

/* Enquiries go to the same service as the current website when its address is set. */
const API = process.env.NEXT_PUBLIC_API_URL;

function Form() {
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const fail = (text: string) => setStatus({ ok: false, text });

    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(data.email)) return fail("Please enter a valid email address.");
    if (!/^[6-9]\d{9}$/.test(data.phone)) return fail("Enter a valid 10-digit number.");
    if (data.message.trim().length < 5) return fail("Message should be at least 5 characters.");
    setStatus(null);

    if (!API) {
      const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\n\n${data.message}`;
      window.location.href = `mailto:${contact.email}?body=${encodeURIComponent(body)}`;
      return;
    }

    setBusy(true);
    try {
      const response = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) return fail(result?.message || "Something went wrong!");
      setStatus({ ok: true, text: `✅ ${result.message} (Enquiry ID: ${result.enquiry_id})` });
      form.reset();
    } catch {
      fail("Something went wrong!");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-x-6 gap-y-6 text-ink sm:grid-cols-2">
      <label className={label}>
        Your Name
        <input name="name" required autoComplete="name" placeholder="Enter your name" className={field} />
      </label>
      <label className={label}>
        Your Phone Number
        <input name="phone" type="tel" required inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10-digit mobile number" className={field} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Email Address
        <input name="email" type="email" required autoComplete="email" placeholder="example@youremail.com" className={field} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Your Message
        <textarea name="message" required placeholder="Write your message here..." className={`${field} !h-[10.25rem] resize-none py-4`} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" disabled={busy} className="btn btn-blue disabled:opacity-60">
          Send Message
        </button>
        <p role="status" className={`mt-3 min-h-5 text-[0.875rem] ${status?.ok ? "text-[#157347]" : "text-[#c0363b]"}`}>
          {status?.text}
        </p>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="px-3 pb-16 pt-6 md:px-7 md:pb-24">
      {/* InvestFlow "Get in touch" banner */}
      <Reveal y={16}>
        <div className="mx-auto max-w-[72.5rem] overflow-hidden rounded-[2rem] bg-[#00102f] bg-[url('/theme-test/touch-bg.jpg')] bg-cover bg-center px-6 py-16 text-white md:px-14 md:py-[6.25rem]">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end md:gap-12">
            <h2 className="text-[clamp(2.2rem,4.6vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.02em]">Get In Touch</h2>
            <p className="max-w-[24rem] text-[1rem] leading-6 text-[#b3bad3]">We are here to help, contact us for a free consultation.</p>
          </div>
          <div className="mt-12 flex flex-col gap-8 md:mt-[4.375rem] lg:flex-row lg:items-end lg:gap-12">
            {touch.map((card) => (
              <div key={card.title}>
                <p className="text-[1rem] tracking-[-0.02em] text-[#b3bad3]">{card.title}</p>
                <a href={card.href} className="group relative mt-2 inline-block">
                  <span
                    aria-hidden
                    className="absolute -inset-x-4 -inset-y-1.5 scale-0 rounded-full bg-white opacity-0 transition-[transform,opacity] duration-300 ease-out group-hover:scale-100 group-hover:opacity-100"
                  />
                  <span className="relative break-all text-[clamp(1.5rem,3vw,2.125rem)] font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-ink">
                    {card.value}
                  </span>
                </a>
              </div>
            ))}
            <a href="#message" className="btn btn-blue self-start lg:ml-auto lg:self-end">
              Send Us A Message
            </a>
          </div>
        </div>
      </Reveal>

      {/* InvestFlow contact page: dark card with a white card inside on the left, the form on the right */}
      <div id="message" className="wrap mt-16 grid scroll-mt-24 items-center gap-10 md:mt-20 lg:grid-cols-2 lg:gap-12">
        <Reveal y={16} className="h-full">
          <div className="flex h-full min-h-[34rem] flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-[#00102f] bg-[url('/theme-test/contact-card-bg.jpg')] bg-cover bg-top px-5 pb-5 pt-14 text-white md:px-[1.875rem] md:pb-[1.875rem] md:pt-16">
            <div className="px-2 md:px-[1.875rem]">
              <h2 className="text-[clamp(2.2rem,4.6vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.02em]">Send Us A Message</h2>
              <p className="mt-4 max-w-[26rem] text-[1rem] leading-6 text-[#cbd2ea]">We are here to help, contact us for a free consultation.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 text-ink shadow-[0_14px_30px_-18px_rgba(5,17,45,0.35)] md:p-[1.875rem]">
              <h3 className="text-[1.375rem] font-semibold tracking-[-0.02em]">Become Our Partner</h3>
              <p className="mt-2 max-w-[22rem] text-[1rem] leading-6 text-slate">
                Join our growing network and unlock success with powerful tools, expert support, and a nationwide platform.
              </p>
              <a
                href={SITE}
                className="btn mt-6 border border-ink transition-colors duration-300 hover:bg-ink hover:text-white"
              >
                Partner With Us Today
              </a>
            </div>
          </div>
        </Reveal>
        <Form />
      </div>
    </section>
  );
}
