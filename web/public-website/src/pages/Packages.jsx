
import { useEffect, useState } from "react";
import { getPackages } from "../services/packageService";
import { Button } from "@passdrive/shared-ui";

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const data = await getPackages();
        setPackages(data);
      } catch {
        setError("Unable to load packages. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  return (
    <main>
      {/* Page Hero */}
      <section className="bg-racing px-5 py-20 text-center text-white md:py-24">
        <span className="text-sm font-bold uppercase tracking-widest text-sky-300">
          Learn With PassDrive
        </span>

        <h1 className="mt-4 text-4xl font-bold md:text-5xl">
          Our Driving Packages
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-200">
          Choose a driving lesson package that matches your experience
          and helps you move confidently towards your driving goals.
        </p>
      </section>

      {/* Packages */}
      <section className="bg-racing-light px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-racing">
              Find Your Perfect Learning Plan
            </h2>

            <p className="mt-4 text-gray-600">
              Explore our available driving lesson packages.
            </p>
          </div>

          {loading ? (
            <p className="text-center text-gray-600">
              Loading driving packages...
            </p>
          ) : error ? (
            <p className="text-center text-red-600">{error}</p>
          ) : packages.length === 0 ? (
            <p className="text-center text-gray-600">
              No driving packages are currently available.
            </p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {packages.map((pkg, index) => (
                <div
                  key={pkg.id}
                  className={`relative flex flex-col rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                    pkg.is_featured
                      ? "border-2 border-gold"
                      : "border border-gray-100"
                  }`}
                >
                  {pkg.is_featured && (
                    <span className="absolute -top-3 right-6 rounded-full bg-gold px-4 py-1 text-xs font-bold text-white">
                      Featured Package
                    </span>
                  )}

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-racing-light text-2xl">
                    {["🚗", "🛣️", "🎯"][index % 3]}
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-racing">
                    {pkg.name}
                  </h3>

                  <p className="mt-3 flex-grow leading-7 text-gray-600">
                    {pkg.description}
                  </p>

                  <div className="mt-6 space-y-3 border-t border-gray-100 pt-6 text-sm text-gray-600">
                    <p>✓ {pkg.lesson_count} Driving Lessons</p>
                    <p>✓ {pkg.lesson_duration} Minutes Per Lesson</p>
                    <p>✓ Professional Driving Guidance</p>
                  </div>

                  <p className="mt-6 text-3xl font-bold text-racing">
                    £{Number(pkg.price).toFixed(2)}
                  </p>

                  <a
                    href="tel:02033717755"
                    className="mt-7"
                  >
                    <Button
                      variant={pkg.is_featured ? "gold" : "primary"}
                      className="w-full"
                    >
                      Enquire Now
                    </Button>
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-white px-5 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-racing">
            Need Help Choosing a Package?
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Get in touch with our team for more information about
            our driving lessons.
          </p>

          <a
            href="tel:02033717755"
            className="mt-7 inline-block"
          >
            <Button>Call Us: 020 3371 7755</Button>
          </a>
        </div>
      </section>
    </main>
  );
}
