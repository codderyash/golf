'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="bg-zinc-50 min-h-screen font-sans selection:bg-emerald-200">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center shadow-sm">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                </svg>
              </div>
              <span className="font-bold text-xl tracking-tight text-zinc-900">GolfCharity</span>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/login" className="text-sm font-semibold text-zinc-700 hover:text-emerald-600 transition-colors">Log in</Link>
              <Link href="/signup" className="text-sm font-bold bg-emerald-600 text-white px-5 py-2.5 rounded-xl shadow-md hover:bg-emerald-500 hover:shadow-lg transition-all transform hover:-translate-y-0.5">Get Started</Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex items-center justify-center min-h-[90vh]">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100 via-zinc-50 to-zinc-50"></div>
          
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-5xl font-extrabold tracking-tight text-zinc-900 sm:text-7xl mb-6">
                Play Golf. <br className="sm:hidden" /><span className="text-emerald-600">Change Lives.</span>
              </h1>
              <p className="mt-8 text-lg leading-8 text-zinc-600 max-w-2xl mx-auto font-medium">
                Join our premium subscription platform. Track your golf scores, enter the monthly draw, and automatically contribute a portion of your winnings to a charity of your choice.
              </p>
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link href="/signup" className="w-full sm:w-auto rounded-2xl bg-emerald-600 px-8 py-4 text-base font-bold text-white shadow-xl hover:bg-emerald-500 hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-all transform hover:-translate-y-1">
                  Join the Club
                </Link>
                <Link href="/charities" className="text-base font-semibold leading-6 text-zinc-900 group flex items-center gap-2 hover:text-emerald-700 transition-colors">
                  See supported charities <span aria-hidden="true" className="transition-transform group-hover:translate-x-2">&rarr;</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-24 bg-white sm:py-32 border-t border-zinc-100">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h2 className="text-base font-bold leading-7 text-emerald-600 tracking-wide uppercase">How It Works</h2>
              <p className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                Golf with purpose
              </p>
              <p className="mt-6 text-lg leading-8 text-zinc-600">
                A seamless experience connecting your passion for golf with meaningful charitable contributions.
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                <motion.div whileHover={{ y: -5 }} className="flex flex-col bg-zinc-50 p-10 rounded-[2rem] border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300">
                  <dt className="flex items-center gap-x-4 text-xl font-bold leading-7 text-zinc-900">
                    <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-emerald-600 shadow-lg shadow-emerald-200">
                      <span className="text-white font-bold text-xl">1</span>
                    </div>
                    Subscribe & Track
                  </dt>
                  <dd className="mt-6 flex flex-auto flex-col text-base leading-7 text-zinc-600">
                    <p className="flex-auto leading-relaxed">Log your last 5 Stableford scores automatically in your beautifully designed personal dashboard.</p>
                  </dd>
                </motion.div>
                
                <motion.div whileHover={{ y: -5 }} className="flex flex-col bg-zinc-50 p-10 rounded-[2rem] border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300">
                  <dt className="flex items-center gap-x-4 text-xl font-bold leading-7 text-zinc-900">
                    <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-emerald-600 shadow-lg shadow-emerald-200">
                      <span className="text-white font-bold text-xl">2</span>
                    </div>
                    Select Charity
                  </dt>
                  <dd className="mt-6 flex flex-auto flex-col text-base leading-7 text-zinc-600">
                    <p className="flex-auto leading-relaxed">Choose a verified charity close to your heart and pledge at least 10% of your potential winnings.</p>
                  </dd>
                </motion.div>
                
                <motion.div whileHover={{ y: -5 }} className="flex flex-col bg-zinc-50 p-10 rounded-[2rem] border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300">
                  <dt className="flex items-center gap-x-4 text-xl font-bold leading-7 text-zinc-900">
                    <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-emerald-600 shadow-lg shadow-emerald-200">
                      <span className="text-white font-bold text-xl">3</span>
                    </div>
                    Win & Give Back
                  </dt>
                  <dd className="mt-6 flex flex-auto flex-col text-base leading-7 text-zinc-600">
                    <p className="flex-auto leading-relaxed">Enter the monthly draw based on your matched scores. If you win, your pledged percentage goes straight to your charity!</p>
                  </dd>
                </motion.div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200">
        <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
          <div className="mt-8 md:order-1 md:mt-0 flex items-center gap-3">
            <span className="font-extrabold text-zinc-900 tracking-tight">GolfCharity</span>
            <span className="text-sm leading-5 text-zinc-400 font-medium">&copy; {new Date().getFullYear()}. All rights reserved.</span>
          </div>
          <div className="mt-4 md:mt-0 flex gap-6 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">
             <a href="#">Privacy Policy</a>
             <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
