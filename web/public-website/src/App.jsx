
import { useState } from "react";
import { Header, Footer, Button } from "@passdrive/shared-ui";

function App() {
  const [postcode, setPostcode] = useState("");
  const [postcodeMessage, setPostcodeMessage] = useState("");

  const checkPostcode = (e) => {
    e.preventDefault();

    const ukPostcodePattern =
      /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

    if (!ukPostcodePattern.test(postcode.trim())) {
      setPostcodeMessage("Please enter a valid UK postcode.");
      return;
    }

    setPostcodeMessage(
      "Your postcode format looks valid! Contact us to confirm lesson availability in your area."
    );
  };

  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="mx-auto max-w-7xl px-5 py-20 text-center lg:py-28"
        >
          <span className="inline-block rounded-full bg-racing-light px-4 py-2 text-sm font-semibold text-racing">
            Your Journey Starts Here
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-racing md:text-6xl">
            Learn to Drive with
            <span className="text-gold"> Confidence</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Professional driving lessons to help you become a safe,
            skilled and confident driver.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button
              onClick={() =>
                document.getElementById("packages")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Explore Packages
            </Button>

            <Button
              variant="secondary"
              onClick={() =>
                (window.location.href = "tel:02033717755")
              }
            >
              Call Us
            </Button>
          </div>
        </section>

        {/* Trust Metrics */}
        <section className="bg-racing px-5 py-14 text-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 text-center sm:grid-cols-3">
            <div>
              <h2 className="text-4xl font-bold text-yellow-400 md:text-5xl">
                92%
              </h2>
              <p className="mt-3 text-sm font-medium text-gray-200 md:text-base">
                Pass Rate
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-yellow-400 md:text-5xl">
                DVSA
              </h2>
              <p className="mt-3 text-sm font-medium text-gray-200 md:text-base">
                Grade A/B Instructors
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-yellow-400 md:text-5xl">
                1-to-1
              </h2>
              <p className="mt-3 text-sm font-medium text-gray-200 md:text-base">
                Personal Driving Lessons
              </p>
            </div>
          </div>
        </section>

        {/* Featured Packages Section */}
        <section
          id="packages"
          className="bg-racing-light px-5 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-gold">
                Find Your Perfect Plan
              </span>

              <h2 className="mt-3 text-3xl font-bold text-racing md:text-4xl">
                Our Driving Packages
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Whether you are a beginner or preparing for your driving test,
                we have a learning option for you.
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {/* Package 1 */}
              <div className="rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-racing-light text-2xl">
                  🚗
                </div>

                <h3 className="mt-6 text-xl font-bold text-racing">
                  Beginner Lessons
                </h3>

                <p className="mt-3 min-h-16 leading-7 text-gray-600">
                  Start your driving journey with professional guidance
                  and learn the essential driving skills.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-gray-600">
                  <li>✓ Basic driving skills</li>
                  <li>✓ Road safety guidance</li>
                  <li>✓ Personal instructor support</li>
                </ul>

                <Button
                  className="mt-8 w-full"
                  onClick={() =>
                    (window.location.href = "tel:02033717755")
                  }
                >
                  Enquire Now
                </Button>
              </div>

              {/* Package 2 */}
              <div className="relative rounded-2xl border-2 border-gold bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
                <span className="absolute -top-3 right-6 rounded-full bg-gold px-4 py-1 text-xs font-bold text-white">
                  Popular Choice
                </span>

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gold-light text-2xl">
                  🛣️
                </div>

                <h3 className="mt-6 text-xl font-bold text-racing">
                  Confidence Builder
                </h3>

                <p className="mt-3 min-h-16 leading-7 text-gray-600">
                  Improve your road awareness, confidence and
                  practical driving experience.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-gray-600">
                  <li>✓ Practical driving experience</li>
                  <li>✓ Junction and traffic practice</li>
                  <li>✓ Progress guidance</li>
                </ul>

                <Button
                  variant="gold"
                  className="mt-8 w-full"
                  onClick={() =>
                    (window.location.href = "tel:02033717755")
                  }
                >
                  Enquire Now
                </Button>
              </div>

              {/* Package 3 */}
              <div className="rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-racing-light text-2xl">
                  🎯
                </div>

                <h3 className="mt-6 text-xl font-bold text-racing">
                  Test Preparation
                </h3>

                <p className="mt-3 min-h-16 leading-7 text-gray-600">
                  Prepare for your driving test with focused
                  practice and instructor feedback.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-gray-600">
                  <li>✓ Mock test practice</li>
                  <li>✓ Manoeuvre preparation</li>
                  <li>✓ Test readiness guidance</li>
                </ul>

                <Button
                  className="mt-8 w-full"
                  onClick={() =>
                    (window.location.href = "tel:02033717755")
                  }
                >
                  Enquire Now
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Postcode Quick Check */}
        <section
          id="contact"
          className="bg-white px-5 py-20"
        >
          <div className="mx-auto max-w-4xl rounded-3xl bg-racing px-6 py-12 text-center text-white shadow-lg md:px-12">
            <span className="text-sm font-semibold uppercase tracking-widest text-yellow-400">
              Check Your Area
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Driving Lessons Near You
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-200">
              Enter your UK postcode to get started.
              Our team can help confirm lesson availability in your area.
            </p>

            <form
              onSubmit={checkPostcode}
              className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
            >
              <input
                type="text"
                value={postcode}
                onChange={(e) => {
                  setPostcode(e.target.value);
                  setPostcodeMessage("");
                }}
                placeholder="Enter your postcode (e.g. SW1A 1AA)"
                aria-label="UK postcode"
                className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-5 py-4 text-gray-800 outline-none focus:ring-2 focus:ring-yellow-400"
              />

              <Button type="submit" variant="gold">
                Check Postcode
              </Button>
            </form>

            {postcodeMessage && (
              <p
                role="status"
                className="mt-5 text-sm font-medium text-yellow-200"
              >
                {postcodeMessage}
              </p>
            )}

            <p className="mt-6 text-sm text-gray-300">
              Need help? Call us: 020 3371 7755
            </p>
          </div>
        </section>
      </main>

      <Footer />
         {/* Sticky Call Button */}
      <a
        href="tel:02033717755"
        aria-label="Call PassDrive"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-gold px-5 py-4 font-semibold text-white shadow-xl transition hover:bg-gold-dark"
      >
        <span className="text-xl">☎</span>
        <span>Call Us</span>
      </a>
    </>
  );
}

export default App;
