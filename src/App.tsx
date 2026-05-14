/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Map as MapIcon, 
  Dog, 
  Footprints, 
  Egg, 
  Users, 
  Droplets, 
  Sun, 
  Settings, 
  Utensils, 
  Heart,
  Backpack,
  Store,
  Flame,
  ArrowRight,
  Sparkles,
  Search,
  Flag,
  Sprout
} from 'lucide-react';

// --- Constants & Assets ---
const ASSETS = {
  AVATAR: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-zGpneF2NF19v4V96Px4RoC865AFHzw4-i48JttrTKKLn7RRfaS1LUh_Sy-deVHnQn3BuRcX9eD4_LjybwCqSoKod23oIklMvNETJHDIvB7_hY7jb8jxxfeq7109OwP78LkevmBpWeDSPgSnIrU381k_4CUNrJ8d4l3n4jxq3v6NhGq4Zvda74tel3IkBVZSS8koxFQflO2lLQZx1NsIXro9Nl1yfON66oM4CSmaR0_0nJ6FQ9C1gitzo3bV0EtoL_guJBKdaTzM',
  PEPPERMINT_PATTY: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCToI1IKV1NTIUvt0Y-z2bA20yDcCzLrx4fwtNGMeTur-8pTXGMk_RncAKrphHBNFj-c-qnVd_0fOcs6SbJPLohymIlzX4_Ab5Fg9DJEb7ffGv9klONS9_AedtVNIL_yv4f65GbOuxowSceWCpbvaKNw4-DuT6_6hvapiNZaeKvMO5gCgCCfuSqtSmfDPI1Fqj8gXy_UT-XNs5v9x9EIRHlXfRd0zUBHnt_au2iFdUwSz92aee7rHlxBiTMni41JGjxUxOTpnmETX0',
  SUNNY: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOfMWGDwmnme8ZSZkOftKDzqHLXDQMsUlgIarZGSbRf6H7xvuIrn4fxfb8K7q86_-FD6JGeNFqQkCmqDGDDfkP5XiuzU37s5hGr9bM5ctKuB_GzRMhFql_5QeUXOGgxxRWvDzvi8m9NU0bOlrtqeSAiC9iieYX4ZU3mPRNqQI_ObW4rCMber3R2HpAV9Oc7k64J0eKZsHif9UY7_EGhhoMcnVRWfVYBSV-abg4X7g1JDF7tMGpB0zvyMtzCUOAsZNMOJpz_gboRUo',
  LAVENDER: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBavP87NXpcuCGozXMsxjVrQsKmSY1O2PSCj9NxFInsKmA6mb7vQ46nAGf4s31b9Vhjs6o4it9K3gMsDcYsTXRbw0lr5kbDwRxC2N8gQc5B7G1tK7-J0J85BkSIU-peEQq62l6LV4KZBwP2RfpqidB6hxLAk8zo1mvNt5-SHxleyrRJvin9zF5cyWiKiONKKQNC48AnLTCDvIpaoxsNlZOfFAEidOYDPzND46iDGbNYohx0to3TSK16eC2fVV9CzgGiPoF8uirEZaU',
  ACORN: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQHsgRmW05pSy-wwqfA_tM2YbfeouQ38OTaaoGIwI07tuvGU7S_xiJTgFrQbtMnFw9EmLBIWugP0hV_Cu3HeYYWGkfDq-fwST1bq6qE5H4b6VSPGDRt8g_LbhmUJd0ZbYo7SnW3Y-0LwJs1xDIdahy9Fb3gZLjVzUYXY1_oIc2FIv55l_4E2RhAYj7HKoavGH9xmLVJms3Ea_7vBNOGiprJfze-tjgUYaN5peCWKvz4AYHyMC9gzRy8R1ynAorEFeeFQmnpUsEasY',
  MAP_BG: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdbNL565Fjt9GN68TwAKaSqqX93nQjczORT1xfAbIeCPkWegT7-YmcB_-A4ghEsnJAF-Af8_BO7dIsFlbedc5aHmuC3c4SOR2g2Uoq8c5yyaummrNmQSrzY_ZanrSifsWmbh_U-fNVU34ud5USzh144SEcjwyRApbr3UKQ3vzgoOlb0_1XSr7BlkfGVguQhXltyBaioDgOUi1f7GI84Yygf9XIrHxVMJprGmVcCspsNdMhxAzyYtnu1eLwosOk_DD3OadXMFduiFw',
  DEWY_HOLLOW: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZHUfai_g6Bf9nhYu1Q24SLT0wZKaPAudD6DiUus07Xf8vRetd-omCtSkhCNaerpaDNwgEpq9bSENpfzBqXaCzuDKC6Md_SB11BhWtG7qNVMxHg_5n0Dr-Qn-vgqHL28WMTaIjvMaa9EgKOAdMEr9mIMDkZv03pebZ40eDo4gQRNuzQzWDAlCqkCB2H57ydXT3o3kGaBNRo_LkQQrNV0h67HoXUS4RxW-Ax2WQg8g6yKmeHhqzxdxdjCljkpCkJBFJQWMQhGMh7h4',
  WHISPERING_OAK: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHK1t1UtHMP9PP2_JrBEpR8g4e2Nn8l6RrHLEfIuRrq5_o1sjgGRqC6LG8GzyzrPEnS4UPdXK-2p4EZT4D5bQ_olQaG71FVKkvcPlVfgB7pLTlUS-VIxoP2cOcU1011yfse4MTN7xhf7K5dKB5muPnhBeRLzi6OjpqOoHQWkuv3sUTJt50aYOWB8_lR84c6eV9EgYGEU3AWvfzW7zWZz7ZUAXSEBkOiO9BWzqfNI9HZevL0YLqwQY2deeU7-Cowv0wYbp3e_lbmts',
  EMERALD_SYLPH_EGG: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwlI7AfC9k-zc0A2ZNdhT2fkkyho79RtAKDx_7nHsd1o3F0yRO9msYm82Wr0jgHn2WjK6kfAkpqcJ_Ecgr0hoh7fWAHXccm4DN7nFc0KUThdl85eVVbcxeBlgYLm76mmZXJeShc4e4A0AkMH2KCRDFe-oTWqGeZPjhdhmMzDXOkqbyT1oPZg2wX5ZxF1ezOpCEJ5k1EdkRNNGLs6UjkQaIvazPdE8oBWJKW0PG52uYmVIFq_2iZOV2-iS1eGXLY8XqZA3wljzaN3M',
  ROSEBUD_SPRITE_SPROUT: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6MF6U5qcPMv1VekOGq5UH7s3Ookn2ZkHHDassljH2SVH5XK26kZnK0wWn1k1qoBy8uH1Syfr_jd5dzK_eCiFFhlEWcWQQj7RnG2crwOS_3aID3QPTS2-MmL3UinV_s25dDxtAcPSWFILDgyuqhuK3XF5zPhL22Kj24kzib8_PohAqR0LC_6nmQQsoTzoYpwQjWxdOUwrURrgyuvB3KGEASDD2bcexGgIGzX9ujTfuEiOMehJNm8csX57dw1GqQvCtJZ9Y5aBiNkQ',
};

type Tab = 'map' | 'squad' | 'steps' | 'nursery' | 'friends';

// --- Shared Components ---

const TopBar = () => (
  <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-white/70 backdrop-blur-lg border-b border-outline-variant/30">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-fixed shadow-sm">
        <img src={ASSETS.AVATAR} alt="Guardian" className="w-full h-full object-cover" />
      </div>
      <h1 className="font-sans font-extrabold text-2xl text-primary tracking-tight">Enchanted Trails</h1>
    </div>
    <div className="bg-primary-container/20 px-4 py-1 rounded-full text-primary font-bold flex items-center gap-2 active:scale-95 transition-transform cursor-pointer">
      <span className="text-lg">1,240</span>
      <span>🌸</span>
    </div>
  </header>
);

const NavBar = ({ activeTab, setActiveTab }: { activeTab: Tab, setActiveTab: (t: Tab) => void }) => {
  const tabs = [
    { id: 'map', label: 'Map', icon: MapIcon },
    { id: 'squad', label: 'Squad', icon: Dog },
    { id: 'steps', label: 'Steps', icon: Footprints },
    { id: 'nursery', label: 'Nursery', icon: Egg },
    { id: 'friends', label: 'Friends', icon: Users },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-lg z-50 flex justify-around items-center px-4 py-3 bg-white/80 backdrop-blur-2xl rounded-3xl shadow-xl border border-white/50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
            className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300 ${
              isActive 
                ? 'bg-primary-container text-white scale-110 shadow-lg' 
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <Icon size={isActive ? 24 : 20} strokeWidth={isActive ? 2.5 : 2} />
            <span className={`text-[10px] font-bold mt-1 ${isActive ? 'block' : 'opacity-60'}`}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

// --- Screen Components ---

const NurseryScreen = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="pt-24 pb-32 px-6 max-w-lg mx-auto"
  >
    <section className="mb-8">
      <span className="text-tertiary font-sans font-bold text-xs uppercase tracking-widest block mb-1">My Collection</span>
      <h2 className="font-sans font-bold text-3xl text-on-surface leading-tight mb-2">The Sun-Drenched Nursery</h2>
      <p className="text-on-surface-variant text-sm">Your botanical friends are resting in the afternoon warmth. Spend some time nurturing them!</p>
    </section>

    <div className="glass-card rounded-[2.5rem] p-6 mb-8 ambient-shadow-primary relative overflow-hidden">
      <div className="aspect-square rounded-3xl overflow-hidden bg-surface-container-low mb-6 relative group">
        <img 
          src={ASSETS.PEPPERMINT_PATTY} 
          alt="Peppermint Patty" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute bottom-4 left-4 glass-card px-4 py-2 rounded-full flex items-center gap-2">
          <Sprout size={16} className="text-primary fill-primary" />
          <span className="text-xs font-bold text-on-surface">Level 12 Succulent</span>
        </div>
      </div>

      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-sans font-bold text-2xl text-on-surface mb-1">Peppermint Patty</h3>
          <div className="flex gap-1">
            {[1, 2, 3].map(i => <Heart key={i} size={16} className="text-tertiary fill-tertiary" />)}
            {[4, 5].map(i => <Heart key={i} size={16} className="text-outline-variant" />)}
          </div>
        </div>
        <span className="bg-secondary-container text-on-secondary-container text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">Squad Leader</span>
      </div>

      <div className="space-y-6">
        <div className="bg-surface-container-low/50 p-4 rounded-3xl">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Happiness Level</span>
            <span className="text-sm font-bold text-primary">60%</span>
          </div>
          <div className="h-4 bg-surface-container-highest rounded-full p-0.5 overflow-hidden">
            <motion.div 
               initial={{ width: 0 }}
               animate={{ width: '60%' }}
               className="h-full bubbly-progress"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex flex-col items-center justify-center p-4 rounded-3xl border border-outline-variant/30 hover:bg-surface-container transition-colors group">
            <Droplets size={20} className="text-on-surface-variant mb-2 group-hover:text-primary transition-colors" />
            <span className="text-xs font-bold text-on-surface">Needs Water</span>
          </button>
          <button className="flex flex-col items-center justify-center p-4 rounded-3xl border border-outline-variant/30 hover:bg-surface-container transition-colors group">
            <Sun size={20} className="text-on-surface-variant mb-2 group-hover:text-tertiary transition-colors" />
            <span className="text-xs font-bold text-on-surface">Happy Light</span>
          </button>
        </div>

        <div className="flex gap-4">
          <button className="flex-1 bg-primary text-white font-sans font-bold py-5 rounded-full ambient-shadow-primary hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <Utensils size={20} />
            Feed
          </button>
          <button className="p-5 rounded-full border-2 border-primary text-primary hover:bg-primary/5 transition-all">
            <Settings size={20} />
          </button>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-4 mb-8">
      {[
        { name: 'Sunny', type: 'Leaf Spirit', img: ASSETS.SUNNY },
        { name: 'Lavender', type: 'Flora Fae', img: ASSETS.LAVENDER },
        { name: 'Acorn', type: 'Forest Kin', img: ASSETS.ACORN },
      ].map((creature) => (
        <div key={creature.name} className="glass-card rounded-3xl p-2 text-center hover:scale-105 cursor-pointer">
          <div className="aspect-square rounded-2xl overflow-hidden mb-2">
            <img src={creature.img} alt={creature.name} className="w-full h-full object-cover" />
          </div>
          <p className="text-xs font-bold truncate">{creature.name}</p>
          <p className="text-[8px] uppercase tracking-tighter text-on-surface-variant opacity-60">{creature.type}</p>
        </div>
      ))}
    </div>

    <section>
      <h3 className="font-sans font-bold text-xl mb-4 flex items-center gap-2">
        <Backpack size={20} className="text-primary" />
        Creature Accessories
      </h3>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {[
          { name: 'Leaf Tiara', icon: Sparkles, color: 'bg-secondary-container' },
          { name: 'Berry Scarf', icon: Heart, color: 'bg-tertiary-container' },
          { name: 'Rose Wings', icon: Sprout, color: 'bg-primary-fixed' },
          { name: 'New Slot', icon: Store, color: 'bg-surface-container-high' },
        ].map((item, idx) => (
          <div key={idx} className="min-w-[100px] glass-card rounded-[2rem] p-4 flex flex-col items-center gap-3 hover:scale-105 cursor-pointer">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${item.color}/30 text-primary`}>
              <item.icon size={24} />
            </div>
            <span className="text-[10px] font-bold whitespace-nowrap">{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  </motion.div>
);

const MapScreen = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="h-screen w-full relative overflow-hidden"
  >
    <div className="absolute inset-0 bg-[#a0f79f]">
      <img src={ASSETS.MAP_BG} alt="Map" className="w-full h-full object-cover scale-110 opacity-70" />
      
      {/* Expedition Markers */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute top-[30%] left-[20%] group cursor-pointer"
      >
        <div className="w-12 h-12 bg-secondary-container rounded-full shadow-lg border-4 border-white flex items-center justify-center">
          <Flag size={20} className="text-on-secondary-container fill-on-secondary-container" />
        </div>
        <div className="absolute -top-10 left-1/2 -translated-x-1/2 glass-card px-3 py-1 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-[10px] font-bold">
          Old Willow Run
        </div>
      </motion.div>

      <motion.div 
         animate={{ scale: [1, 1.1, 1] }}
         transition={{ repeat: Infinity, duration: 2 }}
         className="absolute top-[55%] right-[25%]"
      >
        <div className="w-10 h-10 bg-tertiary-container rounded-full shadow-lg border-4 border-white flex items-center justify-center">
          <Sparkles size={16} className="text-on-tertiary-container fill-on-tertiary-container" />
        </div>
      </motion.div>

      {/* Player Avatar */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
        <motion.div 
          animate={{ y: [-2, 2, -2] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-16 h-16 rounded-full border-4 border-primary-fixed p-1 bg-white shadow-2xl relative"
        >
          <div className="w-full h-full rounded-full overflow-hidden bg-primary-container">
            <img src={ASSETS.AVATAR} alt="Player" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-tertiary rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">
            12
          </div>
        </motion.div>
        <div className="mt-4 flex flex-col items-center">
          <div className="w-3 h-3 bg-tertiary-fixed-dim rounded-full shadow-[0_0_15px_rgba(255,176,201,0.8)] animate-pulse" />
        </div>
      </div>
    </div>

    <div className="absolute bottom-[140px] left-0 w-full flex justify-center z-40 px-6">
      <button className="bg-tertiary hover:scale-105 active:scale-95 transition-all px-10 py-5 rounded-full shadow-2xl flex items-center gap-3 group text-white">
        <Sparkles size={24} className="fill-white" />
        <span className="font-sans font-bold text-xl">Start Planting</span>
      </button>
    </div>
  </motion.div>
);

const StepsScreen = () => (
   <motion.div 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="pt-24 pb-32 px-6 max-w-lg mx-auto"
  >
    <section className="flex flex-col items-center mb-10">
      <div className="relative w-64 h-64 flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle className="text-surface-container-high" cx="50" cy="50" fill="transparent" r="45" stroke="currentColor" strokeWidth="8" />
          <motion.circle 
            initial={{ strokeDashoffset: 283 }}
            animate={{ strokeDashoffset: 283 - (283 * 0.75) }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            cx="50" cy="50" fill="transparent" r="45" stroke="url(#stepGrad)" strokeDasharray="282.7" strokeLinecap="round" strokeWidth="8" 
          />
          <defs>
            <linearGradient id="stepGrad" x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#156d27' }} />
              <stop offset="100%" style={{ stopColor: '#e07ea0' }} />
            </linearGradient>
          </defs>
        </svg>
        <div className="text-center z-10">
          <span className="font-sans font-extrabold text-5xl text-primary block mb-1">8,432</span>
          <span className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em]">Steps Today</span>
          <div className="flex items-center justify-center gap-1 mt-3 bg-tertiary/10 px-3 py-1 rounded-full text-tertiary">
            <Flame size={14} className="fill-tertiary" />
            <span className="text-xs font-bold">420 kcal</span>
          </div>
        </div>
        <div className="absolute -top-2 -right-2 bg-white w-10 h-10 shadow-lg rounded-full flex items-center justify-center text-lg">🌸</div>
        <div className="absolute -bottom-1 -left-1 bg-white w-10 h-10 shadow-lg rounded-full flex items-center justify-center text-lg">🌿</div>
      </div>
    </section>

    <div className="grid grid-cols-2 gap-4 mb-12">
      {[
        { label: 'Distance', val: '6.2 km', color: 'text-secondary' },
        { label: 'Active Time', val: '54 min', color: 'text-tertiary' },
      ].map(s => (
        <div key={s.label} className="glass-card p-6 rounded-[2rem] flex flex-col gap-1">
          <span className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">{s.label}</span>
          <span className={`text-xl font-bold ${s.color}`}>{s.val}</span>
        </div>
      ))}
    </div>

    <div className="flex items-center justify-between mb-8">
      <h2 className="font-sans font-bold text-2xl text-on-surface">Daily Discovery</h2>
      <span className="bg-primary/10 text-primary font-bold px-4 py-1 rounded-full text-sm">May 24</span>
    </div>

    <div className="relative space-y-12">
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-outline-variant/30" />
      
      {[
        { time: '08:15 AM', title: 'Dewy Hollow', xp: 'Explorer XP +50', img: ASSETS.DEWY_HOLLOW, text: '"Found a hidden glade where the morning mist smells like honeysuckle."', rotate: '-rotate-2', iconBg: 'bg-primary' },
        { time: '12:40 PM', title: 'The Whispering Oak', xp: '', img: ASSETS.WHISPERING_OAK, text: '"The Oak had many stories today. I think it liked my new shoes!"', rotate: 'rotate-2', iconBg: 'bg-tertiary' },
      ].map((discovery, idx) => (
        <div key={idx} className="relative pl-12">
          <div className={`absolute left-2 top-2 w-4 h-4 ${discovery.iconBg} rounded-full border-4 border-surface z-10`} />
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant opacity-60 mb-0.5">{discovery.time}</p>
                <h3 className="font-sans font-bold text-xl text-on-surface">{discovery.title}</h3>
              </div>
              {discovery.xp && <span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-3 py-1 rounded-full">{discovery.xp}</span>}
            </div>
            <motion.div 
               whileHover={{ scale: 1.02 }}
               className={`glass-card p-4 rounded-3xl ${discovery.rotate} shadow-xl max-w-[320px]`}
            >
              <div className="relative h-40 w-full rounded-2xl overflow-hidden mb-4">
                <img src={discovery.img} alt={discovery.title} className="w-full h-full object-cover" />
              </div>
              <p className="text-sm text-on-surface-variant italic leading-relaxed">{discovery.text}</p>
            </motion.div>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

const IncubationScreen = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 1.05 }}
    className="pt-24 pb-32 px-6 max-w-lg mx-auto"
  >
    <section className="mb-10">
      <h2 className="font-sans font-bold text-3xl text-on-surface mb-2 leading-tight">The Celestial Nursery</h2>
      <p className="text-on-surface-variant text-base">Walk to nourish the mystical seeds. Every step brings your new friend closer to hatching.</p>
    </section>

    <div className="glass-card rounded-[3rem] p-8 mb-8 relative overflow-hidden flex flex-col items-center ambient-shadow-primary min-h-[450px]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-full bg-gradient-to-b from-primary-fixed/20 to-transparent clip-path-polygon-[20%_0,80%_0,100%_100%,0_100%] opacity-60 pointer-events-none" />
      
      <div className="relative z-10 w-full flex flex-col items-center">
        <motion.div 
           animate={{ 
             y: [0, -15, 0],
             rotate: [-1, 1, -1]
           }}
           transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
           className="w-56 h-56 relative mb-8 flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-[60px] animate-pulse" />
          <img 
            src={ASSETS.EMERALD_SYLPH_EGG} 
            alt="Emerald Sylph Egg" 
            className="w-full h-full object-contain relative z-10 drop-shadow-[0_20px_50px_rgba(21,109,39,0.5)]" 
          />
        </motion.div>

        <div className="text-center mb-8">
          <h3 className="font-sans font-bold text-2xl text-primary mb-1 tracking-tight">Emerald Sylph</h3>
          <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em] opacity-60">Incubating</p>
        </div>

        <div className="w-full max-w-xs">
          <div className="flex justify-between mb-3 px-1 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">
            <span>Hatch Progress</span>
            <span className="text-primary">750 / 1,000 steps</span>
          </div>
          <div className="h-6 bg-surface-container-highest rounded-full p-1 shadow-inner relative overflow-hidden">
            <motion.div 
               initial={{ width: 0 }}
               animate={{ width: '75%' }}
               className="h-full bubbly-progress"
            />
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className="glass-card rounded-[2.5rem] p-6 flex flex-col items-center ambient-shadow-tertiary">
        <div className="w-24 h-24 mb-4 relative flex items-center justify-center">
          <motion.img 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            src={ASSETS.ROSEBUD_SPRITE_SPROUT} 
            alt="Rosebud Sprite" 
            className="w-full h-full object-contain" 
          />
        </div>
        <h4 className="font-sans font-bold text-xl text-tertiary mb-4">Rosebud Sprite</h4>
        <div className="w-full h-2.5 bg-surface-container-highest rounded-full overflow-hidden mb-2">
          <div className="h-full w-[20%] bg-tertiary-container rounded-full" />
        </div>
        <p className="text-[10px] font-bold text-on-surface-variant text-center">200 / 1,000 steps</p>
        <button className="w-full mt-6 py-4 bg-tertiary text-white font-bold rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all text-sm">
          Nourish with Essence
        </button>
      </div>

      <div className="glass-card rounded-[2.5rem] p-8 flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/50 bg-white/30 group hover:border-primary transition-colors cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <Users size={32} className="text-outline-variant group-hover:text-primary" />
        </div>
        <p className="font-sans font-bold text-lg text-outline-variant group-hover:text-primary">Empty Planter</p>
        <p className="text-[10px] text-on-surface-variant text-center mt-2 px-4 leading-relaxed">Find seeds while exploring to grow your squad.</p>
      </div>
    </div>

    <div className="glass-card rounded-[2.5rem] p-8">
       <h3 className="font-sans font-bold text-xl mb-6 flex items-center gap-2">
        <Sparkles size={20} className="text-primary fill-primary" />
        Nursery Vitality
      </h3>
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Daily Steps', val: '4,821', color: 'bg-primary-container/10 text-primary' },
          { label: 'Sunlight', val: 'Optimal', color: 'bg-secondary-container/10 text-secondary' },
          { label: 'Active Seeds', val: '2 / 4', color: 'bg-tertiary-container/10 text-tertiary' },
          { label: 'Next Unlock', val: 'Lvl 5', color: 'bg-surface-container-high text-on-surface' },
        ].map((stat, i) => (
          <div key={i} className={`${stat.color} p-4 rounded-3xl flex flex-col gap-1`}>
            <span className="text-[10px] font-extrabold uppercase tracking-widest opacity-70">{stat.label}</span>
            <span className="text-lg font-bold">{stat.val}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 pt-6 border-t border-outline-variant/30 flex items-center justify-between gap-4">
        <p className="text-xs text-on-surface-variant italic leading-tight">"Your creatures are feeling vibrant today!"</p>
        <button className="px-6 py-2.5 border-2 border-primary text-primary font-bold rounded-full text-xs hover:bg-primary/5 transition-colors whitespace-nowrap">
          View Inventory
        </button>
      </div>
    </div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('nursery');

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <TopBar />
      
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'map' && <MapScreen key="map" />}
          {activeTab === 'squad' && <NurseryScreen key="squad" />}
          {activeTab === 'steps' && <StepsScreen key="steps" />}
          {activeTab === 'nursery' && <IncubationScreen key="nursery" />}
          {activeTab === 'friends' && (
            <motion.div 
              key="friends"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="pt-32 p-6 text-center text-on-surface-variant"
            >
              Friends feature coming soon!
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <NavBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
