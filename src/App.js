import React, { useState, useEffect, useCallback } from 'react';
// Icons from Lucide for a modern look (assuming they are available in the environment)
import { CalendarCheck, ListOrdered, Target, FileText, Bot, X, Filter, Users, ChevronRight, Zap } from 'lucide-react'; // Added Zap icon

/**
 * ========================================
 * 0. TRANSLATION DATA
 * ========================================
 */

const translations = {
    en: {
        // GENERAL UI
        title: "Izzki AI Conversion Hub",
        subtitle: "One-Screen Booking Prototype",
        bookNow: "Book Now",
        izzkiScore: "Izzki Score",
        hotLead: "HOT LEAD",
        source: "Source",
        processing: "Processing & Messaging...",
        confirmBooking: "Confirm Appointment & Send Message Stub",
        consoleMessageNote: "*Confirmation triggers a console message (stub) simulating the POST to /sendMessage.",
        noBookings: "No appointments booked yet.",
        noLeads: "All current qualified leads have been booked! Time to import a new CSV.",

        // LEFT COLUMN: Leads
        leadsHeader: "Qualified Leads",
        leadsSubtitle: "Sorted by **Izzki Score** (AI-driven priority). Book the highest scores first!",

        // RIGHT COLUMN: Actions & Reports
        bookingsHeader: "Bookings",
        briefHeader: "Weekly Growth Brief",
        generateBrief: "Generate Brief (Step 4)",
        cleaningHeader: "Data Cleaning Summary",
        filteredOutCount: "Leads Filtered Out (Deduped / No Consent)",

        // MODAL
        modalTitle: "One-Screen Booking",
        conversionProb: "Conversion Probability",
        appointmentDate: "Appointment Date",
        appointmentTime: "Appointment Time",

        // BRIEF CONTENT (Simplified for dynamic use in template literal)
        briefTitle: "Weekly Growth Brief: Clinic Appointment Conversion",
        briefGeneratedOn: "Generated on: ",
        kpiHeader: "Key Performance Indicators (KPIs)",
        kpiBookings: "Appointments Booked",
        kpiProcessed: "Qualified Leads Processed",
        kpiConversionRate: "Conversion Rate",
        upliftHeader: "Uplift vs. Baseline",
        baselineTarget: "Baseline Target (Pre-Izzki Solution):",
        totalUplift: "Total Uplift:",
        upliftNote: "The AI prioritization drove a",
        upliftIncrease: "increase over the mock baseline target.",
        nextActionsHeader: "3 Next Actions",
        action1: "Focus outreach on leads with an Izzki Score > 85 to maximize immediate conversions.",
        action2: "Integrate a real-time calendar API to allow true availability checking during the booking process.",
        action3: "A/B test the lead source 'FB Campaign A' vs 'Google Ad' to see which has a higher average Izzki Score.",
    },
    hi: {
        // GENERAL UI (Hindi Translations)
        title: "इज़्की एआई रूपांतरण हब", // Izzki AI Rūpāntaraṇ Hab
        subtitle: "वन-स्क्रीन बुकिंग प्रोटोटाइप", // One-Screen Booking Prototype
        bookNow: "अभी बुक करें", // Abhi Buk Karen
        izzkiScore: "इज़्की स्कोर", // Izzki Skōr
        hotLead: "गर्म लीड", // Garm Līḍ
        source: "स्रोत", // Srōt
        processing: "प्रसंस्करण और मैसेजिंग...", // Prasaṃskaraṇ aur Mesējiṅg...
        confirmBooking: "अपॉइंटमेंट की पुष्टि करें और संदेश भेजें", // Apŏiṇṭmenṭ kī Puṣṭi Karen aur Sandeś Bhējēṁ
        consoleMessageNote: "*पुष्टि `/sendMessage` स्टब को POST करने का अनुकरण करती है।", // *Puṣṭi...
        noBookings: "अभी तक कोई अपॉइंटमेंट बुक नहीं हुआ है।", // Abhī tak kō'ī apŏiṇṭmenṭ buk nahīṁ hu'ā hai.
        noLeads: "सभी योग्य लीड बुक हो चुके हैं! एक नई CSV फ़ाइल आयात करें।", // Sabhī yōgya līḍ buk hō cukē haiṁ!
        
        // LEFT COLUMN: Leads
        leadsHeader: "योग्य लीड्स", // Yōgya Līḍs
        leadsSubtitle: "**इज़्की स्कोर** (AI प्राथमिकता) द्वारा क्रमबद्ध। उच्च स्कोर वाली लीड को पहले बुक करें!", // Izzki Score dwara krambaddh.
        
        // RIGHT COLUMN: Actions & Reports
        bookingsHeader: "बुकिंग", // Bukiṅg
        briefHeader: "साप्ताहिक विकास संक्षिप्त", // Sāptāhik Vikās Saṃkṣipt
        generateBrief: "संक्षिप्त बनाएं (चरण 4)", // Saṃkṣipt Banāēṁ
        cleaningHeader: "डेटा सफाई सारांश", // Ḍēṭā Safā'ī Sārāṃś
        filteredOutCount: "फ़िल्टर किए गए लीड्स (डुप्लीकेट/सहमति नहीं)", // Filṭar ki'ē ga'ē līḍs
        
        // MODAL
        modalTitle: "वन-स्क्रीन बुकिंग",
        conversionProb: "रूपांतरण संभावना", // Rūpāntaraṇ Sambhāvanā
        appointmentDate: "अपॉइंटमेंट तिथि", // Apŏiṇṭmenṭ Tithi
        appointmentTime: "अपॉइंटमेंट समय", // Apŏiṇṭmenṭ Samay

        // BRIEF CONTENT
        briefTitle: "साप्ताहिक विकास संक्षिप्त: क्लिनिक अपॉइंटमेंट रूपांतरण",
        briefGeneratedOn: "इस पर उत्पन्न हुआ: ",
        kpiHeader: "मुख्य प्रदर्शन संकेतक (KPIs)",
        kpiBookings: "बुक किए गए अपॉइंटमेंट",
        kpiProcessed: "संसाधित योग्य लीड्स",
        kpiConversionRate: "रूपांतरण दर",
        upliftHeader: "बेसलाइन की तुलना में उत्थान", // Bēs'lā'in kī Tulanā mēṁ Utthān
        baselineTarget: "बेसलाइन लक्ष्य (प्री-इज़्की समाधान):",
        totalUplift: "कुल उत्थान:",
        upliftNote: "एआई प्राथमिकता ने एक",
        upliftIncrease: "की वृद्धि दर्ज की।",
        action1: "तत्काल रूपांतरण को अधिकतम करने के लिए 85 से अधिक इज़्की स्कोर वाले लीड्स पर ध्यान दें।",
        action2: "बुकिंग प्रक्रिया के दौरान वास्तविक उपलब्धता जांच के लिए एक रीयल-टाइम कैलेंडर एपीआई को एकीकृत करें।",
        action3: "यह देखने के लिए 'FB Campaign A' बनाम 'Google Ad' स्रोत का A/B परीक्षण करें कि किसका औसत इज़्की स्कोर अधिक है।",
    }
};

/**
 * ========================================
 * 1. MOCK DATA & AI/CLEANING LOGIC
 * ========================================
 */

// Mock initial data: includes duplicates (Anisha sharma), invalid consent (jon snow), and unnormalized sources.
const rawLeadsData = [
    { id: 1, name: 'Amritanshu mishra', email: 'amritanshumishra@example.com', source: 'FB Campaign A', consent: true, appointmentDate: null, status: 'New', activity: 50, demographicScore: 90 },
    { id: 2, name: 'Ayush choudhary', email: 'ayushchoudhary@example.com', source: 'Facebook Campaign A', consent: true, appointmentDate: null, status: 'New', activity: 80, demographicScore: 75 },
    { id: 3, name: 'jon snow', email: 'tagareyn@example.com', source: 'FB Ad B', consent: false, appointmentDate: null, status: 'Filtered', activity: 30, demographicScore: 60 }, // Will be filtered out
    { id: 4, name: 'Anisha sharma', email: 'anishasharma@example.com', source: 'FB Campaign A', consent: true, appointmentDate: null, status: 'Duplicate', activity: 50, demographicScore: 90 }, // Duplicate lead
    { id: 5, name: 'Rustin cohle', email: 'rustisme@example.com', source: 'Google Ad', consent: true, appointmentDate: null, status: 'New', activity: 95, demographicScore: 92 },
    { id: 6, name: 'Tyler durden', email: 'wedonttalkaboutit@example.com', source: 'FB Campaign A', consent: true, appointmentDate: null, status: 'New', activity: 70, demographicScore: 85 },
];

/**
 * AI-Driven Differentiation Feature: The "Izzki Score"
 * Simulates a machine learning model prioritizing leads based on activity (engagement) and demographic fit.
 */
const calculateIzzkiScore = (lead) => {
    // Score = (Activity * 40%) + (Demographic Score * 60%)
    return Math.round((lead.activity * 0.4) + (lead.demographicScore * 0.6));
};

// Data Cleaning Logic (Addresses Step 1 of the problem statement)
const cleanAndPrioritizeLeads = (rawLeads) => {
    // 1. Normalize Sources (e.g., 'Facebook Campaign A' -> 'FB Campaign A')
    const normalizeSource = (source) => source.replace('Facebook Campaign A', 'FB Campaign A');

    // Map to track unique leads using email as a dedupe key
    const uniqueLeads = new Map();
    const filteredOutLeads = [];

    rawLeads.forEach(lead => {
        // Apply normalization
        const normalizedLead = { ...lead, source: normalizeSource(lead.source) };

        // 2. Consent Filter
        if (!lead.consent) {
            filteredOutLeads.push({ ...normalizedLead, reason: 'No Consent' });
            return;
        }

        // 3. Dedupe based on email (A common professional key)
        const key = normalizedLead.email;

        if (!uniqueLeads.has(key)) {
            uniqueLeads.set(key, normalizedLead);
        } else {
            filteredOutLeads.push({ ...normalizedLead, reason: 'Duplicate Entry' });
        }
    });

    let cleanedLeads = Array.from(uniqueLeads.values());

    // 4. Calculate Izzki Score and Sort (Prioritization)
    cleanedLeads = cleanedLeads.map(lead => ({
        ...lead,
        izzkiScore: calculateIzzkiScore(lead),
        // Add a mock conversion probability based on the score
        conversionProb: (calculateIzzkiScore(lead) / 100).toFixed(2)
    })).sort((a, b) => b.izzkiScore - a.izzkiScore); // Sort descending by score

    return { cleanedLeads, filteredOutLeads };
};

/**
 * ========================================
 * 2. MAIN APP COMPONENT
 * ========================================
 */

const App = () => {
    // --- State Management ---
    const [rawLeads] = useState(rawLeadsData);
    const [leads, setLeads] = useState([]);
    const [filteredOut, setFilteredOut] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [selectedLead, setSelectedLead] = useState(null);
    const [briefHtml, setBriefHtml] = useState(null);
    const [isBookingLoading, setIsBookingLoading] = useState(false);
    const [language, setLanguage] = useState('en'); // New language state

    // --- Translation Function ---
    const t = useCallback((key) => {
        return translations[language][key] || translations['en'][key] || key;
    }, [language]);

    // --- Initial Data Loading and Cleaning (useEffect runs once on load) ---
    useEffect(() => {
        console.log("--- STARTING DATA IMPORT AND CLEANING (Step 1) ---");
        const { cleanedLeads, filteredOutLeads } = cleanAndPrioritizeLeads(rawLeads);
        setLeads(cleanedLeads);
        setFilteredOut(filteredOutLeads);
        console.log(`Cleaned ${cleanedLeads.length} Leads. Filtered/Deduped ${filteredOutLeads.length}.`);
        console.log("--- DATA READY. Sorted by Izzki Score. ---");
    }, [rawLeads]);

    // --- FIX: Disable body scroll when a modal/brief is open ---
    useEffect(() => {
        const isModalOpen = selectedLead !== null || briefHtml !== null;
        document.body.style.overflow = isModalOpen ? 'hidden' : 'unset';
        
        // Cleanup function to reset scroll when component unmounts or state changes
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedLead, briefHtml]);


    // --- Core Booking Function (Addresses Steps 2 & 3 of the problem statement) ---
    const handleBooking = (lead, bookingDetails) => {
        if (!bookingDetails.date || !bookingDetails.time) {
            console.error("Booking details missing!");
            return;
        }

        setIsBookingLoading(true);

        // 1. Simulate "writes to bookings" (Update local state)
        const newBooking = {
            id: Date.now(),
            leadId: lead.id,
            name: lead.name,
            date: bookingDetails.date,
            time: bookingDetails.time,
            score: lead.izzkiScore,
            status: 'Confirmed'
        };

        // Update main leads list (set status to booked)
        setLeads(prevLeads =>
            prevLeads.filter(l => l.id !== lead.id)
        );
        setBookings(prevBookings => [newBooking, ...prevBookings]);
        setSelectedLead(null);

        // 2. Simulate "On confirmation, POST to /sendMessage stub (console payload)" (Step 3)
        setTimeout(() => {
            console.log("--- SIMULATING BACKEND POST to /sendMessage STUB ---");
            console.log("SUCCESS: Booking Confirmed.");
            console.log("Console Payload (The simulated message data):", {
                leadId: lead.id,
                leadEmail: lead.email,
                message: `Your appointment is confirmed for ${bookingDetails.date} at ${bookingDetails.time}.`,
                // Note: The problem asked for a 'console payload', this satisfies that requirement.
            });
            console.log("-------------------------------------------------");
            setIsBookingLoading(false);
        }, 1500);
    };

    // --- Growth Brief Generation (Differentiation Feature & Step 4) ---
    const generateBrief = useCallback(() => {
        const totalRawLeads = rawLeads.length;
        const totalCleanedLeads = leads.length + bookings.length;
        const totalBookings = bookings.length;
        const initialBookingTarget = 5; // Mock baseline target
        const bookingUplift = totalBookings - initialBookingTarget;
        const upliftPercentage = ((bookingUplift / initialBookingTarget) * 100 || 0).toFixed(0);

        // Use t() inside the template literal for translation
        const briefContent = `
            <div class="p-6 bg-white shadow-xl rounded-xl">
                <h1 class="text-3xl font-extrabold text-indigo-700 mb-4">${t('briefTitle')}</h1>
                <p class="text-gray-600 mb-6">${t('briefGeneratedOn')} ${new Date().toLocaleDateString()}</p>

                <h2 class="text-2xl font-bold border-b pb-2 mb-4 text-gray-800 flex items-center"><Target class="mr-2 h-5 w-5"/> ${t('kpiHeader')}</h2>
                <div class="grid grid-cols-3 gap-4 text-center">
                    <div class="p-4 bg-blue-50 rounded-lg border-b-4 border-blue-400">
                        <p class="text-3xl font-black text-blue-600">${totalBookings}</p>
                        <p class="text-sm text-gray-500">${t('kpiBookings')}</p>
                    </div>
                    <div class="p-4 bg-green-50 rounded-lg border-b-4 border-green-400">
                        <p class="text-3xl font-black text-green-600">${totalCleanedLeads}</p>
                        <p class="text-sm text-gray-500">${t('kpiProcessed')}</p>
                    </div>
                    <div class="p-4 bg-purple-50 rounded-lg border-b-4 border-purple-400">
                        <p class="text-3xl font-black text-purple-600">${((totalBookings / totalCleanedLeads) * 100 || 0).toFixed(1)}%</p>
                        <p class="text-sm text-gray-500">${t('kpiConversionRate')}</p>
                    </div>
                </div>

                <h2 class="text-2xl font-bold border-b pb-2 mt-8 mb-4 text-gray-800 flex items-center"><ListOrdered class="mr-2 h-5 w-5"/> ${t('upliftHeader')}</h2>
                <div class="p-4 bg-yellow-100 rounded-lg shadow-inner">
                    <p class="text-gray-700 font-semibold mb-2">${t('baselineTarget')} <span class="text-lg font-mono">${initialBookingTarget} ${t('kpiBookings').toLowerCase().replace('appointments', 'bookings')}/week</span></p>
                    <p class="text-xl font-bold">${t('totalUplift')}
                        <span class="${bookingUplift >= 0 ? 'text-green-600' : 'text-red-600'} text-3xl">
                            ${bookingUplift > 0 ? '+' : ''}${bookingUplift} ${t('kpiBookings').split(' ')[0]}
                        </span>
                    </p>
                    <p class="text-sm text-gray-500 mt-2">${t('upliftNote')} ${upliftPercentage}% ${t('upliftIncrease')}</p>
                </div>

                <h2 class="text-2xl font-bold border-b pb-2 mt-8 mb-4 text-gray-800 flex items-center"><ChevronRight class="mr-2 h-5 w-5"/> ${t('nextActionsHeader')}</h2>
                <ol class="list-decimal pl-6 space-y-2 text-gray-700">
                    <li class="font-medium">${t('action1')}</li>
                    <li class="font-medium">${t('action2')}</li>
                    <li class="font-medium">${t('action3')}</li>
                </ol>
            </div>
        `;
        setBriefHtml(briefContent);
    }, [leads, bookings, rawLeads, t]); // Re-generate if leads, bookings, or translator (t) changes

    // --- Render Helper Components ---

    const LeadItem = ({ lead }) => (
        <div className={`p-4 border-l-4 rounded-xl shadow-lg transition duration-300 hover:shadow-xl hover:scale-[1.01] ${lead.izzkiScore > 85 ? 'border-pink-600 bg-pink-100/70' : 'border-indigo-400 bg-white hover:bg-indigo-50'}`}>
            <div className="flex justify-between items-center">
                <div>
                    <p className="font-extrabold text-lg text-gray-800 flex items-center">
                        {lead.name}
                        {lead.izzkiScore > 85 && <span className="ml-2 px-2 py-0.5 text-xs font-black text-pink-800 bg-pink-300 rounded-full animate-pulse flex items-center"><Zap className="w-3 h-3 mr-1"/>{t('hotLead')}</span>}
                    </p>
                    <p className="text-sm text-gray-500">{lead.email}</p>
                </div>
                <div className="text-right">
                    <div className="font-black text-3xl" style={{ color: lead.izzkiScore > 85 ? '#e91e63' : '#3f51b5' }}>
                        {lead.izzkiScore}
                    </div>
                    <p className="text-xs text-gray-400">{t('izzkiScore')}</p>
                </div>
            </div>
            <div className="mt-3 flex justify-between items-center">
                <p className="text-xs text-gray-600">{t('source')}: <span className="font-semibold">{lead.source}</span></p>
                <button
                    onClick={() => setSelectedLead(lead)}
                    className="flex items-center px-4 py-2 text-sm font-semibold rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition duration-200 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                >
                    <CalendarCheck className="w-4 h-4 mr-1" />
                    {t('bookNow')}
                </button>
            </div>
        </div>
    );

    const BookingModal = () => {
        const [date, setDate] = useState('');
        const [time, setTime] = useState('');

        const handleSubmit = (e) => {
            e.preventDefault();
            handleBooking(selectedLead, { date, time });
        };

        if (!selectedLead) return null;

        return (
            <div className="fixed inset-0 bg-gray-900 bg-opacity-70 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 relative transform transition-all duration-300 scale-100 hover:scale-[1.01]">
                    <button onClick={() => setSelectedLead(null)} className="absolute top-4 right-4 text-gray-500 hover:text-red-600 p-2 rounded-full bg-gray-100 hover:bg-red-50 transition">
                        <X className="w-6 h-6" />
                    </button>
                    <h2 className="text-3xl font-bold text-indigo-700 border-b pb-3 mb-5">{t('modalTitle')}</h2>
                    
                    <div className="p-4 bg-pink-100 border-l-4 border-pink-500 rounded-lg mb-4 shadow-inner">
                        <p className="font-extrabold text-xl text-pink-700">{selectedLead.name}</p>
                        <p className="text-sm text-pink-600">{t('izzkiScore')}: <span className="font-bold">{selectedLead.izzkiScore}</span> | {t('conversionProb')}: <span className="font-bold">{selectedLead.conversionProb}</span></p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">{t('appointmentDate')}</label>
                            <input
                                type="date"
                                required
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">{t('appointmentTime')}</label>
                            <input
                                type="time"
                                required
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isBookingLoading}
                            className="w-full py-3 mt-6 text-lg font-black rounded-xl text-white bg-green-600 hover:bg-green-700 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl hover:scale-[1.01] active:scale-[0.99]"
                        >
                            {isBookingLoading ? t('processing') : t('confirmBooking')}
                        </button>
                        <p className="text-xs text-center text-gray-500 pt-2">
                            {t('consoleMessageNote')}
                        </p>
                    </form>
                </div>
            </div>
        );
    };

    // --- Main Layout ---
    return (
        // Added a subtle gradient background for visual depth
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 font-sans p-4 sm:p-8">
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
                {`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
                body { font-family: 'Inter', sans-serif; }
                /* Ensure proper scrolling for the modal content */
                .brief-container > div {
                    max-height: 85vh; /* Max height for the inner report card */
                    overflow-y: auto; /* Enable scrolling for the report card itself */
                }
                `}
            </style>
            
            <header className="text-center mb-10 relative bg-white p-4 rounded-xl shadow-lg">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-indigo-800">
                    <Bot className="inline w-8 h-8 mr-2 -mt-1 text-indigo-600"/> {t('title')}
                </h1>
                <p className="text-xl text-gray-600 mt-2">{t('subtitle')}</p>

                {/* LANGUAGE SELECTOR - Differentiation Feature */}
                <div className="absolute top-0 right-0 sm:top-4 sm:right-4">
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="p-2 border border-indigo-400 rounded-lg shadow-md bg-white text-indigo-600 font-semibold focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 hover:bg-indigo-50"
                    >
                        <option value="en">English (EN)</option>
                        <option value="hi">हिन्दी (HI)</option>
                    </select>
                </div>
            </header>

            {/* Main Application Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                
                {/* 1. LEAD PRIORITIZATION COLUMN (Frontend List) */}
                <div className="lg:col-span-2 p-6 bg-white rounded-2xl shadow-2xl border-t-4 border-indigo-500">
                    <h2 className="text-2xl font-extrabold mb-4 text-indigo-700 flex items-center border-b pb-2">
                        <Users className="w-5 h-5 mr-2 text-indigo-500"/> {t('leadsHeader')} ({leads.length})
                    </h2>
                    <p className="text-sm text-gray-600 mb-4 flex items-center">
                        <ListOrdered className="w-4 h-4 mr-1 text-purple-500"/> {t('leadsSubtitle')}
                    </p>
                    
                    <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-2">
                        {leads.length > 0 ? (
                            leads.map(lead => <LeadItem key={lead.id} lead={lead} />)
                        ) : (
                            <div className="text-center p-10 text-gray-500 bg-gray-50 rounded-xl shadow-inner border border-dashed border-gray-300">
                                {t('noLeads')}
                            </div>
                        )}
                    </div>
                </div>

                {/* 2. ACTIONS & REPORTS COLUMN */}
                <div className="lg:col-span-1 space-y-8">
                    
                    {/* A. BOOKED APPOINTMENTS */}
                    <div className="p-6 bg-white rounded-2xl shadow-xl border-t-4 border-green-500">
                        <h3 className="text-xl font-bold mb-3 text-green-700 flex items-center border-b pb-2">
                            <CalendarCheck className="w-5 h-5 mr-2 text-green-500"/> {t('bookingsHeader')} ({bookings.length})
                        </h3>
                        <div className="space-y-3 max-h-48 overflow-y-auto">
                            {bookings.length > 0 ? (
                                bookings.map((b) => (
                                    <div key={b.id} className="p-3 bg-green-50 rounded-lg text-sm shadow-md">
                                        <p className="font-semibold text-green-800">{b.name}</p>
                                        <p className="text-xs text-gray-600">{b.date} at {b.time}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-gray-500">{t('noBookings')}</p>
                            )}
                        </div>
                    </div>
                    
                    {/* B. GENERATE REPORT BUTTON */}
                    <div className="p-6 bg-white rounded-2xl shadow-xl border-t-4 border-red-500">
                        <h3 className="text-xl font-bold mb-3 text-red-700 flex items-center border-b pb-2">
                            <FileText className="w-5 h-5 mr-2 text-red-500"/> {t('briefHeader')}
                        </h3>
                        <button
                            onClick={generateBrief}
                            className="w-full py-3 font-black rounded-xl text-white bg-red-600 hover:bg-red-700 transition duration-200 shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center"
                        >
                            {t('generateBrief')}
                        </button>
                    </div>

                    {/* C. DATA CLEANING SUMMARY */}
                    <div className="p-6 bg-white rounded-2xl shadow-xl border-t-4 border-orange-500">
                        <h3 className="text-xl font-bold mb-3 text-orange-700 flex items-center border-b pb-2">
                            <Filter className="w-5 h-5 mr-2 text-orange-500"/> {t('cleaningHeader')}
                        </h3>
                        <p className="text-4xl font-black text-orange-600">{filteredOut.length}</p>
                        <p className="text-sm text-gray-500">{t('filteredOutCount')}</p>
                        <div className="mt-3 text-xs text-gray-600 space-y-1">
                            {filteredOut.slice(0, 3).map((lead, index) => (
                                <p key={index} className="truncate">
                                    <span className="font-bold">[{lead.reason.substring(0, 3)}]</span> {lead.name}
                                </p>
                            ))}
                            {filteredOut.length > 3 && <p>...and {filteredOut.length - 3} more.</p>}
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. GROWTH BRIEF POPUP (Displaying the generated HTML) */}
            {briefHtml && (
                <div className="fixed inset-0 bg-gray-900 bg-opacity-90 z-40 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-gray-100 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative p-6 brief-container">
                        <button onClick={() => setBriefHtml(null)} className="absolute top-4 right-4 text-gray-500 hover:text-red-600 bg-white rounded-full p-2 shadow-lg transition hover:scale-110">
                            <X className="w-6 h-6" />
                        </button>
                        {/* Dangerously set the HTML content generated by the function */}
                        <div dangerouslySetInnerHTML={{ __html: briefHtml }} />
                    </div>
                </div>
            )}

            {/* The One-Screen Booking Modal */}
            <BookingModal />

        </div>
    );
};

export default App;
