
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPackages } from "../services/packageService";
import { Button } from "@passdrive/shared-ui";

export default function Home() {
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
    <>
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
          <Link to="/packages">
            <Button>Explore Packages</Button>
          </Link>

          <a href="tel:02033717755">
            <Button variant="secondary">
              Call Us
            </Button>
          </a>
        </div>
      </section>

      {/* Driving Lesson Video */}
      <section className="bg-racing-light px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-gold">
              Learn With PassDrive
            </span>

            <h2 className="mt-3 text-3xl font-bold text-racing md:text-4xl">
              See Your Driving Journey in Action
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Discover the driving experience and build confidence
              as you develop your skills on the road.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl bg-black shadow-xl">
            <video
              className="aspect-video w-full object-contain"
              controls
              playsInline
              preload="metadata"
              poster="/driving-lesson-poster.png"
            >
              <source
                src="/driving-lesson.mp4"
                type="video/mp4"
              />
              Your browser does not support HTML5 video.
            </video>
          </div>

          <p className="mt-4 text-center text-sm text-gray-500">
            Driving Lesson Experience – PassDrive
          </p>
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

      {/* Featured Packages Preview */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-gold">
              Find Your Perfect Plan
            </span>

            <h2 className="mt-3 text-3xl font-bold text-racing md:text-4xl">
              Featured Driving Packages
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Explore our driving lesson packages and find
              the right option for your learning journey.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {loading ? (
              <p className="col-span-full text-center text-gray-600">
                Loading packages...
              </p>
            ) : error ? (
              <p className="col-span-full text-center text-red-600">
                {error}
              </p>
            ) : packages.length === 0 ? (
              <p className="col-span-full text-center text-gray-600">
                No packages available.
              </p>
            ) : (
              packages
                .filter((pkg) => pkg.is_featured)
                .slice(0, 3)
                .map((pkg, index) => (
                  <div
                    key={pkg.id}
                    className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-racing-light text-2xl">
                      {["🚗", "🛣️", "🎯"][index % 3]}
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-racing">
                      {pkg.name}
                    </h3>

                    <p className="mt-3 min-h-16 leading-7 text-gray-600">
                      {pkg.description}
                    </p>

                    <div className="mt-5 space-y-2 text-sm text-gray-600">
                      <p>
                        ✓ {pkg.lesson_count} Driving Lessons
                      </p>
                      <p>
                        ✓ {pkg.lesson_duration} Minutes Per Lesson
                      </p>
                    </div>

                    <p className="mt-6 text-3xl font-bold text-racing">
                      £{Number(pkg.price).toFixed(2)}
                    </p>
                  </div>
                ))
            )}
          </div>

          <div className="mt-10 text-center">
            <Link to="/packages">
              <Button>View All Packages</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
