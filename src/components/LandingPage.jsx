import React, { useState } from 'react';
import {
  Sparkles,
  Users,
  School,
  CalendarCheck,
  ArrowRight,
  CheckCircle2,
  Compass,
  Hammer,
  Rocket,
  ShieldCheck,
  BarChart3,
  Award,
  Play,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LEARNING_TRACKS } from '../data/seedData';

export default function LandingPage({ onOpenAuth }) {
  const { data } = useApp();
  const [demoStep, setDemoStep] = useState(0);

  const workflowSteps = [
    {
      role: 'Admin',
      title: '1. Admin Assigns Volunteer',
      desc: 'Programme Admin maps Priya Nair to Vidya Mandir Public School (Bengaluru) with an Environmental Awareness motive.',
      badge: 'Admin Impact Hub',
      color: 'bg-[#EDE9FE] text-purple-800 border-purple-200',
    },
    {
      role: 'Volunteer',
      title: '2. Volunteer Manages School & Assigns Quest',
      desc: 'Priya creates & assigns "Design a Waste Segregation Campaign" (CO4) to Green Innovators.',
      badge: 'YouthConnect',
      color: 'bg-[#E0F2FE] text-sky-800 border-sky-200',
    },
    {
      role: 'Student',
      title: '3. Student Completes Quest',
      desc: 'Aarav Sharma (Class 9) completes the 3-bin classroom campaign and submits his reflection.',
      badge: 'SkillQuest',
      color: 'bg-[#D1FAE5] text-emerald-800 border-emerald-200',
    },
    {
      role: 'Volunteer',
      title: '4. Volunteer Reviews & Awards XP',
      desc: 'Priya reviews the submission, gives a 5/5 rubric score, and awards +130 XP & the Eco Champion badge.',
      badge: 'Verification',
      color: 'bg-[#FEF3C7] text-amber-800 border-amber-200',
    },
    {
      role: 'Admin',
      title: '5. Admin Measures Programme Impact',
      desc: 'CO4 completion, school engagement, and normalized skill gain update live in the Impact Hub.',
      badge: 'Live Analytics',
      color: 'bg-[#D1FAE5] text-emerald-900 border-emerald-300',
    },
  ];

  const trackIcons = {
    explorers: Compass,
    builders: Hammer,
    pathfinders: Rocket,
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#10B981] text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-slate-900">SkillQuest</span>
              <span className="font-bold text-lg tracking-tight text-[#10B981]"> Connect</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#home" className="hover:text-[#10B981] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#10B981] transition-colors">About</a>
            <a href="#how-it-works" className="hover:text-[#10B981] transition-colors">How It Works</a>
            <a href="#tracks" className="hover:text-[#10B981] transition-colors">Learning Tracks</a>
            <a href="#impact" className="hover:text-[#10B981] transition-colors">Our Impact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenAuth('student')}
              className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-[#10B981] transition-colors cursor-pointer"
            >
              Login
            </button>
            <button
              onClick={() => onOpenAuth('student')}
              className="px-4 py-2 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-14 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D1FAE5] text-emerald-800 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Learn Together. Play Together. Grow Together.
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
              Empowering Young Minds Through Learning and Community Mentoring.
            </h1>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Learn new skills, solve real-world problems, connect with mentors and create meaningful community impact.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => onOpenAuth('student')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#tracks"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#10B981] text-slate-700 font-semibold transition-all"
              >
                Explore Programmes
              </a>
            </div>

            {/* Quick Portal Access Pills */}
            <div className="mt-8 pt-6 border-t border-slate-200/80">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Quick Demo Portal Access
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => onOpenAuth('student')}
                  className="px-3.5 py-2 rounded-lg bg-[#D1FAE5]/70 hover:bg-[#D1FAE5] text-emerald-900 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Student Portal (SkillQuest)
                </button>
                <button
                  onClick={() => onOpenAuth('volunteer')}
                  className="px-3.5 py-2 rounded-lg bg-[#E0F2FE]/80 hover:bg-[#E0F2FE] text-sky-900 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Volunteer Portal (YouthConnect)
                </button>
                <button
                  onClick={() => onOpenAuth('admin')}
                  className="px-3.5 py-2 rounded-lg bg-[#EDE9FE]/80 hover:bg-[#EDE9FE] text-purple-900 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Admin Impact Hub
                </button>
              </div>
            </div>
          </div>

          {/* Friendly Bento Illustration Card */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/60 border border-slate-100">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#D1FAE5]/60 rounded-2xl p-4 animate-float-slow">
                  <div className="w-10 h-10 rounded-xl bg-[#10B981] text-white flex items-center justify-center mb-3">
                    <Award className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-emerald-900">Gamified Quests</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">{data.quests.length} Missions</p>
                  <p className="text-xs text-emerald-800 mt-1">XP, Badges & Streaks</p>
                </div>

                <div className="bg-[#E0F2FE]/70 rounded-2xl p-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center mb-3">
                    <Users className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-sky-900">Active Mentors</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">{data.volunteers.length} Volunteers</p>
                  <p className="text-xs text-sky-800 mt-1">School-level guidance</p>
                </div>

                <div className="col-span-2 bg-[#FEF3C7]/70 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-amber-900">Course Outcome Alignment</p>
                    <p className="text-base font-bold text-slate-900 mt-0.5">CO1 – CO6 Live Impact Tracker</p>
                    <p className="text-xs text-amber-800 mt-1">Real-time evidence from field surveys & assessments</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-400 text-white flex items-center justify-center shrink-0">
                    <BarChart3 className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Community Impact Counters */}
      <section id="impact" className="py-10 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-[#F8FAF9] border border-slate-100 text-center">
              <Users className="w-6 h-6 text-[#10B981] mx-auto mb-2" />
              <p className="text-3xl font-extrabold text-slate-900">{data.students.length}</p>
              <p className="text-xs font-medium text-slate-500 mt-1">Registered Students</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#F8FAF9] border border-slate-100 text-center">
              <ShieldCheck className="w-6 h-6 text-sky-500 mx-auto mb-2" />
              <p className="text-3xl font-extrabold text-slate-900">{data.volunteers.length}</p>
              <p className="text-xs font-medium text-slate-500 mt-1">Active Volunteers</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#F8FAF9] border border-slate-100 text-center">
              <School className="w-6 h-6 text-purple-500 mx-auto mb-2" />
              <p className="text-3xl font-extrabold text-slate-900">{data.schools.filter((s) => s.status === 'Active').length}</p>
              <p className="text-xs font-medium text-slate-500 mt-1">Participating Schools</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#F8FAF9] border border-slate-100 text-center">
              <CalendarCheck className="w-6 h-6 text-amber-500 mx-auto mb-2" />
              <p className="text-3xl font-extrabold text-slate-900">{data.mentoringSessions.length}</p>
              <p className="text-xs font-medium text-slate-500 mt-1">Mentoring Sessions</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works & Interactive 3-Portal Demo */}
      <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900">How SkillQuest Connect Works</h2>
          <p className="mt-3 text-slate-600">
            Click through the interactive workflow below to see how Students, Volunteers, and Administrators collaborate.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap gap-2">
              {workflowSteps.map((s, idx) => (
                <button
                  key={s.title}
                  onClick={() => setDemoStep(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    demoStep === idx
                      ? 'bg-[#10B981] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Step {idx + 1}: {s.role}
                </button>
              ))}
            </div>
            <button
              onClick={() => setDemoStep((prev) => (prev + 1) % workflowSteps.length)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D1FAE5] text-emerald-900 text-xs font-semibold hover:bg-emerald-200 transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" /> Next Step
            </button>
          </div>

          <div className={`p-6 rounded-2xl border ${workflowSteps[demoStep].color} transition-all`}>
            <span className="inline-block px-2.5 py-1 rounded-md bg-white/80 text-xs font-bold mb-2">
              {workflowSteps[demoStep].badge}
            </span>
            <h3 className="text-xl font-bold">{workflowSteps[demoStep].title}</h3>
            <p className="mt-2 text-sm opacity-90">{workflowSteps[demoStep].desc}</p>
          </div>
        </div>
      </section>

      {/* Learning Tracks */}
      <section id="tracks" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900">Age-Based Learning Tracks</h2>
          <p className="mt-3 text-slate-600">
            Tailored missions and mentoring themes designed for every stage of a student’s journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {LEARNING_TRACKS.map((track) => {
            const Icon = trackIcons[track.id] || Compass;
            return (
              <div
                key={track.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-all"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: track.bg, color: track.color }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-900">{track.name}</h3>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                    {track.ageGroup}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{track.tagline}</p>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Key Topics</p>
                  <ul className="space-y-1.5">
                    {track.topics.slice(0, 4).map((t) => (
                      <li key={t} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="bg-[#D1FAE5]/40 border border-emerald-200/70 rounded-3xl p-8 text-center">
          <h2 className="text-2xl font-extrabold text-slate-900">About SkillQuest Connect</h2>
          <p className="mt-3 text-slate-700 leading-relaxed max-w-3xl mx-auto">
            SkillQuest Connect unifies gamified student skill-building (<strong>SkillQuest</strong>), structured
            volunteer &amp; school mentoring (<strong>YouthConnect</strong>), and evidence-based programme evaluation
            (<strong>Admin Impact Hub</strong>) aligned with Academic Course Outcomes CO1–CO6.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-slate-800">
            <Sparkles className="w-4 h-4 text-[#10B981]" />
            SkillQuest Connect
          </div>
          <div className="flex flex-wrap gap-6">
            <a href="#about" className="hover:text-[#10B981]">About</a>
            <a href="#how-it-works" className="hover:text-[#10B981]">How It Works</a>
            <a href="#tracks" className="hover:text-[#10B981]">Programmes</a>
            <a href="#impact" className="hover:text-[#10B981]">Impact</a>
          </div>
          <p className="text-xs text-slate-400">Community Mentoring &amp; Social Impact Platform</p>
        </div>
      </footer>
    </div>
  );
}
