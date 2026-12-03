export type BlogSectionBlock = {
  id: string;
  heading: string;
  summary: string;
  paragraphs: string[];
  highlightStat?: {
    value: string;
    label: string;
  };
  keyPoints: string[];
};

export type InteractiveTabItem = {
  id: string;
  label: string;
  tag: string;
  title: string;
  description: string;
  metrics: { label: string; value: string }[];
  recommendedTreatmentId: string;
};

export type ChecklistItem = {
  id: string;
  phase: "Before Session" | "After Session";
  text: string;
  detail: string;
};

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  publishedAt: string;
  image: string;
  alt: string;
  author: {
    name: string;
    role: string;
  };
  excerpt: string;
  interactiveTitle: string;
  interactiveSubtitle: string;
  interactiveTabs: InteractiveTabItem[];
  sections: BlogSectionBlock[];
  checklist: ChecklistItem[];
  faqs: { question: string; answer: string }[];
  recommendedTreatmentIds: string[];
};

export const blogs: BlogPost[] = [
  {
    id: 1,
    slug: "5-benefits-of-regular-spa-treatment",
    title: "5 Benefits of Regular Spa Treatment for Your Health",
    subtitle:
      "How consistent bodywork, unhurried stillness, and botanical care build long-term resilience for body and mind.",
    category: "Holistic Wellness",
    readTime: "6 min read",
    publishedAt: "December 2026",
    image: "/retreat/massage.webp",
    alt: "Guest receiving a soothing therapeutic spa massage session",
    author: {
      name: "Allen Wellness Care Team",
      role: "Senior Spa Therapists · Swaraj Round",
    },
    excerpt:
      "Regular spa rituals do far more than offer a single afternoon of calm—they recalibrate your nervous system, boost circulation, ease chronic tension, and deepen sleep.",
    interactiveTitle: "Explore Your Ideal Spa Rhythm",
    interactiveSubtitle:
      "Select a cadence below to see how regular visits compound physical and mental health benefits.",
    interactiveTabs: [
      {
        id: "weekly",
        label: "Weekly Reset",
        tag: "High Stress / Desk Work",
        title: "Continuous Cortisol & Posture Management",
        description:
          "Ideal if you spend long hours at a desk or carry persistent shoulder and neck stiffness. Short, consistent gentle sessions stop tension from hardening into chronic knots.",
        metrics: [
          { label: "Recommended Cadence", value: "Every 7–10 days" },
          { label: "Primary Focus", value: "Neck, shoulders & nervous system" },
          { label: "Ideal Session", value: "Normal Massage (₹1,000)" },
        ],
        recommendedTreatmentId: "normal-massage",
      },
      {
        id: "biweekly",
        label: "Bi-Weekly Recovery",
        tag: "Active & Muscular Relief",
        title: "Deep Myofascial Release & Mobility",
        description:
          "Designed for active lifestyles or accumulated muscular fatigue. Two visits a month allow therapists to work progressively deeper into tight fascia without overworking tissue.",
        metrics: [
          { label: "Recommended Cadence", value: "Every 14 days" },
          { label: "Primary Focus", value: "Upper back, lumbar & mobility" },
          { label: "Ideal Session", value: "Deep Tissue Massage (₹1,500)" },
        ],
        recommendedTreatmentId: "deep-tissue",
      },
      {
        id: "monthly",
        label: "Monthly Renewal",
        tag: "Full Body & Skin Ritual",
        title: "Complete Exfoliation & Sensory Immersion",
        description:
          "A restorative monthly pause combining botanical skin exfoliation and warm oil bodywork—or synchronized four-hand strokes—to reset circulation and skin radiance.",
        metrics: [
          { label: "Recommended Cadence", value: "Once a month" },
          { label: "Primary Focus", value: "Full-body circulation & skin" },
          { label: "Ideal Session", value: "Scrub & Oil Massage (₹2,500)" },
        ],
        recommendedTreatmentId: "scrub-and-oil",
      },
    ],
    sections: [
      {
        id: "nervous-system-reset",
        heading: "1. Nervous System Reset & Lower Stress Hormones",
        summary:
          "Slow, intentional touch shifts your body out of fight-or-flight and into parasympathetic recovery.",
        paragraphs: [
          "Modern schedules keep the sympathetic nervous system switched on for hours at a time. Even after work ends, elevated cortisol and shallow breathing linger, leaving your shoulders raised and your jaw tight.",
          "During an unhurried spa session, slow rhythmic strokes signal safety to mechanoreceptors beneath the skin. Heart rate variability improves, breathing naturally deepens into the diaphragm, and stress hormone levels begin to settle within the first twenty minutes.",
        ],
        highlightStat: {
          value: "20 min",
          label: "Average time for slow bodywork to cue deep parasympathetic calm",
        },
        keyPoints: [
          "Reduces physical symptoms of mental fatigue such as tension headaches",
          "Encourages slower, deeper nasal breathing throughout the session",
          "Builds a repeatable sensory cue that helps your body unwind faster each visit",
        ],
      },
      {
        id: "circulation-lymphatic",
        heading: "2. Stronger Blood Flow & Lymphatic Drainage",
        summary:
          "Warm oil bodywork gently sweeps stagnant fluid and delivers oxygen-rich blood to tired tissue.",
        paragraphs: [
          "Long periods of sitting or standing slow venous return and lymphatic movement, often leaving legs heavy and extremities sluggish. Targeted massage glides follow natural muscular and lymphatic pathways back toward the heart.",
          "Paired with warm botanical oils or an exfoliating body scrub, surface microcirculation brightens skin tone while deeper compression nourishes muscle fibers and clears metabolic waste.",
        ],
        keyPoints: [
          "Supports natural detoxification through gentle lymphatic movement",
          "Reduces mild fluid retention and heaviness in calves and ankles",
          "Leaves skin visibly warmer, supple, and nourished after warm oil care",
        ],
      },
      {
        id: "muscular-posture",
        heading: "3. Relief from Chronic Stiffness & Desk Posture",
        summary:
          "Consistent sessions soften adhesions before they restrict shoulder and spine mobility.",
        paragraphs: [
          "A single massage provides welcome relief, yet muscles quickly revert to familiar postural habits if weeks pass between visits. Regular sessions create cumulative progress—each appointment starts from a looser baseline than the last.",
          "At Allen Wellness Care, therapists check in on pressure preferences continuously, combining broader warming strokes with focused thumb and forearm release along the trapezius, rhomboids, and lower back.",
        ],
        keyPoints: [
          "Restores comfortable neck rotation and upright shoulder alignment",
          "Prevents minor stiffness from escalating into persistent knots",
          "Tailored pressure lets you choose gentle comfort or firmer deep-tissue work",
        ],
      },
      {
        id: "restorative-sleep",
        heading: "4. Deeper, More Restorative Sleep Quality",
        summary:
          "Evening calm arrives naturally when physical tension and racing thoughts are quieted together.",
        paragraphs: [
          "Quality sleep depends on your body’s ability to drop core tension and quiet mental chatter at night. Guests frequently notice that the night following a spa ritual brings noticeably deeper, uninterrupted rest.",
          "By scheduling treatments regularly—especially late afternoon sessions—you reinforce healthier circadian winding-down patterns that carry through the rest of the week.",
        ],
        keyPoints: [
          "Helps calm restless legs and nighttime shoulder discomfort",
          "Supports serotonin and melatonin pathways linked to calm touch",
          "Pairs naturally with warm herbal tea and screen-free evenings",
        ],
      },
      {
        id: "emotional-continuity",
        heading: "5. Mindful Continuity & Emotional Clarity",
        summary:
          "Treating wellness as an ongoing rhythm creates protected space to check in with yourself.",
        paragraphs: [
          "When self-care is reserved only for moments of burnout, recovery takes much longer. Putting a regular appointment on your calendar transforms wellness from an emergency repair into quiet maintenance.",
          "Stepping into a calm, sunlit treatment room away from notifications gives your mind uninterrupted room to process, pause, and return to daily life with steadier focus.",
        ],
        keyPoints: [
          "Creates an intentional pause away from phones and constant urgency",
          "Improves day-to-day mood stability and emotional patience",
          "Makes it easier to notice early signs of fatigue before burnout sets in",
        ],
      },
    ],
    checklist: [
      {
        id: "b1-c1",
        phase: "Before Session",
        text: "Arrive 10–15 minutes early to settle in",
        detail: "Transitioning without rushing lets your heart rate slow before touching the treatment table.",
      },
      {
        id: "b1-c2",
        phase: "Before Session",
        text: "Avoid heavy meals 60 minutes prior",
        detail: "Light snacks or herbal tea keep you comfortable while lying face down.",
      },
      {
        id: "b1-c3",
        phase: "Before Session",
        text: "Share pressure & focus preferences",
        detail: "Let your therapist know which areas feel tight and whether you prefer gentle or firm strokes.",
      },
      {
        id: "b1-c4",
        phase: "After Session",
        text: "Drink warm water or herbal infusion",
        detail: "Hydration helps flush released metabolic byproducts and keeps fascia supple.",
      },
      {
        id: "b1-c5",
        phase: "After Session",
        text: "Keep the rest of the evening unhurried",
        detail: "Avoid intense workouts right away so your nervous system holds onto the calm.",
      },
    ],
    faqs: [
      {
        question: "How often should I book a spa treatment for noticeable health benefits?",
        answer:
          "Most guests notice steady improvements in posture, stress resilience, and sleep quality with a session every two to four weeks. If you are working through acute shoulder or back tension, starting weekly for two or three visits helps reset the baseline faster.",
      },
      {
        question: "Which treatment is best if it is my first time visiting regularly?",
        answer:
          "Our Normal Massage (₹1,000) is an ideal starting point—slow, gentle strokes help your body get comfortable with the ritual before deciding if you want firmer Deep Tissue work on future visits.",
      },
    ],
    recommendedTreatmentIds: ["normal-massage", "scrub-and-oil"],
  },
  {
    id: 2,
    slug: "how-aromatherapy-helps-reduce-stress-and-anxiety",
    title: "How Aromatherapy Helps Reduce Stress and Anxiety",
    subtitle:
      "Inside the biology of botanical scent, slow breathing, and warm oil rituals that quiet an overactive mind.",
    category: "Botanical Therapy",
    readTime: "5 min read",
    publishedAt: "December 2026",
    image: "/retreat/aroma.webp",
    alt: "Relaxation with pure botanical essential oils and gentle touch",
    author: {
      name: "Allen Wellness Care Team",
      role: "Aromatherapy & Body Care Specialists",
    },
    excerpt:
      "Pure botanical essential oils speak directly to the brain’s emotional center. Combined with mindful breathing and warm massage, aromatherapy softens anxiety in minutes.",
    interactiveTitle: "Interactive Botanical Oil Guide",
    interactiveSubtitle:
      "Tap each botanical profile to inspect its aroma character, calming mechanism, and ideal Allen Wellness pairing.",
    interactiveTabs: [
      {
        id: "vetiver",
        label: "Vetiver & Earth",
        tag: "Grounding & Deep Calm",
        title: "Earthy Root Stillness for Overthinking",
        description:
          "Distilled from deep-growing vetiver roots, this warm, smoky botanical slows racing thoughts and creates an immediate sense of physical groundedness.",
        metrics: [
          { label: "Aroma Profile", value: "Warm, earthy, woody" },
          { label: "Best For", value: "Restlessness & mental overload" },
          { label: "Suggested Pairing", value: "Four-Hand Butterfly Massage" },
        ],
        recommendedTreatmentId: "butterfly-massage",
      },
      {
        id: "lavender",
        label: "Wild Lavender",
        tag: "Nervous System Soother",
        title: "Gentle Floral Softening for Sleep & Ease",
        description:
          "Rich in natural linalool, pure lavender calms autonomic arousal without grogginess—ideal when stress shows up as tight breathing or poor sleep.",
        metrics: [
          { label: "Aroma Profile", value: "Soft herbaceous floral" },
          { label: "Best For", value: "Evening wind-down & anxiety" },
          { label: "Suggested Pairing", value: "Normal Massage (₹1,000)" },
        ],
        recommendedTreatmentId: "normal-massage",
      },
      {
        id: "sandalwood",
        label: "Warm Sandalwood",
        tag: "Meditative Clarity",
        title: "Velvety Wood Notes for Quiet Focus",
        description:
          "Creamy sandalwood oil anchors slow breathwork and leaves skin deeply hydrated when blended into a warm body oil massage after exfoliation.",
        metrics: [
          { label: "Aroma Profile", value: "Creamy, sweet resinous wood" },
          { label: "Best For", value: "Emotional balance & skin care" },
          { label: "Suggested Pairing", value: "Scrub & Oil Massage (₹2,500)" },
        ],
        recommendedTreatmentId: "scrub-and-oil",
      },
    ],
    sections: [
      {
        id: "olfactory-pathway",
        heading: "1. Why Scent Reaches Your Emotions Faster Than Thought",
        summary:
          "Olfactory signals travel directly to the amygdala and hippocampus without passing through analytical filters.",
        paragraphs: [
          "Unlike sight or sound, which route through higher cognitive centers before triggering a reaction, aroma molecules bind to olfactory receptors and send signals straight to the limbic system—the brain’s hub for emotion, memory, and stress regulation.",
          "That is why a single breath of warm botanical oil can soften shoulder tension before you consciously tell yourself to relax.",
        ],
        highlightStat: {
          value: "< 2 sec",
          label: "Time from inhalation to limbic nervous system response",
        },
        keyPoints: [
          "Bypasses mental over-analysis to initiate immediate calm",
          "Supports slower heart rate when paired with warm ambient lighting",
          "Creates a positive sensory anchor you can recall outside the spa",
        ],
      },
      {
        id: "touch-plus-aroma",
        heading: "2. The Synergy of Warm Oil & Rhythmic Touch",
        summary:
          "Botanical oils work through both inhalation and gentle skin absorption during unhurried bodywork.",
        paragraphs: [
          "Diffusing essential oil in a room is soothing, yet blending diluted botanical extracts into warm carrier oil amplifies the effect. Warmed oil glides effortlessly across the skin, eliminating friction and inviting longer, uninterrupted strokes.",
          "As body heat gently releases aroma throughout the session, every exhale releases muscular guarding while skin drinks in nourishing lipids.",
        ],
        keyPoints: [
          "Warm carrier oils keep muscles pliable and responsive",
          "Continuous gentle scent deepens relaxation between strokes",
          "Nourishes dry skin without synthetic fragrance irritation",
        ],
      },
      {
        id: "breathing-cadence",
        heading: "3. Pairing Aromatherapy with Intentional Breath",
        summary:
          "Three slow exhales at the start of a treatment dramatically heighten the calming effect.",
        paragraphs: [
          "When anxiety builds, breathing becomes short and high in the chest. At the start of your session, taking three slow inhales through the nose and longer, softer exhales activates the vagus nerve.",
          "Use the simple cadence below right before your appointment—or anytime your workday feels overwhelming.",
        ],
        keyPoints: [
          "Longer exhales signal your vagus nerve to lower heart rate",
          "Helps your mind arrive fully in the treatment room",
          "Prevents shallow breath-holding during firmer pressure points",
        ],
      },
    ],
    checklist: [
      {
        id: "b2-c1",
        phase: "Before Session",
        text: "Skip strong perfumes or colognes",
        detail: "Arriving scent-free lets pure botanical oils work without competing artificial fragrances.",
      },
      {
        id: "b2-c2",
        phase: "Before Session",
        text: "Mention any scent or skin sensitivities",
        detail: "Our therapists adjust essential oil dilutions or use pure unscented carrier oil whenever preferred.",
      },
      {
        id: "b2-c3",
        phase: "After Session",
        text: "Wait a few hours before showering",
        detail: "Allowing warm botanical oils to absorb fully extends both skin softness and aromatic calm.",
      },
      {
        id: "b2-c4",
        phase: "After Session",
        text: "Take three quiet breaths before checking your phone",
        detail: "Preserve the sensory stillness for a few extra minutes after stepping outside.",
      },
    ],
    faqs: [
      {
        question: "Are natural essential oils safe for sensitive skin?",
        answer:
          "Yes—pure essential oils are always properly diluted into gentle, dermatologically tested botanical carrier oils. Let your therapist know if you have extra-sensitive skin so we can tailor the blend.",
      },
      {
        question: "Can I combine aromatherapy oil care with a gentle or firm massage?",
        answer:
          "Yes! Our Normal Massage, Four-Hand Butterfly Massage, and Scrub & Oil Massage all integrate warm botanical oil rituals tailored to your comfort.",
      },
    ],
    recommendedTreatmentIds: ["normal-massage", "butterfly-massage"],
  },
  {
    id: 3,
    slug: "how-therapeutic-massage-relieves-muscle-tension",
    title: "How Therapeutic Massage Relieves Deep Muscle Tension and Stress",
    subtitle:
      "From gentle relaxation strokes to firm deep-tissue release—discover how skilled hands restore comfort, posture, and effortless movement.",
    category: "Massage Therapy",
    readTime: "7 min read",
    publishedAt: "December 2026",
    image: "/retreat/blog-massage.jpg",
    alt: "Female spa therapist gently massaging a relaxed male guest's shoulders and upper back",
    author: {
      name: "Allen Wellness Care Team",
      role: "Therapeutic Bodywork Practitioners",
    },
    excerpt:
      "Whether tightness sits in your shoulders from desk hours or deep in your lower back, targeted therapeutic massage restores blood flow, releases fascia, and calms the nervous system.",
    interactiveTitle: "Interactive Massage & Pressure Matcher",
    interactiveSubtitle:
      "Choose how your body feels today to compare stroke style, pressure intensity, and the best Allen Wellness massage.",
    interactiveTabs: [
      {
        id: "gentle",
        label: "Gentle Unwind",
        tag: "Light–Medium Pressure",
        title: "Slow, Flowing Strokes for Whole-Body Ease",
        description:
          "Long, continuous gliding strokes soothe surface tension, quiet mental fatigue, and help first-time guests relax completely without soreness.",
        metrics: [
          { label: "Pressure Level", value: "Gentle & rhythmic" },
          { label: "Best Areas", value: "Full body, neck & shoulders" },
          { label: "Allen Ritual", value: "Normal Massage (₹1,000)" },
        ],
        recommendedTreatmentId: "normal-massage",
      },
      {
        id: "deep-tissue",
        label: "Firm Release",
        tag: "Focused Deep Pressure",
        title: "Targeted Myofascial Work for Stubborn Knots",
        description:
          "Slow, deliberate pressure reaches deeper muscle layers along the upper back, shoulder blades, and lumbar spine to break up chronic adhesions.",
        metrics: [
          { label: "Pressure Level", value: "Firm & focused" },
          { label: "Best Areas", value: "Upper back, traps & lower back" },
          { label: "Allen Ritual", value: "Deep Tissue Massage (₹1,500)" },
        ],
        recommendedTreatmentId: "deep-tissue",
      },
      {
        id: "four-hand",
        label: "Four-Hand Sync",
        tag: "Two Women Therapists",
        title: "Mirrored Bilateral Flow for Deep Sensory Calm",
        description:
          "Two women therapists move in synchronized symmetry from both sides, calming the brain’s tracking reflex so muscles release twice as smoothly.",
        metrics: [
          { label: "Pressure Level", value: "Balanced & enveloping" },
          { label: "Best Areas", value: "Shoulders, spine & full body" },
          { label: "Allen Ritual", value: "Four-Hand Butterfly (₹2,000)" },
        ],
        recommendedTreatmentId: "butterfly-massage",
      },
      {
        id: "scrub-oil",
        label: "Scrub & Oil",
        tag: "90-Minute Renewal",
        title: "Botanical Exfoliation Followed by Warm Oil Bodywork",
        description:
          "Begins with a gentle botanical polish to awaken skin and circulation, then transitions into an unhurried oil massage for total softness and ease.",
        metrics: [
          { label: "Duration", value: "1 hour 30 minutes" },
          { label: "Best Areas", value: "Full body & skin renewal" },
          { label: "Allen Ritual", value: "Scrub & Oil Massage (₹2,500)" },
        ],
        recommendedTreatmentId: "scrub-and-oil",
      },
    ],
    sections: [
      {
        id: "why-tension-builds",
        heading: "1. Why Muscle Knots Form in the Neck, Shoulders & Back",
        summary:
          "Repeated posture strain reduces microcirculation and causes fascia layers to stick together.",
        paragraphs: [
          "Every hour spent leaning toward a screen, driving in traffic, or carrying stress keeps small stabilizing muscles in the upper trapezius and neck semi-contracted. Over time, restricted blood flow leaves metabolic waste trapped inside tightened fibers, creating tender 'knots' or trigger points.",
          "Massage physically lengthens shortened muscle fibers, warms surrounding fascia, and invites fresh oxygenated blood back into starved tissue.",
        ],
        highlightStat: {
          value: "3x",
          label: "Higher muscle recovery comfort when warm oil gliding precedes deep pressure",
        },
        keyPoints: [
          "Releases tight trapezius and suboccipital muscles behind the neck",
          "Softens adhered fascia so shoulder blades glide freely again",
          "Eases referred stiffness that often causes evening headaches",
        ],
      },
      {
        id: "choosing-pressure",
        heading: "2. Gentle Strokes vs. Deep Tissue vs. Four-Hand Synchronization",
        summary:
          "Effective massage isn’t about enduring pain—it’s about matching pressure to what your tissue will accept.",
        paragraphs: [
          "Many guests assume deeper pressure always equals better results, yet forcing tight muscles too quickly triggers a protective guarding reflex. Skilled therapists warm superficial layers first, wait for the breath to soften, and then sink smoothly into deeper fibers.",
          "For guests whose minds stay busy during a solo massage, our Four-Hand Butterfly Massage uses two women therapists moving in mirror rhythm—gently quieting mental chatter while enveloping both sides of the body equally.",
        ],
        keyPoints: [
          "Normal Massage: calm, gentle full-body unwinding (₹1,000)",
          "Deep Tissue Massage: deliberate firm release for stubborn knots (₹1,500)",
          "Four-Hand Butterfly Massage: synchronized two-therapist flow (₹2,000)",
        ],
      },
      {
        id: "communication-matters",
        heading: "3. How Therapist Feedback Shapes a Better Session",
        summary:
          "Open communication ensures every minute stays within your 'sweet spot' of therapeutic comfort.",
        paragraphs: [
          "Before your session begins at Allen Wellness Care, your therapist takes a moment to ask where you feel tightness, whether you prefer lighter or firmer work, and if any areas should be avoided.",
          "During the massage, steady breathing is the best gauge: if you catch yourself tensing or holding your breath, simply ask for lighter pressure so the muscle can actually let go.",
        ],
        keyPoints: [
          "Speak up anytime—pressure is continuously adjusted to your comfort",
          "Focused extra minutes can be spent on shoulders, lower back, or calves",
          "Combine with a 90-minute Scrub & Oil ritual for complete head-to-toe restoration",
        ],
      },
    ],
    checklist: [
      {
        id: "b3-c1",
        phase: "Before Session",
        text: "Pinpoint your top 2 tension zones",
        detail: "Knowing whether your neck, mid-back, or legs need extra focus lets your therapist plan the pace.",
      },
      {
        id: "b3-c2",
        phase: "Before Session",
        text: "Take a warm shower if coming from a long commute",
        detail: "Warm skin and relaxed surface muscles respond even faster to therapeutic strokes.",
      },
      {
        id: "b3-c3",
        phase: "After Session",
        text: "Hydrate steadily over the next 4 hours",
        detail: "Water supports tissue rehydration after deep myofascial compression.",
      },
      {
        id: "b3-c4",
        phase: "After Session",
        text: "Do gentle shoulder rolls the next morning",
        detail: "Easy range-of-motion movement helps your body lock in newly gained flexibility.",
      },
    ],
    faqs: [
      {
        question: "Should a deep tissue massage hurt?",
        answer:
          "No. While firm pressure can feel intensely relieving over tight knots, it should always feel productive and comfortable—never sharp or unbearable. Our therapists constantly match pressure to your breathing and feedback.",
      },
      {
        question: "What is unique about the Four-Hand Butterfly Massage?",
        answer:
          "Two women therapists work together in synchronized mirror strokes on both sides of your body at once, creating a deeply calming sensory rhythm that eases tension rapidly.",
      },
      {
        question: "Are you open on Sundays for massage bookings?",
        answer:
          "Yes! Allen Wellness Care is open Monday through Sunday from 10:00 AM to 6:00 PM. Call +91 89218 46831 anytime to reserve your preferred slot.",
      },
    ],
    recommendedTreatmentIds: ["deep-tissue", "butterfly-massage"],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogs.find((post) => post.slug === slug);
}
