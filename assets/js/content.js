/*
  All site content lives here (headlines are in tools/pages.py). Edit text, numbers or media in this file;
  main.js only handles layout and behaviour.
  Image paths are relative to the site root: "assets/img/full/<slug>.jpg"
  with a matching 640px thumbnail in "assets/img/thumb/<slug>.jpg".
*/
window.SITE = {
  person: {
    name: "Arooj Butt",
    title: "Creative Performance Marketer",
    email: "aroojb0604@gmail.com",
    phone: "+92 346 403 5389",
    phoneHref: "tel:+923464035389",
    whatsapp: "https://wa.me/923464035389",
    instagram: "https://instagram.com/marketingwithrooj",
    instagramHandle: "@marketingwithrooj",
    threads: "https://www.threads.net/@marketingwithrooj",
    linkedin: "https://www.linkedin.com/in/arooj-butt-performance-marketer/",
    portrait: "assets/img/full/portrait.jpg"
  },

  /* Home results. Only 5M+ sales or 10x+ ROAS belong here; smaller results are on the Work page.
     The Rs 6.1M, Rs 3.58M and Rs 2.4M figures are not from the Rs 10.46M store: never add them together. */
  headline: { value: "Rs 10.46M", text: "total sales for one e-commerce store in 45 days" },
  headlineFigures: [
    ["5,650", "orders, same store and period"],
    ["2.1%", "conversion rate"],
    ["Rs 6.1M", "total sales and 1,499 orders, another store · 1 Sep to 29 Nov"],
    ["24.96x", "highest ROAS · Meta Ads"]
  ],
  proof: [
    { src: "store-1046m", value: "Rs 10.46M sales", note: "5,650 orders in 45 days" },
    { src: "ec-roas-24", value: "24.96x ROAS", note: "49 purchases at PKR 95 each" },
    { src: "ec-cpr-145", value: "16.42x ROAS", note: "772 purchases at PKR 146 each" },
    { src: "ec-883", value: "14.96x ROAS", note: "883 purchases at PKR 163 each" },
    { src: "ec-roas-14", value: "14.30x ROAS", note: "338 purchases at PKR 167 each" },
    { src: "ec-1499", value: "Rs 6.1M sales", note: "1,499 orders, another store" }
  ],

  /* Verbatim from Arooj (24 Dec 2026). Do not edit the wording, names or titles. */
  testimonials: [
    {"name": "Sehar Abbas", "role": "CMO", "quote": "Working with her on creative strategy has been a great experience. She understands the audience and knows how to turn ideas into content that actually connects with people. I really liked her creative approach and attention to detail."},
    {"name": "David R", "role": "CMO", "quote": "She brought a fresh perspective to our brand. Her ideas were creative, well-planned, and focused on what our customers would actually like. She doesn’t just focus on making things look good, but also makes sure there is a clear strategy behind them."},
    {"name": "Muneeb G", "role": "CEO", "quote": "Her understanding of paid advertising and campaign strategy really impressed us. She regularly looks at the numbers, finds areas to improve, and makes changes based on performance. We appreciated her focus on getting better results."},
    {"name": "Claire H", "role": "CEO", "quote": "She made managing our ad campaigns much easier. From understanding our audience to improving campaign performance, she was involved in every important step. Communication was clear, and her approach was always focused on growth."},
    {"name": "Anne J", "role": "Founder", "quote": "She did a great job managing our social media. The content felt more organised, consistent, and aligned with our brand. She understands what makes people stop scrolling and how to create content that keeps them interested."},
    {"name": "Jack B", "role": "Founder", "quote": "Working with her on social media was a smooth experience. She brought new content ideas, improved our online presence, and made sure our communication stayed consistent. She understands social media beyond just posting regularly."},
    {"name": "David G", "role": "Cofounder", "quote": "She helped us improve our website content and overall design. She understood what we wanted to communicate and made everything look more clear and professional. The final result was much easier to navigate and better represented our brand."}
  ],

  services: [
    { title: "Performance Creatives", lede: "Your ad has one job: stop the thumb, then make the offer obvious.", art: "reflect-teaser", items: ["Creative strategy", "Ad creatives", "Hooks and copywriting", "UGC concepts", "Visual storytelling", "Creative testing"] },
    { title: "Social Media Management", lede: "Likes don't pay rent. We build a feed that gets people to message you.", art: "reflect-grid", items: ["Social media strategy", "Content calendars", "Social media management", "Organic engagement", "Brand communication", "Enquiry generation"] },
    { title: "Paid Acquisition", lede: "Money in, customers out. Track it, cut the waste, feed the winners.", art: "ec-cpr-145", items: ["Meta Ads", "Google Ads", "Campaign strategy", "Audience research", "Conversion optimisation", "Reporting"] }
  ],
  servicesNote: "Need the destination too? I also build Shopify stores, landing pages and WhatsApp automations.",

  process: [
    { title: "Research", text: "Your audience, your competitors and the account's real numbers." },
    { title: "Strategy", text: "The funnel, the offer and the one metric that matters." },
    { title: "Creative", text: "Hooks, UGC and visuals built to be tested." },
    { title: "Execution", text: "Campaigns and content calendars go live, tracked from day one." },
    { title: "Optimisation", text: "Cut what loses, scale what wins, fix the leaks." }
  ],

  about: [
    "I'm Arooj, a creative performance marketer. I make the content people stop for, then run and fix the funnel behind it: ads, website conversion, bundles, WhatsApp follow-up and tracking.",
    "I've worked across e-commerce, healthcare, real estate, education and travel, with brands in Pakistan, the US and Australia."
  ],
  philosophy: "I don't create content. I create conversations that convert.",

  experience: [
    { org: "Veyora Digital", role: "Co-Founder", when: "Sep 2026 to now", text: "My agency, co-founder." },
    { org: "Hello Success Digital", role: "Digital Marketing Manager", when: "Sep 2025 to now", text: "Content, funnels and Google Ads for health, service and education clients." },
    { org: "Femine Beauty", role: "Social Media Content Creator", when: "Feb 2023 to now", text: "Bundles and creators: about 800 orders in two months." },
    { org: "AdVortex", role: "Performance Marketer", when: "Jan 2025 to Feb 2026", text: "WhatsApp lead funnels for study-abroad and Umrah travel clients." },
    { org: "Mushtaq Book Corner", role: "Marketing Specialist", when: "Jan 2022 to Jun 2025" }
  ],
  campus: "Also: Director Marketing, UCP Photography Club (2024) · Marketing Director, UWS (2023) · Social media team, Taakra (2024) · UCP Rizq and Dramatics Club.",

  /* Case studies. "featured" are the six big projects (home cards and the top of the Work page);
     "show" picks the media displayed with each. caseOrder sets the display order (strongest paid-media proof first); ids not listed go last. */
  featured: ["roas-10", "purchases-500", "khussa-sale", "reel-strategy", "visa-funnel", "education-drive"],
  caseOrder: ["roas-10", "purchases-500", "khussa-sale", "reel-strategy", "visa-funnel", "education-drive", "towing-leadgen", "quantum", "towy", "femine", "habit-herbal", "miruzah", "reflect", "car-removal-audit", "bac-whatsapp", "skin-chemistry", "meadow-city", "tawa-chatkhara", "clinicalscope", "hello-success-brand", "national-hospital", "web-vision", "cafe-noir", "aysh-care", "navory", "numl", "city-care"],
  cases: [
    { id: "roas-10", label: "10+ ROAS", tags: ["meta", "ecom"], client: "E-commerce · Meta Ads", title: "24.96x and 14.30x return on ad spend", summary: "Sales campaigns for website purchases, shown straight from the ad account.", cover: "ec-roas-24",
      stats: [["24.96x", "ROAS, 49 purchases at PKR 95 each"], ["14.30x", "ROAS, 338 purchases at PKR 167 each"]],
      actions: ["Ran sales campaigns for website purchases", "Used a creative strategy to bring down cost per result"],
      result: "PKR 116,571 in purchases from PKR 4,671 of spend, and PKR 805,750 from PKR 56,349.",
      show: ["ec-roas-24", "ec-roas-14"],
      media: [{ src: "ec-roas-24", alt: "24.96x purchase ROAS: 49 website purchases at PKR 95.33 each" }, { src: "ec-roas-14", alt: "14.30x purchase ROAS: 338 website purchases at PKR 166.71 each" }] },
    { id: "purchases-500", label: "500+ purchases", tags: ["meta", "ecom"], client: "E-commerce · Meta Ads", title: "145 PKR per result, down from 500", summary: "883 and 772 website purchases at a fraction of the old cost per result.", cover: "ec-cpr-145",
      stats: [["883", "purchases at 14.96x ROAS"], ["772", "purchases at 16.42x ROAS"], ["145 PKR", "cost per result, from 500"]],
      actions: ["Used a creative strategy to bring down cost per result", "Ran sales campaigns for website purchases"],
      result: "Cost per result lowered to 145 PKR from 500, with 883 and 772 website purchases.",
      show: ["ec-883", "ec-cpr-145"],
      media: [{ src: "ec-883", alt: "883 website purchases at 14.96x ROAS, PKR 162.85 each" }, { src: "ec-cpr-145", alt: "772 website purchases at 16.42x ROAS, PKR 145.60 each" }, { src: "ec-campaigns", alt: "Three sales campaigns with their purchases and cost per result" }] },
    {"id": "khussa-sale", "label": "3M+ sales", "show": ["khussa-grid", "assets/video/khussa-sale-envelope.mp4", "assets/video/khussa-sale-stack.mp4", "assets/video/khussa-sale-scroll.mp4"], "tags": ["ecom"], "client": "Firuz · khussa brand, Pakistan", "title": "A New Year sale, made to stop the scroll", "summary": "Motion creatives for a 50% off New Year sale.", "cover": "khussa-grid", "actions": ["Made motion sales creatives for the New Year sale", "Built each one around the product and a single offer: up to 50% off"], "media": [{"src": "khussa-grid", "alt": "Instagram creative grid for Firuz, a new khussa brand based in Pakistan"}, {"video": "assets/video/khussa-sale-stack.mp4", "poster": "assets/video/khussa-sale-stack.jpg", "alt": "Sales creative that generated 3M", "tall": true}, {"video": "assets/video/khussa-sale-envelope.mp4", "poster": "assets/video/khussa-sale-envelope.jpg", "alt": "New Year sale video: envelope reveal", "tall": true}, {"video": "assets/video/khussa-sale-scroll.mp4", "poster": "assets/video/khussa-sale-scroll.jpg", "alt": "New Year sale video: product scroll", "tall": true}, {"src": "khussa-sale-creative", "alt": "Sales creative that generates 3M in sales"}], "stats": [["3M", "in sales generated by the sales creative"]], "brief": "Put the New Year sale in front of people with creative that shows the product first.", "result": "The sales creative generated 3M."},
    {"id": "miruzah", "tags": ["ecom"], "client": "Miruzah · footwear", "title": "12:12 sale creative and a feed that stays on brand", "summary": "A sale video and grid posts that keep one look across the offer.", "cover": "video:miruzah-1212", "actions": ["Made the 12:12 sale video", "Carried the sale into the Instagram grid: offer posts, product posts and a go-live post"], "media": [{"video": "assets/video/miruzah-1212.mp4", "poster": "assets/video/miruzah-1212.jpg", "alt": "Miruzah 12:12 sale video", "tall": true}, {"src": "miruzah-grid", "alt": "Minimal yet effective ! Keeping the brand’s branding and marketing it across soxial media"}, {"src": "miruzah-views", "alt": "Product and offer posts with their view counts"}], "brief": "Announce the 12:12 sale without losing the brand's look."},
    {"id": "reflect", "tags": ["ecom"], "client": "Reflect · fashion brand", "title": "Before and after for a fashion brand", "summary": "The profile before, the grid after, and the teaser that announced what was coming.", "cover": "reflect-grid", "actions": ["Designed the teaser", "Planned a grid around one warm palette"], "media": [{"src": "reflect-profile", "alt": "Before"}, {"src": "reflect-grid", "alt": "After for a fashion brand in pakistan"}, {"src": "reflect-teaser", "alt": "Teaser: Something is coming, 26 November"}]},
    {"id": "reel-strategy", "label": "Retail social media", "show": ["ig-641k", "reel-352k"], "tags": ["social", "ecom"], "client": "E-commerce brand · Instagram", "title": "Reel strategy that got the store seen", "summary": "Reel and account results from the brand's Instagram dashboard.", "cover": "ig-641k", "actions": ["Planned the reel strategy", "Tracked views, saves, shares and profile activity"], "media": [{"src": "ig-641k", "alt": "641k views in past 30 days for e com store’s instagram"}, {"src": "reel-352k", "alt": "Reel strategy results for a e com brand"}, {"src": "reel-112k", "alt": "Reel insights: 112,240 views"}, {"src": "ig-641k-banner", "alt": "641.9K views in the last 30 days"}], "stats": [["641K", "views in the past 30 days"]], "brief": "Get more people seeing the store's content.", "result": "641K views in the past 30 days for the e-commerce store's Instagram."},
    {
      id: "car-removal-audit", tags: ["google"], c1: "#3D4FE8", c2: "#07987F", icon: "search",
      client: "Junk Cars Removal, Sydney · via Hello Success",
      title: "Finding a 3.5x CPA gap in Google Ads",
      summary: "An audit showed the account wasn't losing on price. It was losing on bid strategy and rank.",
      cover: "junkcars-site",
      stats: [["$16.88", "PMax cost per conversion"], ["$58.28", "Search cost per conversion"], ["19.99%", "impression share, #1 of 9"]],
      problem: "Leads looked expensive, but the account was already #1 for impression share. The real problems were a rank gap on top-of-page placements and a Search campaign still bidding on Maximise Clicks.",
      actions: [
        "Pulled auction insights against 8 competing domains: impression share, top of page and absolute top rates",
        "Compared campaign types side by side: PMax converted at 7.02% against 3.46% for Search",
        "Recommended switching Search to Maximise Conversions and moving budget toward PMax",
        "Set a 2-week re-measure point against the two competitors winning top of page"
      ],
      result: "A clear diagnosis for 11 Jun to 1 Jul 2026: A$422 on PMax returned 25 conversions while A$525 on Search returned 9, with a plan to move budget to the campaign that converts.",
      flow: [["Audit", "Auction insights"], ["Diagnose", "Bid strategy mismatch"], ["Fix", "Max conversions + PMax"], ["Re-measure", "2-week check"]],
      media: [
        { src: "junkcars-site", alt: "Junk Cars Removal website: leading car wrecker in Sydney" },
        { src: "junkcars-services", alt: "Junk Cars Removal services: cash for cars, scrap cars, unwanted car removal" }
      ]
    },
    {
      id: "towing-leadgen", tags: ["google"], c1: "#E8803D", c2: "#3D4FE8", icon: "phone",
      client: "Elite Towing and car removal clients · Australia",
      title: "Google Ads lead generation for Australian towing",
      summary: "Local service campaigns where every conversion is a phone call or a booked pickup.",
      cover: "google-ads-elite-towing",
      stats: [["692", "conversions, all time"], ["2.47%", "click-through rate"], ["$27.84", "cost per lead on a car removal account, via Hello Success"]],
      problem: "Local towing and car removal businesses compete on the same handful of searches, and broad match with no tracking burns budget on clicks that never call.",
      actions: [
        "Set up conversion tracking",
        "Moved to exact and phrase match and added 80+ negative keywords",
        "Rewrote the ad copy",
        "Switched to Target CPA once enough conversions had been recorded"
      ],
      result: "Elite Towing's account reached 692 conversions at a 2.47% CTR. On a car removal account, through Hello Success, the work brought cost per lead to $27.84 within a month, under half the $60 to $120 industry range.",
      flow: [["Track", "Calls and forms"], ["Tighten", "Match types, negatives"], ["Rewrite", "Ad copy"], ["Bid", "Target CPA"]],
      media: [
        { src: "google-ads-elite-towing", alt: "Google Ads overview: 3.87K clicks, 2.47% CTR, 692 conversions" },
        { src: "hs-carremoval-2", alt: "Before: no tracking and broad match" },
        { src: "hs-carremoval-3", alt: "The work: four moves in one month" },
        { src: "hs-carremoval-4", alt: "Results: $27.84 cost per lead" }
      ]
    },
    {
      id: "visa-funnel", label: "Lead generation", show: ["meta-visa-conversations"], tags: ["meta"], c1: "#07987F", c2: "#3D8EE8", icon: "chat",
      client: "Visa consultancy firm · June 2025",
      title: "From PKR 250 leads to Rs38 conversations",
      summary: "A broken instant-form funnel rebuilt around WhatsApp conversations.",
      cover: "meta-visa-conversations",
      stats: [["1,129", "messaging conversations"], ["Rs38.07", "per conversation"], ["44%", "below Meta's peer median"], ["50+", "bookings"]],
      problem: "The firm was getting 50 to 60 leads at a cost per lead of PKR 250. There was no funnel, no creative or ad set testing, a weak instant form and no clear call to action.",
      actions: [
        "Redefined the funnel and moved conversations to WhatsApp",
        "Tested 5 to 6 creatives with different hooks and formats, then scaled the winners",
        "Ran CBO campaigns with ad sets split by interest, geography and lookalike audiences",
        "Tested ad copy continuously"
      ],
      result: "1,129 conversations at Rs38.07 each on Rs42,984 spent, 44% below the median for similar advertisers, which led to 50+ bookings and 10 conversions.",
      flow: [["Ad", "Tested hooks"], ["WhatsApp", "Conversation"], ["Book", "50+ bookings"], ["Convert", "10 clients"]],
      media: [{ src: "meta-visa-conversations", alt: "Meta performance overview: 1,129 conversations at Rs38.07" }]
    },
    {
      id: "bac-whatsapp", tags: ["meta"], c1: "#3D8EE8", c2: "#07987F", icon: "chat",
      client: "BAC, study-abroad consultancy · Advortex",
      title: "Making every WhatsApp lead trackable",
      summary: "Plenty of leads came in, but nobody could say which ones confirmed or where they came from.",
      cover: "bac-grid-1",
      stats: [["500", "conversations"], ["1.5 wks", "to get there"], ["PKR 15-16", "per conversation"]],
      problem: "The client couldn't tell which leads actually confirmed, or whether they came from Meta or organic, so the ad spend had no measurable return.",
      actions: [
        "Built click-to-WhatsApp lead campaigns",
        "Automated the WhatsApp system so the conversation builds from the first message",
        "Made every funnel stage visible, with every lead passing through one tracked system"
      ],
      result: "500 conversations in a week and a half, and for the first time clear data on how many clients came in and what return the ads delivered.",
      flow: [["Click", "Meta ad"], ["Chat", "Automated WhatsApp"], ["Track", "Every stage"], ["Report", "ROAS and ROI"]],
      media: [
        { src: "bac-grid-1", alt: "BAC Education Consultancy Instagram feed" },
        { src: "bac-grid-2", alt: "BAC Education Consultancy Instagram profile and highlights" }
      ]
    },
    {
      id: "quantum", tags: ["health", "social", "meta"], c1: "#3A1F6F", c2: "#6A3DE8", icon: "heart",
      client: "Quantum Telehealth and Quantum Medical Centre · via Hello Success",
      title: "Full-funnel growth for an Australian telehealth brand",
      summary: "Audit, human-first content, a rebuilt Meta funnel and the launch of a new GP clinic.",
      cover: "quantum-brand-board",
      stats: [["31,351", "Facebook views in April (+572.6%)"], ["+815.5%", "Instagram reach"], ["11,166", "unique viewers (+390.6%)"]],
      problem: "Views were growing, but the April audit showed 91% of them were paid and engagement sat around 0.4%. The Meta funnel also sent people to Messenger, where bookings leaked.",
      actions: [
        "Recommended direct booking forms instead of Messenger in the Meta funnel",
        "Wrote a human-first May strategy: a brand face, behind the scenes, interactive stories and community posts",
        "Delivered content calendars, a brand brief and monthly performance reporting",
        "Built the Google Ads system: PPC research, an AHPRA-compliant asset playbook, a landing page brief and regional targeting",
        "Planned the launch content for a new bulk-billing GP clinic in Lethbridge"
      ],
      result: "Both April reach goals were beaten (15.6K on Facebook and 961 on Instagram against targets of 250), and the brand gained a launch-ready identity and campaign system for the new clinic.",
      flow: [["Audit", "April numbers"], ["Diagnose", "Paid-heavy, low engagement"], ["Rebuild", "Funnel + content"], ["Launch", "Lethbridge clinic"]],
      media: [
        { src: "quantum-brand-board", alt: "Quantum Medical Centre brand identity board" },
        { src: "quantum-now-open", alt: "Now open poster with real clinic photos" },
        { src: "lethbridge-1", alt: "Lethbridge launch carousel, slide 1" },
        { src: "quantum-ig-grid", alt: "Quantum Telehealth Instagram grid" },
        { src: "quantum-ig-live", alt: "Quantum Telehealth live Instagram feed" },
        { src: "lethbridge-grid", alt: "Quantum Medical Centre Lethbridge Instagram grid" },
        { video: "assets/video/quantum-clinic-walkthrough.mp4", poster: "assets/video/quantum-clinic-walkthrough.jpg", alt: "Clinic walkthrough video" }
      ]
    },
    {
      id: "habit-herbal", tags: ["meta", "ecom"], c1: "#07987F", c2: "#6A3DE8", icon: "bag",
      client: "Habit Herbal · Advortex",
      title: "From a restricted ad account to steady orders",
      summary: "Meta flagged the website as health-related and shut the ads down.",
      cover: "habit-herbal-grid-1",
      stats: [["50+", "orders"], ["~1.5 wks", "after relaunch"], ["PKR 250", "per website purchase"]],
      problem: "Meta restricted the account because the website was flagged as health-related, so the brand couldn't advertise at all.",
      actions: [
        "Resolved the setup issues behind the restriction",
        "Ran full website CRO to lift conversion and average order value",
        "Tested UGC, product information, before and after, customer journey and testimonial creatives",
        "Scaled the winning formats"
      ],
      result: "50+ orders in about a week and a half at PKR 250 per website purchase.",
      flow: [["Unblock", "Account setup"], ["CRO", "Website"], ["Test", "5 creative formats"], ["Scale", "Winners"]],
      media: [
        { src: "habit-herbal-grid-1", alt: "Habit Herbal Instagram feed: UGC, product and testimonial posts" },
        { src: "habit-herbal-grid-2", alt: "Habit Herbal Instagram feed: creator videos and product posts" }
      ]
    },
    {
      id: "femine", tags: ["ecom", "meta"], c1: "#E83D8A", c2: "#E8803D", icon: "gift",
      client: "Femine Beauty · freelance",
      title: "Bundles and an 11/11 sale for a 500k-follower brand",
      summary: "Raising order value so every Meta result cost less.",
      cover: "femine-reels-2",
      stats: [["~800", "orders in 2 months"], ["1.2M", "views on the top reel"], ["500k", "followers"], ["4", "bundle types"]],
      problem: "The brand needed more sales and a higher order value from an already large audience.",
      actions: [
        "Built hair, skincare, lip and kit-style bundles to raise average order value",
        "Ran the 11/11 sale campaign",
        "Ran influencer and UGC creator campaigns, plus detailed ad creatives",
        "Worked on retention to keep existing customers buying"
      ],
      result: "About 800 orders over 2 months. Higher order value lowered the cost per result on Meta.",
      flow: [["Bundle", "Raise AOV"], ["Creators", "UGC + influencers"], ["Sale", "11/11"], ["Retain", "Repeat buyers"]],
      media: [
        { src: "femine-reels-2", alt: "Femine Beauty reels, including a 1.2M-view reel" },
        { src: "femine-reels-1", alt: "Femine Beauty reels: customer reviews and UGC" }
      ]
    },
    {
      id: "skin-chemistry", tags: ["ecom", "meta"], c1: "#6A3DE8", c2: "#E83D8A", icon: "refresh",
      client: "Skin Chemistry · Signific",
      title: "Ending a sales slump caused by ad fatigue",
      summary: "Shoppers were adding to cart and leaving. The gap was trust.",
      cover: "skin-chemistry-site",
      stats: [["5", "new creatives"], ["3", "parts audited: ads, site, reviews"]],
      problem: "Sales had dropped because of ad fatigue, and shoppers who added to cart weren't buying.",
      actions: [
        "Audited the ad account, the website and the testimonials on it",
        "Delivered 5 new creatives across video, testimonial and UGC formats",
        "Built bundles to raise average order value",
        "Launched retargeting with testimonials and UGC for cart abandoners"
      ],
      result: "The rough patch ended and sales increased.",
      flow: [["Audit", "Ads, site, reviews"], ["Refresh", "5 creatives"], ["Rebuild trust", "UGC retargeting"], ["Recover", "Sales up"]],
      media: [
        { src: "skin-chemistry-site", alt: "Skin Chemistry website homepage" },
        { src: "skin-chemistry-bestsellers", alt: "Skin Chemistry best sellers and bundles" }
      ]
    },
    {
      id: "meadow-city", tags: ["social"], c1: "#3D4FE8", c2: "#C13DE8", icon: "home",
      client: "Maqsood Developers, Meadow City · freelance",
      title: "A real estate revamp and a 2,000-person launch",
      summary: "UGC and leadership vision content, then a launch event that sold.",
      cover: "meadow-reels",
      stats: [["2,000+", "event attendees"], ["232K", "views on the top reel"], ["100K+", "views on most reels shown"]],
      problem: "The housing society needed a social presence that people trusted, and a launch for its new block.",
      actions: [
        "Led a total social media revamp for Meadow City",
        "Put user-generated content front and centre, with leadership content carrying the founders' vision",
        "Organised an in-person ceremony with a headline performance by singer Nimra Mehra and a dinner",
        "Managed operations alongside social media"
      ],
      result: "2,000+ attendees at the launch, strong bookings and better customer retention.",
      flow: [["Revamp", "Social"], ["UGC", "Residents"], ["Leaders", "Vision content"], ["Launch", "2,000+ event"]],
      media: [{ src: "meadow-reels", alt: "Lahore Meadows City reels with 88.9K to 232K views" }]
    },
    {
      id: "tawa-chatkhara", tags: ["social"], c1: "#E8803D", c2: "#E83D8A", icon: "users",
      client: "Tawa Chatkhara · Signific",
      title: "A 30+ creator community for a fast food chain",
      summary: "Barter collaborations that built buzz around a new branch.",
      cover: "video:tawa",
      stats: [["30+", "creators"], ["~2x", "engagement"]],
      problem: "A well-known traditional fast food chain wanted buzz and orders for its Global Village branch.",
      actions: [
        "Built a community of 30+ small creators around the brand",
        "Ran barter collaborations: free product in exchange for content",
        "Produced high-quality videos and improved hook rate",
        "Branded the juice and Roosters sub-brands"
      ],
      result: "More orders at the Global Village branch, social growth and engagement roughly doubled.",
      flow: [["Recruit", "30+ creators"], ["Barter", "Product for content"], ["Produce", "Videos"], ["Grow", "Orders + engagement"]],
      media: [{ video: "assets/video/tawa-chatkhara-reel.mp4", poster: "assets/video/tawa-chatkhara-reel.jpg", alt: "Tawa Chatkhara Ramadan reel" }]
    },
    {
      id: "national-hospital", tags: ["health", "social"], c1: "#07987F", c2: "#3D4FE8", icon: "heart",
      client: "National Hospital · Signific",
      title: "Marketing a hospital online and offline",
      summary: "Social, outdoor, PR and a better patient experience.",
      stats: [["4", "channels: social, outdoor, PR, offers"]],
      problem: "The hospital needed more patients and a reason for them to come back.",
      actions: [
        "Ran social media and built campaigns across billboards, outdoor and flyers",
        "Created discount offers for the lab services and ran a PR campaign",
        "Helped make the patient environment cosier and warmer",
        "Helped set up an online booking system where patients follow their progress"
      ],
      result: "A joined-up presence across channels and a booking system that helped retain patients.",
      flow: [["Social", "Content"], ["Outdoor", "Billboards, flyers"], ["Offers", "Lab discounts"], ["Retain", "Online booking"]]
    },
    {
      id: "clinicalscope", tags: ["health", "meta", "social"], c1: "#1F3A6F", c2: "#3D8EE8", icon: "book",
      client: "Clinicalscope · via Hello Success",
      title: "Campaign strategy for a clinical education platform",
      summary: "Meta and search strategy, competitor analysis and course creatives for doctors.",
      cover: "cs-osce-struggling",
      stats: [["4", "channels planned: Google, Meta, LinkedIn, YouTube"]],
      problem: "A clinical EdTech brand with strong content had little social proof and no clear paid strategy.",
      actions: [
        "Audited the brand and every social platform",
        "Researched the Australian education market and competitors",
        "Built a Meta campaign strategy and a search ads strategy with keyword research",
        "Revamped the landing page and produced posts and posters for the courses"
      ],
      result: "A month-one plan across four channels and a set of course creatives ready to run.",
      flow: [["Audit", "Brand + social"], ["Research", "Market, competitors"], ["Plan", "Meta + search"], ["Create", "Posts, posters"]],
      media: [
        { src: "cs-osce-struggling", alt: "OSCE communication stations course ad" },
        { src: "cs-course-post-v2", alt: "Course post with instructor photo" },
        { src: "cs-acem-dark", alt: "ACEM OSCE difficult conversations ad" }
      ]
    },
    {
      id: "education-drive", label: "Branding", show: ["edu-drive-brand", "edu-drive-landing"], tags: ["social", "brand"], c1: "#0F4D3A", c2: "#07987F", icon: "book",
      client: "Education Drive Consultants, Lahore · via Hello Success",
      title: "A brand identity and landing page for a study-abroad consultancy",
      summary: "From logo system to landing page to a consistent Instagram feed.",
      cover: "edu-drive-brand",
      stats: [["3", "deliverables: brand guide, landing page, social"]],
      problem: "The consultancy needed to look as premium and trustworthy as the universities it sends students to, across every touchpoint.",
      actions: [
        "Built a brand identity guide: logo variations, colour palette, typography, brand elements and imagery style",
        "Designed a landing page around destinations, a simple step-by-step process and student testimonials",
        "Created a social template system for intakes, graduations, destinations and team posts"
      ],
      result: "One consistent identity across the website and Instagram, ready for the team to use on every new post.",
      flow: [["Identity", "Brand guide"], ["Website", "Landing page"], ["Social", "Templates"], ["Launch", "Live feed"]],
      media: [
        { src: "edu-drive-brand", alt: "Education Drive Consultants brand identity guide" },
        { src: "edu-drive-landing", alt: "Education Drive landing page design" },
        { src: "edu-drive-grid", alt: "Education Drive Instagram grid design" },
        { src: "edu-drive-ig-live", alt: "Education Drive live Instagram feed" }
      ]
    },
    {
      id: "hello-success-brand", tags: ["social", "brand"], c1: "#1F4E9E", c2: "#3D8EE8", icon: "spark",
      client: "Hello Success, Geelong · agency brand",
      title: "Repositioning a boutique agency as premium",
      summary: "The agency's own Instagram and a run of lead-generating carousels.",
      cover: "hs-ig-grid",
      brief: "Part of the agency's 45-day scale-up strategy: move Hello Success upmarket, speak to health sector clients and give the team LinkedIn and Instagram assets that bring in leads.",
      actions: [
        "Designed a clean, light-blue Instagram grid around performance marketing, Meta Ads, services and growth messaging",
        "Wrote and designed carousels on funnel leaks, AI and SEO, agency reporting and visibility, each ending in a clear call to action",
        "Turned a car removal Google Ads result ($27.84 per lead) into a case study carousel",
        "Built an AI-assisted system for producing branded social graphics quickly"
      ],
      flow: [["Position", "Premium, health-focused"], ["Design", "Grid system"], ["Educate", "Carousels"], ["Convert", "Audit CTA"]],
      media: [
        { src: "hs-ig-grid", alt: "Hello Success Instagram grid" },
        { src: "hs-funnel-1", alt: "Carousel: Your funnel has holes" },
        { src: "hs-aiseo-1", alt: "Carousel: AI didn't kill SEO" },
        { src: "hs-agency-1", alt: "Carousel: what agencies promise" },
        { src: "hs-invisible-1", alt: "Carousel: you're not losing to better businesses" }
      ]
    },
    {
      id: "numl", tags: ["social", "brand"], c1: "#14284B", c2: "#3D4FE8", icon: "book",
      client: "NUML Lahore · university",
      title: "An Instagram redesign for a public university",
      summary: "From a crowded feed of flyers to a calm, editorial grid.",
      cover: "numl-grid-after",
      brief: "The university's current feed mixes text-heavy flyers, event photos and announcements in different styles, so nothing stands out and the brand feels inconsistent.",
      actions: [
        "Designed a consistent editorial grid in navy and cream with one type system",
        "Gave each post type its own template: campus stories, people, events, academic news and achievements",
        "Organised highlights into Academics, Our People, Events, Campus Life, International, Achievements and Student Stories",
        "Kept the content real: students, faculty, events and campus photography"
      ],
      flow: [["Audit", "Current feed"], ["System", "Palette + type"], ["Templates", "Per post type"], ["Highlights", "Clear navigation"]],
      media: [
        { src: "numl-grid-after", alt: "Redesigned NUML Lahore Instagram grid" },
        { src: "numl-grid-before", alt: "Current NUML Lahore Instagram feed" }
      ]
    },
    {
      id: "aysh-care", tags: ["brand", "health"], c1: "#061E35", c2: "#5B8391", icon: "heart",
      client: "Aysh Care · healthcare brand",
      title: "Brand identity for a healthcare provider",
      summary: "A logo, icon and palette that work on scrubs, signage and screens.",
      cover: "aysh-care-board",
      brief: "A healthcare brand needed an identity that feels caring and modern, and stays legible from an app icon up to building signage.",
      actions: [
        "Designed the wordmark and a figure icon that doubles as the letter Y",
        "Built a deep navy, teal and mint palette",
        "Applied it to app icons, uniforms, outdoor signage and a digital screen ad"
      ],
      media: [{ src: "aysh-care-board", alt: "Aysh Care brand identity board" }]
    },
    {
      id: "city-care", tags: ["health"], c1: "#0E4C92", c2: "#07987F", icon: "heart",
      client: "City Care Hospital · outdoor concept",
      title: "An outdoor standee for a hospital entrance",
      summary: "One glance: who they are, why trust them and how to book.",
      cover: "hospital-standee",
      brief: "Outdoor creative for a hospital entrance, where people walk past in seconds.",
      actions: [
        "Led with a short promise, \"Your health, our priority\", above a doctor and patient photo",
        "Added four trust icons: expert doctors, advanced facilities, patient care and trusted service",
        "Put the appointment line in a high-contrast band at eye level"
      ],
      media: [{ src: "hospital-standee", alt: "City Care Hospital outdoor standee" }]
    },
    {
      id: "towy", tags: ["meta"], c1: "#1A1A1A", c2: "#E8A33D", icon: "phone",
      client: "Towy, car removal · Australia",
      title: "A Meta ad series for every reason to sell a car",
      summary: "Nine creatives, each written for a different situation.",
      cover: "towy-top-cash",
      brief: "A car removal business in Australia needed ads that reach people at the moment they decide to get rid of a car, not just a generic \"we buy cars\" message.",
      actions: [
        "Built situational angles: repairs that cost more than the car, moving house, a loved one's estate and reclaiming the driveway",
        "Added benefit-led ads: paid within the hour, free towing and a comparison against private sale",
        "Ran an eco angle (zero landfill) for a different audience",
        "Kept one brand system across all nine: yellow, black, the tow truck and the phone number"
      ],
      flow: [["Situations", "Why people sell"], ["Angles", "One per situation"], ["Creatives", "9 ads"], ["Test", "Find winners"]],
      media: [
        { src: "towy-top-cash", alt: "We buy cars. We tow. You get top cash." },
        { src: "towy-paid-1hr", alt: "Get paid in 1 hour" },
        { src: "towy-repairs", alt: "Quoted $2,000+ for repairs? Sell it as-is" },
        { src: "towy-estate", alt: "Handling a loved one's estate?" },
        { src: "towy-moving", alt: "Moving house?" },
        { src: "towy-zero-landfill", alt: "Your car, zero landfill" }
      ]
    },
    {
      id: "cafe-noir", tags: ["brand", "social"], c1: "#3B2F2A", c2: "#8A7A6E", icon: "spark",
      client: "Cafe Noir · coffee brand",
      title: "Visual direction and social for a coffee brand",
      summary: "A quiet, minimal identity carried into two Instagram sets.",
      cover: "cafe-noir-board",
      brief: "A modern coffee brand that \"speaks in whispers\": bold in identity, minimal in expression, for people who appreciate quality and calm.",
      actions: [
        "Set the visual direction: colour palette, typography, brand icons and organic pattern elements",
        "Defined photography direction and brand tone",
        "Designed two Instagram grid sets with menu, offer and lifestyle posts",
        "Showed the system on cups, packaging, signage and bags"
      ],
      flow: [["Direction", "Palette + type"], ["Photography", "Mood"], ["Social", "Two grid sets"], ["Applications", "Packaging, signage"]],
      media: [
        { src: "cafe-noir-board", alt: "Cafe Noir visual direction" },
        { src: "cafe-noir-grid", alt: "Cafe Noir Instagram grid" },
        { src: "cafe-noir-grid-2", alt: "Cafe Noir Instagram grid, set 2" }
      ]
    },
    {
      id: "navory", tags: ["brand", "health"], c1: "#5E8C6A", c2: "#2E5E8C", icon: "heart",
      client: "Navory · dental clinic",
      title: "Brand identity and Instagram for a dental clinic",
      summary: "Soft greens and blues for a clinic that wants to feel calm.",
      cover: "navory-board",
      brief: "A specialised dental clinic needed a gentle, trustworthy identity and a social feed to match, in Spanish.",
      actions: [
        "Designed the logo and a green, cream and blue palette",
        "Applied it to uniforms, the clinic interior, a desk calendar and business cards",
        "Designed a 3x3 Instagram grid in Spanish"
      ],
      media: [
        { src: "navory-board", alt: "Navory brand identity board" },
        { src: "navory-grid", alt: "Navory Instagram grid" }
      ]
    },
    {
      id: "web-vision", tags: ["social", "brand"], c1: "#6A3DE8", c2: "#07987F", icon: "spark",
      client: "Web Vision · agency brand",
      title: "Positioning an agency as 360, not traditional",
      summary: "Brand book to execution, built on the team's own culture.",
      cover: "webvision-grid",
      stats: [["360", "agency positioning"]],
      problem: "Web Vision looked like a traditional agency to clients and prospective hires.",
      actions: [
        "Created the brand book and ran it through to final execution",
        "Used user-generated and employee-generated content",
        "Showed office culture and behind-the-scenes footage of shoots and client work"
      ],
      result: "A social presence that showed how the team actually works.",
      flow: [["Brand book", "Identity"], ["People", "UGC + EGC"], ["Culture", "Behind the scenes"], ["Position", "360 agency"]],
      media: [{ src: "webvision-grid", alt: "Web Vision Instagram grid" }]
    }
  ],

  results: [
    {"src": "store-358m", "title": "Rs 3.58M total sales with 1,823 orders", "meta": "Another e-commerce store · 1 to 28 November 2026", "note": "2.1% conversion rate"},
    {"src": "ec-cpr-145", "title": "Cost per result lowered to 145pkr from 500 by using a  creative strategy", "meta": "E-commerce · Meta Ads", "note": ""},
    {"src": "ec-roas-24", "title": "Highest ROAS OF 24x by maintaining 95pkr CPR", "meta": "E-commerce · Meta Ads", "note": ""},
    {"src": "ec-1499", "title": "Generate 1499 orders", "meta": "Another e-commerce store · 1 Sep to 29 Nov", "note": ""},
    {"src": "ig-641k", "title": "641k views in past 30 days for e com store’s instagram", "meta": "E-commerce store · Instagram", "note": ""},
    {"src": "ec-883", "title": "Lower cost per purchase to 162 pkr  by gaining 883 purchases", "meta": "E-commerce · Meta Ads", "note": ""},
    {"src": "ec-gross-24m", "title": "Gross sale of 2.4M with 622 orders", "meta": "Another e-commerce store · November, month to date", "note": ""},
    {"src": "ec-roas-14", "title": "Maintain 14x ROAS by mainting low cpr", "meta": "E-commerce · Meta Ads", "note": ""},
    {"src": "ec-campaigns", "title": "Three sales campaigns side by side", "meta": "E-commerce · Meta Ads", "note": "772, 338 and 883 website purchases"},
    {"src": "ec-spend-nov", "title": "Ad account overview", "meta": "1 to 28 November", "note": "Rs 1,247,773.70 total amount spent"},
    {"src": "ig-352k", "title": "Instagram dashboard with organic results", "meta": "Instagram dashboard", "note": ""},
    {"src": "reel-352k", "title": "Reel strategy results for a e com brand", "meta": "E-commerce brand · reel insights", "note": ""},
    {"src": "reel-112k", "title": "112,240 views on one reel", "meta": "E-commerce brand · reel insights", "note": "Reel strategy"},
    {"src": "ig-641k-banner", "title": "641.9K views in the last 30 days", "meta": "Instagram", "note": "Account dashboard"},
    {"src": "ig-248k-banner", "title": "Last 30 days dashboard", "meta": "Instagram", "note": ""},
    { src: "meta-visa-conversations", title: "Meta messaging campaign", meta: "Visa consultancy · 1 to 20 June 2025", note: "1,129 conversations at Rs38.07 each" },
    { src: "google-ads-elite-towing", title: "Google Ads overview", meta: "Elite Towing · Nov 2022 to Aug 2025", note: "692 conversions, 2.47% CTR" },
    { src: "meta-roas-14", title: "Meta sales test, 14 ad sets", meta: "E-commerce · PKR account", note: "6.75 average ROAS, best ad set 15.17" },
    { src: "meta-roas-5", title: "Meta Ramadan offer test, 5 ad sets", meta: "E-commerce · USD account", note: "11 purchases at $1.32 each, 6.06 average ROAS" }
  ],

  /* Gallery. Items with slides open as carousels. On the Work page "ads", "carousel" and "video" show
     under Ads, "social" and "personal" under Social, "branding" under Branding. */
  gallery: [
    {"cat": "video", "video": "assets/video/khussa-sale-stack.mp4", "poster": "assets/video/khussa-sale-stack.jpg", "title": "Sales creative that generated 3M", "client": "Firuz, khussa brand"},
    {"cat": "video", "video": "assets/video/miruzah-1212.mp4", "poster": "assets/video/miruzah-1212.jpg", "title": "12:12 sale", "client": "Miruzah"},
    {"cat": "video", "video": "assets/video/khussa-sale-envelope.mp4", "poster": "assets/video/khussa-sale-envelope.jpg", "title": "New Year sale: envelope", "client": "Firuz, khussa brand"},
    {"cat": "video", "video": "assets/video/khussa-sale-scroll.mp4", "poster": "assets/video/khussa-sale-scroll.jpg", "title": "New Year sale: product scroll", "client": "Firuz, khussa brand"},
    {"cat": "ads", "src": "khussa-sale-creative", "title": "Sales creative that generates 3M in sales", "client": "Firuz, khussa brand"},
    {"cat": "ads", "src": "reflect-teaser", "title": "Something is coming", "client": "Reflect"},
    {"cat": "social", "src": "khussa-grid", "title": "Instagram creative grid for Firuz, a new khussa brand based in Pakistan", "client": "Firuz, khussa brand"},
    {"cat": "social", "src": "reflect-grid", "title": "After for a fashion brand in pakistan", "client": "Reflect"},
    {"cat": "social", "src": "miruzah-grid", "title": "Minimal yet effective ! Keeping the brand’s branding and marketing it across soxial media", "client": "Miruzah"},
    {"cat": "social", "src": "realestate-grid", "title": "Instagram grid", "client": "Real estate brand"},
    {"cat": "social", "src": "reflect-profile", "title": "Before", "client": "Reflect"},
    { cat: "carousel", title: "$27 a lead: car removal Google Ads", client: "Hello Success", slides: ["hs-carremoval-1", "hs-carremoval-2", "hs-carremoval-3", "hs-carremoval-4", "hs-carremoval-5"] },
    { cat: "carousel", title: "Your funnel has holes", client: "Hello Success", slides: ["hs-funnel-1", "hs-funnel-2", "hs-funnel-3", "hs-funnel-4", "hs-funnel-5"] },
    { cat: "carousel", title: "AI didn't kill SEO", client: "Hello Success", slides: ["hs-aiseo-1", "hs-aiseo-2", "hs-aiseo-3", "hs-aiseo-4", "hs-aiseo-5"] },
    { cat: "carousel", title: "What agencies promise vs what to ask for", client: "Hello Success", slides: ["hs-agency-1", "hs-agency-2", "hs-agency-3", "hs-agency-4", "hs-agency-5"] },
    { cat: "carousel", title: "One call. Everything sorted.", client: "Quantum Telehealth", slides: ["qt-usecases-1", "qt-usecases-2", "qt-usecases-3", "qt-usecases-4", "qt-usecases-5"] },
    { cat: "carousel", title: "Burnt out is not a phase", client: "Quantum Telehealth", slides: ["qt-burnout-1", "qt-burnout-2", "qt-burnout-3", "qt-burnout-4"] },
    { cat: "carousel", title: "Now open in Lethbridge", client: "Quantum Medical Centre", square: true, slides: ["lethbridge-1", "lethbridge-2", "lethbridge-3", "lethbridge-4", "lethbridge-5"] },
    { cat: "carousel", title: "You're not losing to better businesses", client: "Hello Success", slides: ["hs-invisible-1", "hs-invisible-2", "hs-invisible-3", "hs-invisible-4", "hs-invisible-5"] },

    { cat: "ads", src: "towy-top-cash", title: "We buy cars. We tow.", client: "Towy, car removal" },
    { cat: "ads", src: "towy-paid-1hr", title: "Get paid in 1 hour", client: "Towy, car removal" },
    { cat: "ads", src: "towy-repairs", title: "Quoted $2,000+ for repairs?", client: "Towy, car removal" },
    { cat: "ads", src: "towy-estate", title: "Handling a loved one's estate?", client: "Towy, car removal" },
    { cat: "ads", src: "towy-zero-landfill", title: "Your car, zero landfill", client: "Towy, car removal" },
    { cat: "ads", src: "towy-driveway", title: "Reclaim your driveway", client: "Towy, car removal" },
    { cat: "ads", src: "towy-moving", title: "Moving house?", client: "Towy, car removal" },
    { cat: "ads", src: "towy-free-tow", title: "We tow it free", client: "Towy, car removal" },
    { cat: "ads", src: "towy-melbourne", title: "Scrap car, all over Melbourne", client: "Towy, car removal" },
    { cat: "ads", src: "cs-osce-struggling", title: "Struggling with OSCE stations?", client: "Clinicalscope" },
    { cat: "ads", src: "cs-acem-dark", title: "Master difficult conversations", client: "Clinicalscope" },
    { cat: "ads", src: "cs-acem-light", title: "Master difficult conversations, light", client: "Clinicalscope" },
    { cat: "ads", src: "cs-confidence", title: "Communicate with confidence", client: "Clinicalscope" },
    { cat: "ads", src: "cs-course-poster", title: "ACEM OSCE course poster", client: "Clinicalscope" },
    { cat: "ads", src: "cs-course-post-v2", title: "The right diagnosis still has to land", client: "Clinicalscope" },
    { cat: "ads", src: "yoski-halloween", title: "Let your pets steal the show", client: "Yoski" },
    { cat: "ads", src: "hospital-standee", title: "Hospital outdoor standee", client: "Healthcare outdoor concept" },
    { cat: "ads", src: "awk-nursing", title: "Nursing assistant admissions (Urdu)", client: "AWK Institute, Edu Hub" },

    { cat: "branding", src: "quantum-brand-board", title: "Brand identity", client: "Quantum Medical Centre" },
    { cat: "branding", src: "veyora-social-mockup", title: "Social media, built to be seen", client: "Veyora · my agency, co-founder" },
    { cat: "branding", src: "cafe-noir-board", title: "Visual direction", client: "Cafe Noir" },
    { cat: "branding", src: "edu-drive-brand", title: "Brand identity guide", client: "Education Drive Consultants" },
    { cat: "branding", src: "edu-drive-landing", title: "Landing page", client: "Education Drive Consultants" },
    { cat: "branding", src: "aysh-care-board", title: "Brand identity", client: "Aysh Care" },
    { cat: "branding", src: "haven-board", title: "Brand identity", client: "Haven cafe" },
    { cat: "branding", src: "navory-board", title: "Brand identity", client: "Navory dental" },
    { cat: "branding", src: "harmony-health-logo", title: "Logo", client: "Harmony Health" },

    { cat: "social", src: "quantum-ig-grid", title: "Instagram grid", client: "Quantum Telehealth" },
    { cat: "social", src: "hs-ig-grid", title: "Instagram grid", client: "Hello Success" },
    { cat: "social", src: "lethbridge-grid", title: "Instagram grid", client: "Quantum Medical Centre" },
    { cat: "social", src: "edu-drive-grid", title: "Instagram grid", client: "Education Drive Consultants" },
    { cat: "social", title: "Instagram grid redesign: new vs current", client: "NUML Lahore", square: false, slides: ["numl-grid-after", "numl-grid-before"] },
    { cat: "social", src: "cafe-noir-grid", title: "Instagram grid", client: "Cafe Noir" },
    { cat: "social", src: "cafe-noir-grid-2", title: "Instagram grid, set 2", client: "Cafe Noir" },
    { cat: "social", src: "navory-grid", title: "Instagram grid", client: "Navory dental" },
    { cat: "social", src: "webvision-grid", title: "Instagram grid", client: "Web Vision" },
    { cat: "social", src: "quantum-now-open", title: "Now open", client: "Quantum Medical Centre" },
    { cat: "social", src: "quantum-poster-bulkbill", title: "Fully bulk-billed", client: "Quantum Medical Centre" },
    { cat: "social", src: "quantum-poster-book", title: "Appointments available", client: "Quantum Medical Centre" },
    { cat: "social", src: "quantum-why-choose", title: "Why choose Quantum", client: "Quantum Telehealth" },

    { cat: "personal", src: "mwr-1", title: "Threads take", client: "Marketing With Rooj" },
    { cat: "personal", src: "mwr-6", title: "Threads take", client: "Marketing With Rooj" },
    { cat: "personal", src: "mwr-10", title: "Threads take", client: "Marketing With Rooj" },
    { cat: "personal", src: "mwr-5", title: "Threads take", client: "Marketing With Rooj" },
    { cat: "personal", src: "mwr-7", title: "Threads take", client: "Marketing With Rooj" },
    { cat: "personal", src: "mwr-9", title: "Threads take", client: "Marketing With Rooj" },
    { cat: "personal", src: "mwr-14", title: "Threads take", client: "Marketing With Rooj" },
    { cat: "personal", src: "mwr-24", title: "Threads take", client: "Marketing With Rooj" },

    { cat: "video", video: "assets/video/quantum-clinic-walkthrough.mp4", poster: "assets/video/quantum-clinic-walkthrough.jpg", title: "Clinic walkthrough", client: "Quantum Medical Centre", wide: true },
    { cat: "video", video: "assets/video/tawa-chatkhara-reel.mp4", poster: "assets/video/tawa-chatkhara-reel.jpg", title: "Ramadan offer reel", client: "Tawa Chatkhara" }
  ],

  /* Stores and websites. shots: image slugs (first is the cover). Empty shots shows a branded placeholder.
     offline: true hides the visit link (domain did not resolve on 24 Dec 2026). */
  websites: [
    { name: "BookNow.pk", url: "https://booknowpk.myshopify.com/", platform: "Shopify store", text: "Islamic and Urdu bookstore with bilingual search, WhatsApp ordering and cash on delivery across Pakistan.", shots: ["site-booknow"] },
    { name: "Sardar Shoes", url: "https://sardarshoe.com", platform: "Shopify store", text: "Footwear store for men, women and kids, with seasonal sale campaigns and WhatsApp support.", shots: ["site-sardar"] },
    { name: "Furor Jeans", url: "https://furorjeans.com", platform: "Shopify store", text: "Western clothing, footwear and accessories store.", shots: [], c1: "#1B1B1B", c2: "#3D4FE8" },
    { name: "Quantum Clinical Care", url: "https://quantumclinical.com.au", offline: true, platform: "WordPress website", text: "Multi-clinic healthcare site with online booking, clinic pages and a telehealth service.", shots: ["site-quantum", "site-quantum-clinics"] },
    { name: "Towy", url: "https://www.towy.au", platform: "Custom website", text: "Towing and roadside assistance website for an Australian car removal and towing brand.", shots: [], c1: "#1A1A1A", c2: "#E8A33D" }
  ],

  strategy: [
    { icon: "search", title: "Google Ads system for a telehealth launch", client: "Quantum Telehealth", text: "PPC market research, keyword and CPC analysis, budget tiers, an AHPRA-compliant asset playbook, a landing page brief and a regional Meta targeting plan." },
    { icon: "chart", title: "Social audit and next-month strategy", client: "Quantum Telehealth", text: "April results across Facebook and Instagram, seven problems found, and a human-first May plan with hooks and offline-to-online tactics." },
    { icon: "target", title: "Google Ads launch plan for a clinic", client: "CircVas Doctor", text: "A search-only campaign with four ad groups, conversion tracking, healthcare policy compliance and a phased budget from $20 a day." },
    { icon: "book", title: "Market, social and SEM audit", client: "Clinicalscope", text: "Brand audit, platform-by-platform social review, competitor and keyword research, and a month-one plan for four channels." },
    { icon: "funnel", title: "B2B lead generation on Meta", client: "ABPL", text: "An awareness to WhatsApp funnel for industrial coding and marking machinery, with three persona groups and industry targeting." },
    { icon: "spark", title: "12-month growth plan for an AI startup", client: "COPY-ME", text: "Positioning against ChatGPT and Jasper, five content pillars, a platform playbook, a PPC mix and a three-phase roadmap." }
  ],

  education: [
    ["Associate Degree in Communication", "University of Central Punjab"],
    ["Associate Degree in Business Management", "NUML, Lahore"]
  ],
  certifications: [
    ["Everything You Need to Know About TikTok Marketing", "Alison"],
    ["Social Media Marketing", "HubSpot"]
  ],

  /* Extra case study fields (by case id). cat: ads | social | branding sets which Work page button shows it. */
  caseDetails: {
    "roas-10": {"cat": "ads", "industry": "E-commerce", "objective": "Get more purchases for less ad money.", "concept": "Let the creative do the targeting work.", "contribution": "Creative strategy and Meta sales campaigns."},
    "purchases-500": {"cat": "ads", "industry": "E-commerce", "objective": "Get more purchases for less ad money.", "concept": "A creative strategy to lower cost per result.", "contribution": "Creative strategy and Meta sales campaigns."},
    "khussa-sale": {"cat": "ads", "industry": "Footwear e-commerce, Pakistan", "objective": "Drive sales for the New Year sale.", "concept": "Envelope, photo stack and product scroll: the offer arrives like something you want to open.", "contribution": "Sales creative."},
    "miruzah": {"cat": "social", "industry": "Footwear retail and e-commerce", "objective": "Sell the 12:12 sale in store and online.", "concept": "A deep red offer block that stays put while the product changes behind it.", "contribution": "Sale video and social creative."},
    "reflect": {"cat": "social", "industry": "Fashion, Pakistan", "objective": "Build anticipation and keep the brand consistent.", "contribution": "Social creative and grid."},
    "reel-strategy": {"cat": "social", "industry": "E-commerce", "objective": "Grow views on the store's Instagram.", "contribution": "Reel strategy."},
    "visa-funnel": {"cat": "ads", "industry": "Visa consultancy", "objective": "Turn paid interest into conversations that book.", "concept": "Several hooks and formats, each opening a WhatsApp chat instead of a weak instant form.", "contribution": "Rebuilt the funnel, tested the creatives and ran the campaigns."},
    "towing-leadgen": {"cat": "ads", "industry": "Towing and car removal, Australia", "objective": "Generate phone calls and booked pickups.", "concept": "Tighter intent: rewritten search ad copy, backed by exact and phrase match and negative keywords.", "contribution": "Google Ads lead generation."},
    "quantum": {"cat": "social", "industry": "Healthcare: telehealth and GP clinic, Australia", "objective": "Grow reach and bookings, and launch the new Lethbridge clinic.", "concept": "Human-first content: a brand face, behind the scenes, interactive stories and community posts.", "contribution": "Audit, strategy, content calendars, brand brief, reporting and the Google Ads system, through Hello Success."},
    "towy": {"cat": "ads", "industry": "Car removal, Australia", "objective": "Reach people at the moment they decide to get rid of a car.", "concept": "One ad for each reason to sell, held together by one brand system.", "contribution": "Creative angles and the nine-ad series."},
    "femine": {"cat": "ads", "industry": "Beauty e-commerce", "objective": "More sales and a higher order value from a large audience.", "concept": "Bundles as the offer, sold through creator and UGC content around the 11/11 sale.", "contribution": "Freelance: ad creatives, UGC and retention."},
    "habit-herbal": {"cat": "ads", "industry": "Herbal products e-commerce", "objective": "Get advertising live again and generate website orders.", "concept": "Five creative formats tested: UGC, product information, before and after, customer journey and testimonial.", "contribution": "Account fix, website conversion work and creative testing, at Advortex."},
    "car-removal-audit": {"cat": "ads", "industry": "Car removal, Sydney", "objective": "Find out why leads looked expensive and where the budget should go.", "contribution": "Google Ads audit and recommendations, through Hello Success."},
    "bac-whatsapp": {"cat": "ads", "industry": "Study-abroad consultancy", "objective": "Know which leads confirm, and where they come from.", "concept": "Click-to-WhatsApp: the ad opens the conversation.", "contribution": "Campaigns and WhatsApp automation, at Advortex."},
    "skin-chemistry": {"cat": "ads", "industry": "Skincare e-commerce", "objective": "Recover sales and win back shoppers who abandoned their cart.", "concept": "Trust first: testimonial and UGC creatives for retargeting.", "contribution": "Audit, five new creatives, bundles and retargeting, at Signific."},
    "tawa-chatkhara": {"cat": "social", "industry": "Fast food", "objective": "Buzz and orders for the Global Village branch.", "concept": "Small creators as the voice of the brand.", "contribution": "Creator community, barter collaborations and video, at Signific."},
    "clinicalscope": {"cat": "ads", "industry": "Clinical education, Australia", "objective": "A clear paid strategy and course creatives ready to run.", "concept": "Course ads that start with the learner's worry, such as OSCE communication stations.", "contribution": "Audit, research, strategy and creatives, through Hello Success."},
    "meadow-city": {"cat": "social", "industry": "Real estate", "objective": "Build trust online and launch the new block.", "concept": "Residents' content up front, the leadership's vision behind it, then a live event.", "contribution": "Freelance: social media, operations and the launch event."},
    "national-hospital": {"cat": "social", "industry": "Healthcare", "objective": "Bring in more patients and give them a reason to return.", "contribution": "Social media, outdoor, PR, lab offers and booking system support, at Signific."},
    "education-drive": {"cat": "branding", "industry": "Study-abroad consultancy, Lahore", "objective": "Look as trustworthy as the universities it sends students to.", "concept": "One identity carried from logo system to landing page to Instagram templates.", "contribution": "Brand guide, landing page design and social templates, through Hello Success."},
    "hello-success-brand": {"cat": "branding", "industry": "Marketing agency, Geelong", "objective": "Move the agency upmarket and bring in leads from health sector clients.", "concept": "A clean light-blue grid and educational carousels that end in a call to action.", "contribution": "Grid design, carousel writing and design, through Hello Success."},
    "numl": {"cat": "social", "industry": "University", "objective": "Make the feed consistent and recognisable.", "concept": "A calm editorial grid in navy and cream with one type system.", "contribution": "Instagram redesign: grid, templates and highlights."},
    "aysh-care": {"cat": "branding", "industry": "Healthcare brand", "objective": "An identity that works from an app icon to building signage.", "concept": "A figure icon that doubles as the letter Y.", "contribution": "Wordmark, icon, palette and applications."},
    "city-care": {"cat": "branding", "industry": "Hospital, outdoor concept", "objective": "Tell passers-by who the hospital is, why to trust it and how to book.", "concept": "A short promise above a doctor and patient photo, with the appointment line at eye level.", "contribution": "Standee concept and design."},
    "cafe-noir": {"cat": "branding", "industry": "Coffee brand", "objective": "A consistent visual direction for a calm, modern coffee brand.", "concept": "A brand that speaks in whispers: bold identity, minimal expression.", "contribution": "Visual direction and two Instagram grid sets."},
    "navory": {"cat": "branding", "industry": "Dental clinic", "objective": "A gentle, trustworthy identity and a feed to match.", "concept": "Soft greens, cream and blue, with a Spanish-language grid.", "contribution": "Logo, palette, applications and Instagram grid."},
    "web-vision": {"cat": "branding", "industry": "Marketing agency", "objective": "Stop looking like a traditional agency to clients and hires.", "concept": "Show the team: employee content, culture and behind the scenes.", "contribution": "Brand book through to execution."}
  }
};
