
import { useState } from "react";
import { Button } from "@passdrive/shared-ui";

export default function Contact() {
  const [postcode, setPostcode] = useState("");
  const [message, setMessage] = useState("");

  const handlePostcodeCheck = (e) => {
    e.preventDefault();

    const postcodePattern =
      /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

    if (!postcodePattern.test(postcode.trim())) {
      setMessage("Please enter a valid UK postcode.");
      return;
    }

    setMessage(
      "Your postcode format is valid. Please contact our team to confirm lesson availability."
    );
  };

  return (
    <main>
      {/* Page Hero */}
      <section className="bg-racing px-5 py-20 text-center text-white md:py-24">
        <span className="text-sm font-bold uppercase tracking-widest text-sky-300">
          We Are Here To Help
        </span>

        <h1 className="mt-4 text-4xl font-bold md:text-5xl">
          Contact Us
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-200">
          Have questions about driving lessons or packages?
          Get in touch with the PassDrive team.
        </p>
      </section>

      {/* Contact Information */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-gold">
              Get In Touch
            </span>

            <h2 className="mt-3 text-3xl font-bold text-racing md:text-4xl">
              We'd Love To Hear From You
            </h2>

            <p className="mt-4 text-gray-600">
              Contact us using the details below.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {/* Phone */}
            <div className="rounded-2xl border border-gray-100 p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-racing-light text-3xl">
                📞
              </div>

              <h3 className="mt-5 text-xl font-bold text-racing">
                Call Us
              </h3>

              <p className="mt-3 text-gray-600">
                Speak with our team for assistance.
              </p>

              <a
                href="tel:02033717755"
                className="mt-5 inline-block font-bold text-gold hover:text-gold-dark"
              >
                020 3371 7755
              </a>
            </div>

            {/* Email */}
            <div className="rounded-2xl border border-gray-100 p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-racing-light text-3xl">
                ✉️
              </div>

              <h3 className="mt-5 text-xl font-bold text-racing">
                Email Us
              </h3>

              <p className="mt-3 text-gray-600">
                Send us your questions and enquiries.
              </p>

              <a
                href="mailto:info@passdrive.co.uk"
                className="mt-5 inline-block break-all font-bold text-gold hover:text-gold-dark"
              >
                info@passdrive.co.uk
              </a>
            </div>

            {/* Location */}
            <div className="rounded-2xl border border-gray-100 p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-racing-light text-3xl">
                📍
              </div>

              <h3 className="mt-5 text-xl font-bold text-racing">
                Service Area
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Driving lesson availability can be confirmed
                by contacting our team.
              </p>

              <span className="mt-5 inline-block font-bold text-gold">
                Across the UK
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Postcode Checker */}
      <section className="bg-racing-light px-5 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-md md:p-12">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-gold">
              Check Your Area
            </span>

            <h2 className="mt-3 text-3xl font-bold text-racing">
              Find Driving Lessons Near You
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">
              Enter your UK postcode to check its format.
              Contact our team to confirm actual lesson availability.
            </p>
          </div>

          <form
            onSubmit={handlePostcodeCheck}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={postcode}
              onChange={(e) => {
                setPostcode(e.target.value);
                setMessage("");
              }}
              placeholder="Enter UK postcode (e.g. SW1A 1AA)"
              aria-label="UK postcode"
              className="min-w-0 flex-1 rounded-lg border border-gray-300 px-5 py-4 text-gray-800 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
            />

            <Button type="submit">
              Check Postcode
            </Button>
          </form>

          {message && (
            <p
              role="status"
              className="mt-5 text-center text-sm font-medium text-racing"
            >
              {message}
            </p>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-racing px-5 py-16 text-center text-white">
        <h2 className="text-3xl font-bold md:text-4xl">
          Ready to Start Learning?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-200">
          Take the first step towards becoming a confident driver.
          Contact PassDrive today.
        </p>

        <a href="tel:02033717755" className="mt-7 inline-block">
          <Button variant="gold">
            Call Us: 020 3371 7755
          </Button>
        </a>
      </section>
    </main>
  );
}
