
import { Link } from "react-router-dom";
import { Button } from "@passdrive/shared-ui";

export default function About() {
  return (
    <main>
      {/* Page Hero */}
      <section className="bg-racing px-5 py-20 text-center text-white md:py-24">
        <span className="text-sm font-bold uppercase tracking-widest text-sky-300">
          Get To Know Us
        </span>

        <h1 className="mt-4 text-4xl font-bold md:text-5xl">
          About PassDrive
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-200">
          Driving confidence, building safer roads and helping learners
          develop the skills they need for their driving journey.
        </p>
      </section>

      {/* About Introduction */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-gold">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-racing md:text-4xl">
              Driving Confidence, Building Safer Roads
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              At PassDrive, we believe learning to drive should be a
              comfortable and rewarding experience. Our goal is to help
              learners develop safe driving habits, practical skills
              and confidence on the road.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Whether you are starting your driving journey or preparing
              for your practical test, we aim to support you throughout
              your learning experience.
            </p>

            <Link to="/packages" className="mt-8 inline-block">
              <Button>Explore Our Packages</Button>
            </Link>
          </div>

          <div className="rounded-3xl bg-racing-light p-8 md:p-12">
            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
                <span className="text-4xl">🎯</span>
                <h3 className="mt-4 font-bold text-racing">
                  Learner Focused
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Learning support designed around your progress.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
                <span className="text-4xl">🚗</span>
                <h3 className="mt-4 font-bold text-racing">
                  Practical Skills
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Build essential skills for everyday driving.
                </p>
              </div>

              <div className="col-span-2 rounded-2xl bg-white p-6 text-center shadow-sm">
                <span className="text-4xl">🛡️</span>
                <h3 className="mt-4 font-bold text-racing">
                  Safety First
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Develop responsible and safe driving habits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-racing-light px-5 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-gold">
            Our Mission
          </span>

          <h2 className="mt-4 text-3xl font-bold text-racing md:text-4xl">
            Making Every Driving Journey More Confident
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Our mission is to encourage safe, responsible and confident
            driving through structured learning and practical guidance.
            We want every learner to feel supported as they progress
            towards becoming an independent driver.
          </p>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-gold">
              What Matters To Us
            </span>

            <h2 className="mt-3 text-3xl font-bold text-racing md:text-4xl">
              Our Core Values
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 p-8 text-center shadow-sm">
              <span className="text-4xl">🤝</span>
              <h3 className="mt-5 text-xl font-bold text-racing">
                Support
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                Encouraging learners throughout their driving journey.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 p-8 text-center shadow-sm">
              <span className="text-4xl">🛡️</span>
              <h3 className="mt-5 text-xl font-bold text-racing">
                Safety
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                Promoting safe and responsible driving habits.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 p-8 text-center shadow-sm">
              <span className="text-4xl">⭐</span>
              <h3 className="mt-5 text-xl font-bold text-racing">
                Quality
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                Focusing on structured learning and practical skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-racing px-5 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Ready to Start Your Driving Journey?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-200">
          Explore our lesson packages and take your next step with PassDrive.
        </p>

        <Link to="/packages" className="mt-7 inline-block">
          <Button variant="gold">
            View Driving Packages
          </Button>
        </Link>
      </section>
    </main>
  );
}
