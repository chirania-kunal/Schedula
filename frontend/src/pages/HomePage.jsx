// src/pages/HomePage.jsx (or LandingPage.jsx)
import React from "react";

import Footer from "./Footer";
import FeatureCard from "../components/core/HomePage/FeatureCard";
import dashboardImage from '../assets/Images/dashboard.png'
import schedulaLaptop from '../assets/Images/schedula_laptop.png'
import schedulaCalendar2 from  '../assets/Images/schedula_calendar2.jpg'
import schedulaMobile from '../assets/Images/schedula_mobile.jpg'
import summary2 from '../assets/Images/summary2.png'
import { features } from "../data/homepage";
import calendar from '../assets/Logo/calendar.png'
import hourHand from '../assets/Logo/Clock.png'
import main_logo from '../assets/Logo/main_logo.jpg'
import logo from '../assets/Logo/logo.jpg'




const steps = [
  {
    icon: "📝",
    title: "Create",
    description:
      "Write down your tasks with categories, priorities, and reminders in seconds.",
  },
  {
    icon: "📅",
    title: "Schedule",
    description:
      "Drag and drop tasks into your hourly timeline and sync them with your calendar.",
  },
  {
    icon: "✅",
    title: "Track",
    description:
      "Complete tasks, build streaks, and watch your productivity trends grow over time.",
  },
];

const testimonials = [
  {
    name: "Ishita, Student",
    quote:
      "Schedula finally helped me stick to a study schedule without feeling overwhelmed.",
  },
  {
    name: "Rohan, Software Engineer",
    quote:
      "The hourly planning plus call reminders is a killer combo. I don’t miss important work anymore.",
  },
  {
    name: "Meera, Creator",
    quote:
      "I love how clean the UI is. Planning my content week takes minutes now, not hours.",
  },
];

// function FeatureCard({ icon, title, description }) {
//   return (
//     <div className="group rounded-2xl border border-slate-100 bg-white/70 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
//       <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-lg">
//         {icon}
//       </div>
//       <h3 className="text-base font-semibold text-slate-900">{title}</h3>
//       <p className="mt-2 text-sm text-slate-600">{description}</p>
//     </div>
//   );
// }

function StepCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl bg-white/80 p-5 shadow-sm border border-slate-100">
      <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-sm">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
    </div>
  );
}

function TestimonialCard({ name, quote }) {
  return (
    <div className="rounded-2xl bg-white/80 p-5 shadow-sm border border-slate-100">
      <p className="text-sm text-slate-700 leading-relaxed">“{quote}”</p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-indigo-500">
        {name}
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO */}
      <section className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-indigo-50/40">
        <div className="mx-auto flex w-11/12 max-w-maxContent flex-col gap-10 py-10 md:flex-row md:items-center md:py-16">
          {/* Left */}
          <div className="md:w-1/2">
            <h1 className="mt-4 text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Structure your day.  
              <span className="text-indigo-600"> Make every minute count.</span>
            </h1>

            <p className="mt-4 text-sm text-slate-600 sm:text-base">
              Schedula helps you plan, schedule, and track your tasks
              hour-by-hour with calendar sync, smart reminders, and clear
              insights — so you stay productive without burning out.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button className="rounded-full bg-cream-200 px-6 py-2.5 text-sm font-semibold text-brown-500 shadow hover:bg-orange-400">
                Start Scheduling Free
              </button>
              <button className="rounded-full border border-slate-200 bg-cream-200 px-5 py-2.5 text-sm font-semibold text-brown-500 hover:bg-orange-400">
                Watch Demo
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 justify-between text-[11px] text-slate-600">
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                ✔ Hourly Task Planner
              </span>
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                ✔ Google Calendar Sync
              </span>
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                ✔ Smart Call Reminders
              </span>
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                ✔ Streaks & Analytics
              </span>
            </div>
          </div>

          {/* Right */}
          <div className="md:w-1/2">
            <div className="relative rounded-3xl border border-slate-100 bg-white p-4 shadow-xl">
              <img
                src={main_logo}
                alt="Schedula hero illustration"
                className="w-full rounded-2xl object-cover"
              />
              <div className="mt-4 grid gap-3 text-[11px] text-slate-600 sm:grid-cols-3">
                <div className="rounded-xl bg-indigo-50 px-3 py-2">
                  <p className="font-semibold text-indigo-700">78%</p>
                  <p className="mt-1">Tasks completed today</p>
                </div>
                <div className="rounded-xl bg-slate-50 px-3 py-2">
                  <p className="font-semibold text-slate-800">12-day streak 🔥</p>
                  <p className="mt-1">You’re on a roll</p>
                </div>
                <div className="rounded-xl bg-emerald-50 px-3 py-2">
                  <p className="font-semibold text-emerald-700">
                    Call reminder on
                  </p>
                  <p className="mt-1">Project review • 4 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT MAKES SCHEDULA DIFFERENT */}
      <section id="features" className="border-b border-slate-100 bg-white">
        <div className="mx-auto w-11/12 max-w-maxContent py-12 md:py-16">
          <div className="max-w-xl">
            <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
              What makes Schedula different?
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Schedula combines a clean, distraction-free interface with smart
              automation, helping you build structure, stay disciplined, and
              move closer to your goals — one hour at a time.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {features.map((f) => (
              <FeatureCard
                key={f.title}
                icon={f.icon}
                title={f.title}
                description={f.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* DASHBOARD PREVIEW */}
      <section id="dashboard" className="border-b border-slate-100 bg-slate-50">
        <div className="mx-auto w-11/12 max-w-maxContent py-12 md:py-16">
          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <div className="md:w-1/2">
              <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                Your day — organized beautifully.
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                See your tasks, time blocks, streaks, and focus score in a
                single glance. Schedula&apos;s dashboard gives you clarity on
                where your time is actually going.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>• Hourly timeline with drag-and-drop tasks</li>
                <li>• Colored categories for work, study, personal, health</li>
                <li>• Daily focus score and streak indicator</li>
                <li>• Upcoming call reminders and calendar events</li>
              </ul>
            </div>
            <div className="md:w-1/2">
              <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-lg">
                <img
                  src={dashboardImage}
                  alt="Schedula dashboard preview"
                  className="w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-b border-slate-100 bg-white"
      >
        <div className="mx-auto w-11/12 max-w-maxContent py-12 md:py-16">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
              How Schedula works
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              A simple three-step flow designed to keep you consistent.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <StepCard
                key={step.title}
                icon={step.icon}
                title={step.title}
                description={step.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE / ILLUSTRATION GALLERY */}
      <section className="border-b border-slate-100 bg-slate-50">
        <div className="mx-auto w-11/12 max-w-maxContent py-12 md:py-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                Designed to feel light, yet powerful.
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Minimal visuals, soft colors, and intuitive layouts make
                planning your day feel less like a chore and more like a ritual.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="overflow-hidden  rounded-3xl border border-slate-100 bg-white shadow-sm">
              <img
                src={schedulaLaptop}
                alt="Schedula on laptop"
                className="h-65 w-full object-cover transition duration-300 hover:scale-105"
              />
              <div className="p-4 text-lg font-bold text-brown-700">
                Start scheduling with Schedula today.
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
              <img
                src={schedulaCalendar2}
                alt="Schedula calendar concept"
                className="h-65 w-full object-cover transition duration-300 hover:scale-105"
              />
              <div className="p-4 text-lg font-bold text-brown-700">
                Schedula: where productivity meets simplicity.
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
              <img
                src={summary2}
                alt="Schedula mobile view"
                className="h-65 w-full object-cover transition duration-300 hover:scale-105"
              />
              <div className="h-20"></div>
              <div className="h-10"></div>
              <div className="p-4 text-lg font-bold text-brown-700">
                Plan. Track. Achieve — anywhere, anytime.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="border-b border-slate-100 bg-white">
        <div className="mx-auto w-11/12 max-w-maxContent py-12 md:py-16">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
              What people say about Schedula
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Early users are already turning their time into real progress.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} name={t.name} quote={t.quote} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA + FOOTER */}
      <section className="bg-slate-900">
        <div className="mx-auto w-11/12 max-w-maxContent py-10 md:py-12">
          <div className="flex flex-col items-center text-center text-brown-500">
            <h2 className="text-2xl font-semibold  sm:text-3xl">
              Make Every Minute Matter with Schedula.
            </h2>
            <p className="mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              Start with a simple daily plan, build your streak, and let
              Schedula handle the reminders, calls, and scheduling in the
              background.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button className="rounded-full bg-cream-200 px-6 py-2.5 text-sm font-semibold text-brown-500 shadow hover:bg-orange-400">
                Get Started Free
              </button>
              <button className="rounded-full bg-cream-200 border border-slate-500 px-5 py-2.5 text-sm font-semibold text-brown-500 hover:bg-orange-400">
                View Demo Dashboard
              </button>
            </div>
          </div>

        </div>
      </section>



      {/* Footer Section */}
      <Footer/>
    </div>
  );
}
