import { useState, useEffect, useRef, useCallback } from "react";

// ── DATA ──────────────────────────────────────────────────────────────────────
const CLIENTS = {
  trendcart: {
    id: "trendcart",
    name: "TrendCart Electronics",
    email: "trendcart@demo.com",
    password: "demo123",
    tagline: "Consumer Electronics Intelligence",
    accent: "#00D4FF",
    accentDim: "#0099BB",
    accentGlow: "rgba(0,212,255,0.18)",
    bg: "#070B14",
    surface: "#0D1526",
    surfaceAlt: "#111E35",
    border: "rgba(0,212,255,0.12)",
    logo: "⚡",
    kpis: { revenue: 4820000, orders: 18340, profit: 1447000, customers: 9210, conversion: 3.8, returning: 61, forecast: 5200000 },
    traffic: [28, 19, 31, 14, 8],
    trafficLabels: ["Organic", "Paid Ads", "Social", "Referral", "Direct"],
    monthly: [312, 398, 421, 480, 510, 467, 540, 598, 612, 580, 701, 760],
    products: [
      { id: "p1", name: "ProSound X9 Headphones", cat: "Audio", img: "🎧", price: 249, revenue: 1240000, orders: 4975, rating: 4.7, inventory: 342, growth: 24, desc: "Studio-grade wireless headphones with 40-hour battery and active noise cancellation for professionals.", amazonQ: "wireless+headphones+studio+noise+cancelling", reviews: [{ u: "Arjun M.", r: 5, t: "Incredible sound stage, worth every rupee." }, { u: "Priya S.", r: 4, t: "Battery life is phenomenal, build quality stellar." }, { u: "Rohit K.", r: 5, t: "Best purchase this year, hands down." }], monthly: [82,95,108,121,115,130,142,158,160,152,185,200], ai: ["Peak sales on Friday evenings — schedule ads for 6–9 PM", "18–29 age group drives 67% of conversions", "Bundle with charging dock for 23% higher AOV"] },
      { id: "p2", name: "OmegaWatch Ultra", cat: "Wearables", img: "⌚", price: 399, revenue: 987000, orders: 2472, rating: 4.5, inventory: 187, growth: 31, desc: "AMOLED smartwatch with ECG monitoring, GPS, and 7-day battery. IP68 waterproof.", amazonQ: "smartwatch+amoled+ecg+gps+2024", reviews: [{ u: "Kavya R.", r: 5, t: "Health tracking is insanely accurate." }, { u: "Dev P.", r: 4, t: "Looks premium, software needs polish." }, { u: "Sneha L.", r: 5, t: "Replaced my Fitbit and never looking back." }], monthly: [62,71,89,95,102,91,110,125,128,118,145,160], ai: ["ECG feature mentioned in 78% of 5-star reviews — lead with it in copy", "Gifting spike in Nov–Dec: pre-stock 40% more units", "Male 25–34 is your highest-LTV segment"] },
      { id: "p3", name: "NovaCam 4K Drone", cat: "Cameras", img: "🚁", price: 699, revenue: 834000, orders: 1193, rating: 4.6, inventory: 98, growth: 18, desc: "4K/60fps foldable drone with 3-axis gimbal, obstacle avoidance, and 28-min flight time.", amazonQ: "4k+foldable+drone+obstacle+avoidance", reviews: [{ u: "Kiran B.", r: 5, t: "Footage quality rivals drones costing 3x more." }, { u: "Ananya T.", r: 4, t: "Easy to fly, app could be better." }, { u: "Vikram S.", r: 5, t: "Wedding photos came out gorgeous." }], monthly: [48,55,60,70,88,95,80,75,90,102,110,120], ai: ["Low inventory alert — reorder in ≤10 days at current velocity", "YouTube unboxing traffic drives 34% of visits — partner with creators", "Monsoon months show demand dip — discount strategically in Jul–Aug"] },
      { id: "p4", name: "QuantumBook Pro 14", cat: "Laptops", img: "💻", price: 1199, revenue: 1043000, orders: 870, rating: 4.8, inventory: 213, growth: 22, desc: "14-inch OLED laptop, Intel i9, 32GB RAM, 2TB NVMe. Thunderbolt 4 and 120Hz display.", amazonQ: "14+inch+oled+laptop+i9+32gb+2024", reviews: [{ u: "Meera J.", r: 5, t: "Replaced my MacBook, zero regrets." }, { u: "Aditya K.", r: 5, t: "Display is jaw-dropping, keyboard superb." }, { u: "Ritu G.", r: 4, t: "Battery could be better but performance is elite." }], monthly: [55,70,78,88,95,80,90,100,110,120,135,145], ai: ["Students purchase in June–July before semester — ramp ads in May", "EMI messaging increases conversions by 28% in this price bracket", "Corporate bulk orders pattern detected — create B2B landing page"] },
      { id: "p5", name: "AuraBuds Pro", cat: "Audio", img: "🎵", price: 149, revenue: 716000, orders: 4806, rating: 4.4, inventory: 521, growth: 15, desc: "True wireless earbuds with 32-hour total battery, multipoint connection, and spatial audio.", amazonQ: "true+wireless+earbuds+spatial+audio+2024", reviews: [{ u: "Neha P.", r: 5, t: "Multipoint is a game-changer for laptop+phone." }, { u: "Suresh V.", r: 4, t: "Comfortable all day, mic is very clear." }, { u: "Aliya K.", r: 4, t: "Sound quality for the price is unbeatable." }], monthly: [290,320,340,370,360,380,400,420,430,410,470,510], ai: ["Competing product launched — differentiate on spatial audio in creatives", "Post-5-star review reply boosts repeat purchase by 19%", "Flash sale on Tuesdays outperforms weekends by 2.3x"] },
    ],
    insights: [
      { type: "growth", icon: "📈", title: "Revenue up 24% MoM", body: "TrendCart achieved its best month, driven by drone and laptop categories." },
      { type: "segment", icon: "🎯", title: "18–25 segment dominates", body: "Smartwatch and earbuds SKUs see 67% of conversions from Gen Z buyers." },
      { type: "retention", icon: "🔄", title: "61% returning revenue", body: "Loyal customers generate 3.4x more lifetime value than first-time buyers." },
      { type: "alert", icon: "⚠️", title: "Drone inventory critical", body: "NovaCam 4K will stock out in ~10 days at current sell rate. Reorder now." },
    ],
    demographics: [34, 28, 22, 11, 5],
    demLabels: ["18–25", "26–34", "35–44", "45–54", "55+"],
  },
  urbanstyle: {
    id: "urbanstyle",
    name: "UrbanStyle Fashion",
    email: "urbanstyle@demo.com",
    password: "demo123",
    tagline: "Fashion Analytics & Trend Intelligence",
    accent: "#FF6B9D",
    accentDim: "#CC4477",
    accentGlow: "rgba(255,107,157,0.18)",
    bg: "#0F0810",
    surface: "#1A0F1C",
    surfaceAlt: "#22142A",
    border: "rgba(255,107,157,0.12)",
    logo: "✦",
    kpis: { revenue: 3240000, orders: 24680, profit: 1123000, customers: 14320, conversion: 4.2, returning: 58, forecast: 3800000 },
    traffic: [22, 34, 28, 10, 6],
    trafficLabels: ["Organic", "Instagram", "Pinterest", "Referral", "Direct"],
    monthly: [210, 245, 280, 310, 330, 290, 340, 380, 395, 410, 480, 520],
    products: [
      { id: "p1", name: "Luxe Leather Jacket", cat: "Outerwear", img: "🧥", price: 289, revenue: 820000, orders: 2836, rating: 4.8, inventory: 215, growth: 29, desc: "Full-grain Italian leather biker jacket with YKK zippers and quilted lining. Unisex sizing.", amazonQ: "genuine+leather+biker+jacket+premium", reviews: [{ u: "Tanvi M.", r: 5, t: "Quality rivals brands 5x the price." }, { u: "Aryan S.", r: 5, t: "Got so many compliments wearing this." }, { u: "Riya K.", r: 4, t: "Fit is perfect, leather is buttery soft." }], monthly: [55,68,72,80,70,55,72,85,90,95,115,120], ai: ["Instagram Reels drive 42% of product page visits", "Size M/L sells out fastest — overstock by 35%", "Winter campaign should launch Oct 1st for maximum impact"] },
      { id: "p2", name: "CloudWalk Sneakers", cat: "Footwear", img: "👟", price: 129, revenue: 695000, orders: 5388, rating: 4.6, inventory: 478, growth: 22, desc: "Ultralight foam-sole street sneakers in 12 colorways. Machine washable, vegan materials.", amazonQ: "ultralight+sneakers+vegan+street", reviews: [{ u: "Pooja R.", r: 5, t: "So comfortable I forgot I was wearing shoes." }, { u: "Harsh B.", r: 4, t: "True to size, cushioning is excellent." }, { u: "Mira J.", r: 5, t: "My everyday go-to, got 3 pairs." }], monthly: [320,345,380,410,430,460,450,420,400,380,415,440], ai: ["Colorway 'Chalk White' converts 31% better than others", "Post-payday (1st & 16th) sees 40% purchase spike", "Bundle 2-pair discount could increase AOV by $28"] },
      { id: "p3", name: "Nomad Cargo Pants", cat: "Bottoms", img: "👖", price: 89, revenue: 512000, orders: 5752, rating: 4.4, inventory: 632, growth: 17, desc: "6-pocket ripstop cargo pants with hidden zipper compartments. Relaxed tapered fit.", amazonQ: "cargo+pants+ripstop+tapered+fit", reviews: [{ u: "Kabir N.", r: 5, t: "Perfect blend of style and utility." }, { u: "Aisha T.", r: 4, t: "Great quality for the price." }, { u: "Rohan D.", r: 4, t: "My new travel pants, love the pockets." }], monthly: [290,310,330,360,380,395,400,390,370,360,395,420], ai: ["Men 22–32 are primary buyers — skew creatives masculine", "Bundle with belt accessory for 18% higher cart value", "Trending sound on TikTok featuring cargo aesthetic — jump on it"] },
      { id: "p4", name: "Aurelia Silk Dress", cat: "Dresses", img: "👗", price: 179, revenue: 624000, orders: 3486, rating: 4.7, inventory: 189, growth: 35, desc: "Bias-cut pure silk midi dress with hand-rolled hem. Available in 8 luxe colorways.", amazonQ: "silk+midi+dress+bias+cut+luxury", reviews: [{ u: "Simran K.", r: 5, t: "Wore this to my wedding reception, perfection." }, { u: "Diya P.", r: 5, t: "Drape is otherworldly, feels so luxurious." }, { u: "Naina S.", r: 4, t: "Sizing runs a bit small, order up." }], monthly: [140,155,180,210,230,195,240,270,285,295,340,370], ai: ["Wedding season Apr–Jun spikes demand 3.1x — pre-build inventory now", "Instagram Stories testimonials outperform static posts by 67%", "Color 'Dusty Rose' has 4.9 avg rating — expand colorway"] },
      { id: "p5", name: "StreetChic Hoodie", cat: "Tops", img: "🧢", price: 69, revenue: 589000, orders: 8536, rating: 4.5, inventory: 840, growth: 12, desc: "400-GSM heavyweight French terry hoodie. Kangaroo pocket, ribbed cuffs, unisex fit.", amazonQ: "heavyweight+hoodie+french+terry+unisex", reviews: [{ u: "Ayush M.", r: 5, t: "Thick and cozy, exactly what I wanted." }, { u: "Sana R.", r: 5, t: "Oversized fit is so trendy right now." }, { u: "Krish V.", r: 4, t: "Great value, washes perfectly." }], monthly: [510,520,480,440,380,320,290,310,370,430,520,580], ai: ["Cold weather seasonal spike — push Ads from October", "UGC reposts increase click-through by 44%", "Black and Olive colorways account for 61% of sales"] },
    ],
    insights: [
      { type: "growth", icon: "📈", title: "Silk Dress up 35% MoM", body: "Aurelia Silk Dress is your fastest-growing SKU heading into wedding season." },
      { type: "segment", icon: "🎯", title: "Female 22–32 core buyer", body: "This segment contributes 72% of total GMV across all fashion categories." },
      { type: "retention", icon: "🔄", title: "58% returning revenue", body: "Style preference data enables 28% better personalization CTR." },
      { type: "alert", icon: "⚠️", title: "Silk Dress stock low", body: "Aurelia Silk Dress has 189 units. Wedding season demand may exhaust stock." },
    ],
    demographics: [18, 38, 29, 11, 4],
    demLabels: ["18–22", "23–32", "33–42", "43–52", "53+"],
  },
  homenest: {
    id: "homenest",
    name: "HomeNest Living",
    email: "homenest@demo.com",
    password: "demo123",
    tagline: "Home & Lifestyle Analytics Suite",
    accent: "#FFB347",
    accentDim: "#CC8822",
    accentGlow: "rgba(255,179,71,0.18)",
    bg: "#0C0A06",
    surface: "#17130A",
    surfaceAlt: "#201A10",
    border: "rgba(255,179,71,0.12)",
    logo: "🏡",
    kpis: { revenue: 2980000, orders: 15420, profit: 1043000, customers: 8740, conversion: 3.4, returning: 64, forecast: 3400000 },
    traffic: [35, 20, 18, 15, 12],
    trafficLabels: ["Organic", "Google Ads", "YouTube", "Pinterest", "Direct"],
    monthly: [188, 215, 240, 270, 295, 285, 310, 340, 360, 380, 440, 490],
    products: [
      { id: "p1", name: "BrewMaster Pro Coffee Maker", cat: "Kitchen", img: "☕", price: 189, revenue: 720000, orders: 3810, rating: 4.8, inventory: 285, growth: 28, desc: "12-cup programmable coffee maker with thermal carafe, bloom pre-infusion, and precision temperature control.", amazonQ: "programmable+coffee+maker+thermal+carafe+bloom", reviews: [{ u: "Supriya T.", r: 5, t: "Best coffee I've ever made at home." }, { u: "Rajesh M.", r: 5, t: "Thermal carafe keeps coffee hot for hours." }, { u: "Anjali B.", r: 4, t: "Easy to clean, brews perfectly consistently." }], monthly: [185,210,225,240,230,215,240,265,280,295,335,360], ai: ["Morning search intent peaks at 7–9 AM — schedule ads accordingly", "Espresso grinder bundle increases AOV by $45", "5-star review rate is 89% — activate review request emails"] },
      { id: "p2", name: "CloudFoam Office Chair", cat: "Furniture", img: "🪑", price: 349, revenue: 810000, orders: 2321, rating: 4.6, inventory: 142, growth: 20, desc: "Ergonomic mesh office chair with 4D armrests, lumbar support, and 8-hour comfort certification.", amazonQ: "ergonomic+office+chair+mesh+lumbar+4d+armrest", reviews: [{ u: "Manish K.", r: 5, t: "My back pain disappeared after using this." }, { u: "Preethi S.", r: 5, t: "Worth every rupee for home office setup." }, { u: "Tarun A.", r: 4, t: "Assembly was easy, chair is extremely sturdy." }], monthly: [110,125,140,155,165,150,165,185,200,210,245,270], ai: ["Work-from-home trend sustains demand — target IT professionals", "Pair with desk mat accessory for bundle upsell", "3-month post-purchase warranty reminder generates 12% accessory sales"] },
      { id: "p3", name: "ZenAir Purifier 500", cat: "Appliances", img: "🌬️", price: 229, revenue: 512000, orders: 2236, rating: 4.5, inventory: 198, growth: 33, desc: "HEPA H13 air purifier covering 500 sq ft. Removes 99.97% of particles, whisper-quiet at 22dB.", amazonQ: "hepa+air+purifier+500+sqft+quiet", reviews: [{ u: "Lakshmi P.", r: 5, t: "Air quality improved measurably, AQI dropped 60%." }, { u: "Nikhil R.", r: 4, t: "Near silent at night mode, very happy." }, { u: "Sonia G.", r: 5, t: "Perfect for our baby's room." }], monthly: [80,90,100,115,140,160,175,180,165,145,160,170], ai: ["High pollution cities (Delhi, Mumbai, Pune) drive 68% of sales", "Seasonal spike in Nov–Jan due to crop burning season — stock up Sep", "Filter replacement subscriptions could add $180 lifetime value per unit"] },
      { id: "p4", name: "LumeDesk Smart Lamp", cat: "Lighting", img: "💡", price: 79, revenue: 418000, orders: 5291, rating: 4.4, inventory: 467, growth: 16, desc: "Adjustable color temperature desk lamp with wireless charging pad and USB-C port. Touch dimmer.", amazonQ: "smart+desk+lamp+wireless+charging+color+temperature", reviews: [{ u: "Anil V.", r: 5, t: "Wireless charging is so convenient." }, { u: "Divya M.", r: 4, t: "Light quality is excellent for video calls." }, { u: "Rahul J.", r: 4, t: "Minimalist design looks great on my desk." }], monthly: [270,285,295,310,300,285,295,310,325,340,385,410], ai: ["Desk setup influencers drive 28% of referral traffic — partner more", "Students purchasing for study rooms — target college admission season", "Bundle with cable organizer for seamless desk setup upsell"] },
      { id: "p5", name: "AromaCore Diffuser", cat: "Wellness", img: "🕯️", price: 59, revenue: 520000, orders: 8814, rating: 4.6, inventory: 623, growth: 19, desc: "Ultrasonic aromatherapy diffuser with 400ml tank, 7 LED moods, and auto-shutoff. Whisper-quiet.", amazonQ: "ultrasonic+aromatherapy+diffuser+400ml+led", reviews: [{ u: "Meenakshi B.", r: 5, t: "My evening ritual now, love it." }, { u: "Akash T.", r: 5, t: "Gifted to mom, she absolutely loves it." }, { u: "Farah N.", r: 4, t: "Beautiful mist output, looks aesthetic." }], monthly: [450,460,440,420,390,360,350,375,410,450,510,560], ai: ["Gift purchase peaks at Diwali and Mother's Day — prep bundles", "Essential oil bundles convert at 44% when shown on product page", "Subscription model for oil refills could drive 22% more revenue"] },
    ],
    insights: [
      { type: "growth", icon: "📈", title: "Air Purifier up 33% MoM", body: "ZenAir Purifier sees record demand as AQI concerns rise across metro cities." },
      { type: "segment", icon: "🎯", title: "Home office buyers rising", body: "WFH professionals account for 41% of furniture and lighting purchases." },
      { type: "retention", icon: "🔄", title: "64% returning revenue", body: "HomeNest's highest retention among all 3 cohorts — loyalty program working." },
      { type: "alert", icon: "⚠️", title: "Chair inventory thinning", body: "CloudFoam Chair at 142 units. High velocity SKU — reorder this week." },
    ],
    demographics: [12, 31, 35, 17, 5],
    demLabels: ["18–25", "26–35", "36–45", "46–55", "56+"],
  },
};

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// ── HOOKS ─────────────────────────────────────────────────────────────────────
function useCounter(target, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return val;
}

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

// ── MINI COMPONENTS ────────────────────────────────────────────────────────────
function Sparkline({ data, accent, width = 120, height = 40 }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / (max - min || 1)) * (height - 4) - 2;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={width} height={height} style={{ overflow: "visible" }}>
      <polyline points={pts} fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={`0,${height} ${pts} ${width},${height}`} fill={`url(#sg)`} stroke="none" />
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function BarChart({ data, labels, accent, bg, surface }) {
  const max = Math.max(...data);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 120, padding: "0 4px" }}>
      {data.map((v, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%" }}>
          <div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>
            <div style={{
              width: "100%", background: accent,
              height: `${(v / max) * 100}%`,
              borderRadius: "4px 4px 0 0", minHeight: 4,
              opacity: 0.85,
              transition: "height 0.8s cubic-bezier(.22,1,.36,1)",
            }} />
          </div>
          <span style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", textAlign: "center", whiteSpace: "nowrap" }}>{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ data, labels, colors, size = 120 }) {
  const total = data.reduce((a, b) => a + b, 0);
  let cumulative = 0;
  const cx = size / 2, cy = size / 2, r = size / 2 - 8, inner = r * 0.55;
  const slices = data.map((v, i) => {
    const pct = v / total;
    const startAngle = cumulative * 2 * Math.PI - Math.PI / 2;
    cumulative += pct;
    const endAngle = cumulative * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const xi1 = cx + inner * Math.cos(startAngle);
    const yi1 = cy + inner * Math.sin(startAngle);
    const xi2 = cx + inner * Math.cos(endAngle);
    const yi2 = cy + inner * Math.sin(endAngle);
    const largeArc = pct > 0.5 ? 1 : 0;
    return { path: `M ${xi1} ${yi1} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} L ${xi2} ${yi2} A ${inner} ${inner} 0 ${largeArc} 0 ${xi1} ${yi1} Z`, color: colors[i], pct: Math.round(pct * 100) };
  });
  return (
    <svg width={size} height={size} style={{ overflow: "visible" }}>
      {slices.map((s, i) => <path key={i} d={s.path} fill={s.color} opacity={0.85} />)}
      <circle cx={cx} cy={cy} r={inner - 2} fill="rgba(0,0,0,0.4)" />
    </svg>
  );
}

function StarRating({ rating }) {
  return (
    <span style={{ color: "#FFB347", fontSize: 13 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
      <span style={{ color: "rgba(255,255,255,0.5)", marginLeft: 4, fontSize: 12 }}>{rating}</span>
    </span>
  );
}

function AnimatedNumber({ value, prefix = "", suffix = "", decimals = 0 }) {
  const [ref, inView] = useInView();
  const num = useCounter(inView ? value : 0);
  const display = decimals > 0 ? (num / Math.pow(10, decimals)).toFixed(decimals) : num.toLocaleString();
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

// ── LOGIN PAGE ────────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setError("");
    setTimeout(() => {
      const client = Object.values(CLIENTS).find(c => c.email === email.trim() && c.password === password);
      if (client) {
        onLogin(client);
      } else {
        setError("Invalid credentials. Use the demo accounts below.");
        setLoading(false);
      }
    }, 900);
  };

  const quickLogin = (c) => { setEmail(c.email); setPassword(c.password); };

  return (
    <div style={{
      minHeight: "100vh", background: "#07080F",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', system-ui, sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      {/* Animated bg orbs */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)", top: "-10%", left: "-10%", animation: "orb1 12s ease-in-out infinite alternate" }} />
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,107,157,0.05) 0%, transparent 70%)", bottom: "-5%", right: "-5%", animation: "orb2 15s ease-in-out infinite alternate" }} />
        <div style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,179,71,0.04) 0%, transparent 70%)", top: "40%", left: "60%", animation: "orb3 10s ease-in-out infinite alternate" }} />
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        @keyframes orb1 { from { transform: translate(0,0) scale(1); } to { transform: translate(60px,40px) scale(1.15); } }
        @keyframes orb2 { from { transform: translate(0,0); } to { transform: translate(-50px,30px); } }
        @keyframes orb3 { from { transform: translate(0,0); } to { transform: translate(30px,-40px); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse-ring { 0%,100% { box-shadow: 0 0 0 0px rgba(255,255,255,0.1); } 50% { box-shadow: 0 0 0 8px rgba(255,255,255,0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes shimmer { from { background-position: -200% 0; } to { background-position: 200% 0; } }
        input { background: rgba(255,255,255,0.05) !important; border: 1px solid rgba(255,255,255,0.1) !important; color: white !important; border-radius: 10px !important; padding: 12px 16px !important; font-size: 14px !important; outline: none !important; width: 100% !important; box-sizing: border-box !important; transition: border-color 0.2s !important; }
        input:focus { border-color: rgba(255,255,255,0.35) !important; }
        input::placeholder { color: rgba(255,255,255,0.3) !important; }
        * { box-sizing: border-box; }
      `}</style>

      <div style={{ width: "100%", maxWidth: 440, padding: "0 24px", position: "relative", zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40, animation: "fadeUp 0.6s ease both" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>◈</div>
          <h1 style={{ margin: 0, fontSize: 26, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "white", letterSpacing: "-0.5px" }}>DataPulse</h1>
          <p style={{ margin: "6px 0 0", fontSize: 13, color: "rgba(255,255,255,0.4)", letterSpacing: "0.5px", textTransform: "uppercase" }}>Enterprise Analytics Platform</p>
        </div>

        {/* Form card */}
        <div style={{
          background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20,
          padding: "32px 28px", animation: "fadeUp 0.6s ease 0.1s both",
        }}>
          <h2 style={{ margin: "0 0 24px", fontSize: 18, color: "white", fontWeight: 600 }}>Sign in to your workspace</h2>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 6, display: "block" }}>Email</label>
              <input type="email" placeholder="you@company.com" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
            </div>
            <div style={{ position: "relative" }}>
              <label style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 6, display: "block" }}>Password</label>
              <input type={showPass ? "text" : "password"} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
              <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 12, bottom: 13, background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 12, padding: 0 }}>{showPass ? "HIDE" : "SHOW"}</button>
            </div>
          </div>

          {error && <div style={{ marginTop: 12, padding: "10px 14px", background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.2)", borderRadius: 8, fontSize: 13, color: "#FF8080" }}>{error}</div>}

          <button onClick={handleLogin} disabled={loading} style={{
            width: "100%", marginTop: 20, padding: "13px", borderRadius: 10,
            background: loading ? "rgba(255,255,255,0.1)" : "white", border: "none",
            color: loading ? "rgba(255,255,255,0.5)" : "#111", fontWeight: 600, fontSize: 14,
            cursor: loading ? "default" : "pointer", transition: "all 0.2s",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            {loading ? (
              <><span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "inline-block" }} /> Authenticating...</>
            ) : "Access Dashboard →"}
          </button>
        </div>

        {/* Demo accounts */}
        <div style={{ marginTop: 24, animation: "fadeUp 0.6s ease 0.2s both" }}>
          <p style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 }}>Demo Workspaces</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {Object.values(CLIENTS).map(c => (
              <button key={c.id} onClick={() => quickLogin(c)} style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12, padding: "12px 16px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 12,
                transition: "all 0.2s", color: "white",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.borderColor = c.accent + "44"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}
              >
                <span style={{ width: 32, height: 32, borderRadius: 8, background: c.accentGlow, border: `1px solid ${c.accent}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{c.logo}</span>
                <div style={{ textAlign: "left", flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{c.email} · demo123</div>
                </div>
                <span style={{ fontSize: 12, color: c.accent }}>Use →</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── KPI CARD ──────────────────────────────────────────────────────────────────
function KPICard({ label, value, prefix = "", suffix = "", accent, surface, border, sub, sparkData }) {
  const [ref, inView] = useInView();
  const [animVal, setAnimVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1200, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setAnimVal(Math.round(e * value));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  const formatted = prefix + (animVal >= 1000000 ? (animVal / 1000000).toFixed(2) + "M" : animVal >= 1000 ? (animVal / 1000).toFixed(1) + "K" : animVal.toLocaleString()) + suffix;

  return (
    <div ref={ref} style={{
      background: surface, border: `1px solid ${border}`, borderRadius: 16,
      padding: "20px 22px", position: "relative", overflow: "hidden",
      transition: "transform 0.2s, box-shadow 0.2s",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 30px ${accent}22`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, background: `radial-gradient(circle, ${accent}15 0%, transparent 70%)` }} />
      <p style={{ margin: "0 0 8px", fontSize: 11, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.8px", fontWeight: 500 }}>{label}</p>
      <p style={{ margin: "0 0 4px", fontSize: 26, fontWeight: 700, color: "white", letterSpacing: "-0.5px", fontFamily: "'Space Grotesk', sans-serif" }}>{formatted}</p>
      {sub && <p style={{ margin: 0, fontSize: 12, color: accent }}>{sub}</p>}
      {sparkData && <div style={{ marginTop: 12 }}><Sparkline data={sparkData} accent={accent} width={110} height={32} /></div>}
    </div>
  );
}

// ── PRODUCT CARD ──────────────────────────────────────────────────────────────
function ProductCard({ product, accent, surface, border, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: surface, border: `1px solid ${border}`, borderRadius: 16,
      padding: 20, cursor: "pointer", transition: "all 0.25s",
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = accent + "55"; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,0.4)`; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = border; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ fontSize: 40, marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "center", height: 70, background: "rgba(255,255,255,0.04)", borderRadius: 12 }}>{product.img}</div>
      <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.8px", color: accent, fontWeight: 600 }}>{product.cat}</span>
      <h3 style={{ margin: "6px 0 4px", fontSize: 15, fontWeight: 600, color: "white", lineHeight: 1.3 }}>{product.name}</h3>
      <StarRating rating={product.rating} />
      <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Revenue</p>
          <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "white" }}>₹{(product.revenue / 100000).toFixed(1)}L</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Growth</p>
          <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#4ADE80" }}>+{product.growth}%</p>
        </div>
      </div>
      <div style={{ marginTop: 12 }}><Sparkline data={product.monthly} accent={accent} width="100%" height={36} /></div>
    </div>
  );
}

// ── PRODUCT DETAIL PAGE ───────────────────────────────────────────────────────
function ProductDetail({ product, client, onBack }) {
  const [tab, setTab] = useState("overview");
  const amazonUrl = `https://www.amazon.in/s?k=${product.amazonQ}`;

  return (
    <div style={{ animation: "fadeUp 0.4s ease both" }}>
      <button onClick={onBack} style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${client.border}`, borderRadius: 10, padding: "8px 16px", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 13, marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
        ← Back to Products
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
        <div style={{ background: client.surface, border: `1px solid ${client.border}`, borderRadius: 20, padding: 28 }}>
          <div style={{ fontSize: 64, textAlign: "center", marginBottom: 20, padding: 20, background: "rgba(255,255,255,0.04)", borderRadius: 14 }}>{product.img}</div>
          <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.8px", color: client.accent, fontWeight: 600 }}>{product.cat}</span>
          <h2 style={{ margin: "8px 0 10px", fontSize: 22, fontWeight: 700, color: "white", fontFamily: "'Space Grotesk', sans-serif" }}>{product.name}</h2>
          <p style={{ margin: "0 0 16px", fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>{product.desc}</p>
          <StarRating rating={product.rating} />
          <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[["Price", `₹${product.price}`], ["Orders", product.orders.toLocaleString()], ["Revenue", `₹${(product.revenue / 100000).toFixed(1)}L`], ["Inventory", product.inventory]].map(([k, v]) => (
              <div key={k} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "12px 14px" }}>
                <p style={{ margin: "0 0 4px", fontSize: 11, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{k}</p>
                <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "white" }}>{v}</p>
              </div>
            ))}
          </div>
          <a href={amazonUrl} target="_blank" rel="noopener noreferrer" style={{
            display: "block", textAlign: "center", marginTop: 20, padding: "13px", borderRadius: 10,
            background: "#FF9900", color: "#111", fontWeight: 700, fontSize: 14,
            textDecoration: "none", transition: "all 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "#FFB020"}
            onMouseLeave={e => e.currentTarget.style.background = "#FF9900"}
          >
            🛒 Buy on Amazon
          </a>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: client.surface, border: `1px solid ${client.border}`, borderRadius: 20, padding: 24 }}>
            <h3 style={{ margin: "0 0 16px", fontSize: 14, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.8px" }}>Monthly Sales Trend</h3>
            <BarChart data={product.monthly} labels={MONTH_LABELS} accent={client.accent} surface={client.surface} />
          </div>
          <div style={{ background: client.surface, border: `1px solid ${client.border}`, borderRadius: 20, padding: 24 }}>
            <h3 style={{ margin: "0 0 16px", fontSize: 14, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.8px" }}>🤖 AI Recommendations</h3>
            {product.ai.map((tip, i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: i < 2 ? 12 : 0, padding: "12px 14px", background: `${client.accent}0D`, border: `1px solid ${client.accent}22`, borderRadius: 10 }}>
                <span style={{ color: client.accent, fontSize: 16, flexShrink: 0 }}>✦</span>
                <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.5 }}>{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: client.surface, border: `1px solid ${client.border}`, borderRadius: 20, padding: 24 }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.8px" }}>Customer Reviews</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {product.reviews.map((rev, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: "16px 18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "white" }}>{rev.u}</span>
                <span style={{ color: "#FFB347", fontSize: 13 }}>{"★".repeat(rev.r)}</span>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.5, fontStyle: "italic" }}>"{rev.t}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── SIDEBAR ───────────────────────────────────────────────────────────────────
function Sidebar({ client, activeView, setView, onLogout }) {
  const navItems = [
    { id: "dashboard", icon: "◈", label: "Dashboard" },
    { id: "products", icon: "◉", label: "Products" },
    { id: "insights", icon: "◆", label: "AI Insights" },
    { id: "customers", icon: "◯", label: "Customers" },
    { id: "orders", icon: "▦", label: "Orders" },
  ];

  return (
    <div style={{
      width: 220, background: client.surface, borderRight: `1px solid ${client.border}`,
      display: "flex", flexDirection: "column", height: "100vh", position: "sticky", top: 0,
      flexShrink: 0,
    }}>
      <div style={{ padding: "24px 20px 20px", borderBottom: `1px solid ${client.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: client.accentGlow, border: `1px solid ${client.accent}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{client.logo}</div>
          <div>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "white", lineHeight: 1 }}>{client.name.split(" ").slice(0, 2).join(" ")}</p>
            <p style={{ margin: "3px 0 0", fontSize: 10, color: client.accent, textTransform: "uppercase", letterSpacing: "0.5px" }}>Analytics</p>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: "14px 12px" }}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => setView(item.id)} style={{
            width: "100%", display: "flex", alignItems: "center", gap: 10,
            padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer",
            background: activeView === item.id ? `${client.accent}18` : "transparent",
            color: activeView === item.id ? client.accent : "rgba(255,255,255,0.5)",
            fontSize: 14, fontWeight: activeView === item.id ? 600 : 400,
            marginBottom: 2, transition: "all 0.15s", textAlign: "left",
          }}
            onMouseEnter={e => { if (activeView !== item.id) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
            onMouseLeave={e => { if (activeView !== item.id) e.currentTarget.style.background = "transparent"; }}
          >
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            {item.label}
            {activeView === item.id && <span style={{ marginLeft: "auto", width: 4, height: 4, borderRadius: "50%", background: client.accent }} />}
          </button>
        ))}
      </nav>

      <div style={{ padding: "16px 12px", borderTop: `1px solid ${client.border}` }}>
        <button onClick={onLogout} style={{
          width: "100%", padding: "10px 12px", borderRadius: 10,
          background: "rgba(255,80,80,0.08)", border: "1px solid rgba(255,80,80,0.15)",
          color: "rgba(255,120,120,0.8)", fontSize: 13, cursor: "pointer",
          display: "flex", alignItems: "center", gap: 8,
        }}>⏻ Sign Out</button>
      </div>
    </div>
  );
}

// ── DASHBOARD VIEW ────────────────────────────────────────────────────────────
function DashboardView({ client }) {
  const { kpis, accent, surface, border, monthly, traffic, trafficLabels, demographics, demLabels } = client;
  const DONUT_COLORS = [accent, "#FF6B9D", "#FFB347", "#4ADE80", "#A78BFA"];

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 700, color: "white", fontFamily: "'Space Grotesk', sans-serif" }}>Overview Dashboard</h1>
        <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.4)" }}>{client.tagline} · May 2025</p>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        <KPICard label="Total Revenue" value={kpis.revenue} prefix="₹" accent={accent} surface={surface} border={border} sub={`↑ ${Math.round(kpis.revenue / 200000)}% MoM`} sparkData={monthly.slice(-6)} />
        <KPICard label="Total Orders" value={kpis.orders} accent={accent} surface={surface} border={border} sub="This month" sparkData={monthly.slice(-6).map(v => v * 12)} />
        <KPICard label="Net Profit" value={kpis.profit} prefix="₹" accent={accent} surface={surface} border={border} sub={`Margin ${Math.round(kpis.profit / kpis.revenue * 100)}%`} sparkData={monthly.slice(-6).map(v => v * 3)} />
        <KPICard label="Active Customers" value={kpis.customers} accent={accent} surface={surface} border={border} sub={`${kpis.returning}% returning`} sparkData={monthly.slice(-6).map(v => v * 8)} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* Monthly Revenue Chart */}
        <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 20, padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "white" }}>Monthly Revenue</h3>
            <span style={{ fontSize: 12, color: accent, background: `${accent}15`, padding: "4px 10px", borderRadius: 20, border: `1px solid ${accent}30` }}>FY 2025</span>
          </div>
          <BarChart data={monthly} labels={MONTH_LABELS} accent={accent} />
          <div style={{ marginTop: 12, display: "flex", gap: 20 }}>
            <div><p style={{ margin: "0 0 2px", fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Forecast (Next Mo)</p><p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: accent }}>₹{(kpis.forecast / 100000).toFixed(1)}L</p></div>
            <div><p style={{ margin: "0 0 2px", fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Conversion Rate</p><p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#4ADE80" }}>{kpis.conversion}%</p></div>
          </div>
        </div>

        {/* Traffic Sources */}
        <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 20, padding: 24 }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 600, color: "white" }}>Traffic Sources</h3>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <DonutChart data={traffic} labels={trafficLabels} colors={DONUT_COLORS} size={130} />
          </div>
          {traffic.map((v, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: DONUT_COLORS[i], flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: 12, color: "rgba(255,255,255,0.65)" }}>{trafficLabels[i]}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: "white" }}>{v}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Demographics + metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 20, padding: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: "white" }}>Age Demographics</h3>
          {demographics.map((v, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{demLabels[i]}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: accent }}>{v}%</span>
              </div>
              <div style={{ height: 5, background: "rgba(255,255,255,0.08)", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${v}%`, background: accent, borderRadius: 4, transition: "width 1s ease", opacity: 0.8 }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 20, padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "white" }}>Key Metrics</h3>
          {[
            ["Conversion Rate", `${kpis.conversion}%`, "🎯"],
            ["Returning Customers", `${kpis.returning}%`, "🔄"],
            ["Refund Rate", "2.3%", "↩️"],
            ["Cart Abandonment", "68%", "🛒"],
          ].map(([k, v, icon]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: "rgba(255,255,255,0.04)", borderRadius: 10 }}>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>{icon} {k}</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>{v}</span>
            </div>
          ))}
        </div>

        <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 20, padding: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: "white" }}>Recent Activity</h3>
          {[
            { action: "New order", detail: "#ORD-8821", time: "2m ago", color: "#4ADE80" },
            { action: "Review posted", detail: "5★ – Excellent!", time: "12m ago", color: accent },
            { action: "Low inventory", detail: "Reorder alert", time: "1h ago", color: "#FF8080" },
            { action: "Refund issued", detail: "#ORD-8799", time: "2h ago", color: "#FFB347" },
            { action: "New customer", detail: "Mumbai segment", time: "3h ago", color: "#A78BFA" },
          ].map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: i < 4 ? 12 : 0 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: a.color, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>{a.action} </span>
                <span style={{ fontSize: 12, color: a.color }}>{a.detail}</span>
              </div>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── AI INSIGHTS VIEW ──────────────────────────────────────────────────────────
function InsightsView({ client }) {
  const { insights, accent, surface, border } = client;
  const typeColors = { growth: "#4ADE80", segment: accent, retention: "#A78BFA", alert: "#FF8080" };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 700, color: "white", fontFamily: "'Space Grotesk', sans-serif" }}>AI Insights</h1>
        <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.4)" }}>Powered by DataPulse Intelligence Engine · Updated live</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        {insights.map((ins, i) => (
          <div key={i} style={{
            background: surface, border: `1px solid ${typeColors[ins.type]}33`,
            borderRadius: 20, padding: 24, animation: `fadeUp 0.5s ease ${i * 0.1}s both`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <span style={{ fontSize: 28 }}>{ins.icon}</span>
              <div>
                <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.8px", color: typeColors[ins.type], fontWeight: 600 }}>{ins.type}</span>
                <h3 style={{ margin: "4px 0 0", fontSize: 16, fontWeight: 700, color: "white" }}>{ins.title}</h3>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>{ins.body}</p>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 20, padding: 24, marginBottom: 16 }}>
        <h3 style={{ margin: "0 0 18px", fontSize: 15, fontWeight: 600, color: "white" }}>📊 Performance Summary</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {[
            { label: "Revenue Growth", value: "+24.3%", color: "#4ADE80" },
            { label: "Avg Order Value", value: "₹1,842", color: accent },
            { label: "Customer LTV", value: "₹8,420", color: "#A78BFA" },
            { label: "NPS Score", value: "78/100", color: "#FFB347" },
          ].map(m => (
            <div key={m.label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: "16px 18px" }}>
              <p style={{ margin: "0 0 6px", fontSize: 11, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{m.label}</p>
              <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: m.color, fontFamily: "'Space Grotesk', sans-serif" }}>{m.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 20, padding: 24 }}>
        <h3 style={{ margin: "0 0 18px", fontSize: 15, fontWeight: 600, color: "white" }}>🎯 Marketing Recommendations</h3>
        {[
          "Launch retargeting campaigns for cart abandoners — 68% abandon rate is above industry avg.",
          "Schedule promotional emails on Tuesday 10 AM — highest open rate window for your segment.",
          "Invest in Pinterest ads — 18% traffic share with highest purchase intent in home/fashion.",
          "Create 'bundle' product listings — data shows 31% higher AOV when bundles are featured.",
          "Activate post-purchase review requests 7 days after delivery for maximum response rate.",
        ].map((rec, i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: "12px 14px", background: `${accent}09`, borderRadius: 10, marginBottom: i < 4 ? 10 : 0 }}>
            <span style={{ color: accent, fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
            <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>{rec}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── CUSTOMERS VIEW ────────────────────────────────────────────────────────────
function CustomersView({ client }) {
  const { accent, surface, border, kpis } = client;
  const CUSTOMERS = [
    { name: "Ananya Sharma", city: "Mumbai", orders: 12, value: 24800, segment: "VIP" },
    { name: "Rajesh Patel", city: "Ahmedabad", orders: 9, value: 18200, segment: "Loyal" },
    { name: "Priya Nair", city: "Bengaluru", orders: 15, value: 31500, segment: "VIP" },
    { name: "Vikram Singh", city: "Delhi", orders: 7, value: 14600, segment: "Loyal" },
    { name: "Meera Joshi", city: "Pune", orders: 11, value: 22100, segment: "Loyal" },
    { name: "Arjun Kumar", city: "Chennai", orders: 5, value: 10400, segment: "Regular" },
    { name: "Sneha Reddy", city: "Hyderabad", orders: 8, value: 16800, segment: "Loyal" },
    { name: "Kavya Menon", city: "Kochi", orders: 3, value: 6200, segment: "New" },
  ];
  const segColors = { VIP: "#FFB347", Loyal: accent, Regular: "#4ADE80", New: "#A78BFA" };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 700, color: "white", fontFamily: "'Space Grotesk', sans-serif" }}>Customers</h1>
        <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.4)" }}>{kpis.customers.toLocaleString()} active customers this month</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        {[["VIP", "312", "#FFB347"], ["Loyal", "2,840", accent], ["Regular", "4,120", "#4ADE80"], ["New", "1,938", "#A78BFA"]].map(([seg, count, color]) => (
          <div key={seg} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 14, padding: "18px 20px" }}>
            <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.8px", color, fontWeight: 600 }}>{seg}</span>
            <p style={{ margin: "8px 0 0", fontSize: 28, fontWeight: 700, color: "white", fontFamily: "'Space Grotesk', sans-serif" }}>{count}</p>
          </div>
        ))}
      </div>

      <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 20, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${border}` }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "white" }}>Top Customers</h3>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "rgba(255,255,255,0.03)" }}>
              {["Customer", "City", "Orders", "Lifetime Value", "Segment"].map(h => (
                <th key={h} style={{ padding: "12px 20px", textAlign: "left", fontSize: 11, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CUSTOMERS.map((c, i) => (
              <tr key={i} style={{ borderTop: `1px solid rgba(255,255,255,0.04)`, transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "14px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${accent}22`, border: `1px solid ${accent}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: accent }}>{c.name.split(" ").map(n => n[0]).join("")}</div>
                    <span style={{ fontSize: 14, color: "white", fontWeight: 500 }}>{c.name}</span>
                  </div>
                </td>
                <td style={{ padding: "14px 20px", fontSize: 13, color: "rgba(255,255,255,0.5)" }}>{c.city}</td>
                <td style={{ padding: "14px 20px", fontSize: 14, color: "white", fontWeight: 500 }}>{c.orders}</td>
                <td style={{ padding: "14px 20px", fontSize: 14, color: "white", fontWeight: 600 }}>₹{c.value.toLocaleString()}</td>
                <td style={{ padding: "14px 20px" }}>
                  <span style={{ fontSize: 11, padding: "4px 10px", borderRadius: 20, background: `${segColors[c.segment]}18`, color: segColors[c.segment], fontWeight: 600, border: `1px solid ${segColors[c.segment]}33` }}>{c.segment}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── ORDERS VIEW ───────────────────────────────────────────────────────────────
function OrdersView({ client }) {
  const { accent, surface, border } = client;
  const ORDERS = [
    { id: "#ORD-8821", product: client.products[0].name, customer: "Ananya S.", city: "Mumbai", amount: client.products[0].price, status: "Delivered", date: "22 May" },
    { id: "#ORD-8820", product: client.products[2].name, customer: "Rajesh P.", city: "Ahmedabad", amount: client.products[2].price, status: "Shipped", date: "21 May" },
    { id: "#ORD-8819", product: client.products[1].name, customer: "Priya N.", city: "Bengaluru", amount: client.products[1].price, status: "Processing", date: "21 May" },
    { id: "#ORD-8818", product: client.products[4].name, customer: "Vikram S.", city: "Delhi", amount: client.products[4].price, status: "Delivered", date: "20 May" },
    { id: "#ORD-8817", product: client.products[3].name, customer: "Meera J.", city: "Pune", amount: client.products[3].price, status: "Delivered", date: "20 May" },
    { id: "#ORD-8816", product: client.products[0].name, customer: "Arjun K.", city: "Chennai", amount: client.products[0].price, status: "Refunded", date: "19 May" },
    { id: "#ORD-8815", product: client.products[2].name, customer: "Sneha R.", city: "Hyderabad", amount: client.products[2].price, status: "Shipped", date: "19 May" },
    { id: "#ORD-8814", product: client.products[1].name, customer: "Kavya M.", city: "Kochi", amount: client.products[1].price, status: "Processing", date: "18 May" },
  ];
  const statusColors = { Delivered: "#4ADE80", Shipped: accent, Processing: "#FFB347", Refunded: "#FF8080" };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 700, color: "white", fontFamily: "'Space Grotesk', sans-serif" }}>Recent Orders</h1>
        <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.4)" }}>Last 7 days · {ORDERS.length} orders shown</p>
      </div>

      <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 20, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "rgba(255,255,255,0.03)" }}>
              {["Order ID", "Product", "Customer", "City", "Amount", "Status", "Date"].map(h => (
                <th key={h} style={{ padding: "14px 18px", textAlign: "left", fontSize: 11, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ORDERS.map((o, i) => (
              <tr key={i} style={{ borderTop: `1px solid rgba(255,255,255,0.04)`, transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "13px 18px", fontSize: 13, fontFamily: "monospace", color: accent }}>{o.id}</td>
                <td style={{ padding: "13px 18px", fontSize: 13, color: "rgba(255,255,255,0.8)", maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{o.product}</td>
                <td style={{ padding: "13px 18px", fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{o.customer}</td>
                <td style={{ padding: "13px 18px", fontSize: 13, color: "rgba(255,255,255,0.5)" }}>{o.city}</td>
                <td style={{ padding: "13px 18px", fontSize: 14, fontWeight: 700, color: "white" }}>₹{o.amount}</td>
                <td style={{ padding: "13px 18px" }}>
                  <span style={{ fontSize: 11, padding: "4px 10px", borderRadius: 20, background: `${statusColors[o.status]}18`, color: statusColors[o.status], fontWeight: 600, border: `1px solid ${statusColors[o.status]}33` }}>{o.status}</span>
                </td>
                <td style={{ padding: "13px 18px", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{o.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── PRODUCTS VIEW ─────────────────────────────────────────────────────────────
function ProductsView({ client }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (selectedProduct) {
    return <ProductDetail product={selectedProduct} client={client} onBack={() => setSelectedProduct(null)} />;
  }

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 700, color: "white", fontFamily: "'Space Grotesk', sans-serif" }}>Product Catalogue</h1>
        <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.4)" }}>{client.products.length} products · Click any card for detailed analytics</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
        {client.products.map(p => (
          <ProductCard key={p.id} product={p} accent={client.accent} surface={client.surface} border={client.border} onClick={() => setSelectedProduct(p)} />
        ))}
      </div>
    </div>
  );
}

// ── MAIN DASHBOARD LAYOUT ─────────────────────────────────────────────────────
function Dashboard({ client, onLogout }) {
  const [activeView, setActiveView] = useState("dashboard");

  const views = {
    dashboard: <DashboardView client={client} />,
    products: <ProductsView client={client} />,
    insights: <InsightsView client={client} />,
    customers: <CustomersView client={client} />,
    orders: <OrdersView client={client} />,
  };

  return (
    <div style={{
      display: "flex", minHeight: "100vh", background: client.bg,
      fontFamily: "'DM Sans', system-ui, sans-serif", color: "white",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
      `}</style>
      <Sidebar client={client} activeView={activeView} setView={setActiveView} onLogout={onLogout} />
      <main style={{ flex: 1, overflowY: "auto", padding: "32px 36px" }}>
        <div style={{ maxWidth: 1400 }}>
          {views[activeView]}
        </div>
      </main>
    </div>
  );
}

// ── APP ROOT ──────────────────────────────────────────────────────────────────
export default function App() {
  const [client, setClient] = useState(null);

  if (!client) return <LoginPage onLogin={setClient} />;
  return <Dashboard client={client} onLogout={() => setClient(null)} />;
}
