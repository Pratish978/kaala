"use client"

import { Check, Sparkles, Crown, Zap } from "lucide-react"

export default function PricingSection() {
  const freePerks = [
    "Standard low-latency AI meditation generation",
    "Access to public reflection feeds",
    "Up to 3 saves inside personal history log"
  ]

  const premiumPerks = [
    "Unlimited instant HD meditation track generations",
    "Priority reservations to all global live streaming events",
    "Comprehensive behavioral metrics inside timeline history",
    "Early access features & dedicated high-performance models",
    "Beautiful ad-free premium cloud experience"
  ]

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      {/* Structural Headers */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-4xl font-serif text-gray-900 tracking-tight sm:text-5xl">
          Elevate Your Mindful Space
        </h2>
        <p className="mt-4 text-base text-gray-600">
          Unlock the full immersive potential of KAAL AI with elite real-time custom generation parameters.
        </p>
      </div>

      {/* Two-Tier Cards Container Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto">
        
        {/* Basic Free Tier Card */}
        <div className="bg-white rounded-3xl border border-gray-200 p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 shadow-sm">
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400 bg-gray-100 px-2.5 py-1 rounded-md">Basic Plan</span>
              <div className="mt-4 flex items-baseline text-gray-900">
                <span className="text-5xl font-serif font-bold tracking-tight">₹0</span>
                <span className="ml-1 text-sm font-semibold text-gray-500">/ forever</span>
              </div>
              <p className="mt-2 text-xs text-gray-500">Get started exploring your fundamental pathways.</p>
            </div>

            <hr className="border-gray-100 my-6" />

            <ul className="space-y-4">
              {freePerks.map((perk, i) => (
                <li key={i} className="flex items-start gap-3 text-xs text-gray-600">
                  <Check className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <button disabled className="w-full text-center bg-gray-100 text-gray-500 font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider cursor-not-allowed">
              Current Activated State
            </button>
          </div>
        </div>

        {/* Premium Core Card Tier */}
        <div className="bg-gradient-to-b from-stone-900 to-neutral-950 text-white rounded-3xl p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 shadow-xl relative border-2 border-amber-400/40">
          
          {/* Subtle Accent Header Ribbon Badge */}
          <div className="absolute top-0 right-8 -translate-y-1/2 bg-gradient-to-r from-amber-500 to-yellow-500 text-black text-[10px] font-black tracking-widest uppercase py-1 px-3.5 rounded-full shadow-lg flex items-center gap-1">
            <Crown className="w-3 h-3 fill-current" /> Most Popular
          </div>

          <div>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-md">Premium Access</span>
              <div className="mt-4 flex items-baseline text-white">
                <span className="text-5xl font-serif font-bold tracking-tight">₹499</span>
                <span className="ml-1 text-sm font-semibold text-stone-400">/ month</span>
              </div>
              <p className="mt-2 text-xs text-stone-400">Deepen your exploration with premium assets.</p>
            </div>

            <hr className="border-neutral-800 my-6" />

            <ul className="space-y-4">
              {premiumPerks.map((perk, i) => (
                <li key={i} className="flex items-start gap-3 text-xs text-stone-200">
                  <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400/20 shrink-0 mt-0.5" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Trigger point logic is handled dynamically by your parent wrapper components */}
          <div className="mt-8">
            <button className="w-full text-center bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-neutral-950 font-black py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-amber-500/10 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer border-none">
              Upgrade to Premium 👑
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}