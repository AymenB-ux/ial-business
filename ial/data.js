/* ============================================================
   IAL Business Student Hub — data model
   HUB is injected at publish time with the asset base URL.
   Each lesson's assets live at `${HUB}/<slug>/s01.jpg … / ws01.jpg … / deck.pdf`
   ============================================================ */
window.HUB_DATA = {
  ui: { unitGroups: [ { label:"Year 12 · Units 1 and 2", ids:["u1","u2"] }, { label:"Year 13 · Units 3 and 4", ids:["u3","u4"] } ] },
  course: "International A Level Business (WBS11)",
  year: "Year 12 / 13",
  teacher: "Mr Aymen",

  /* ---- TOPIC GROUPS (square tiles on home) ---- */
  topics: [
    {
      id: "t11", code: "1.3.1", title: "Meeting customer needs",
      blurb: "The market, research & positioning", icon: "target",
      points: [
        { code: "1.3.1", heading: "The market", slug: "1_1_1_market", icon:"shop",
          keydef: "A market is any place where buyers and sellers meet to exchange goods and services for a price." },
        { code: "1.3.1", heading: "Market research", slug: "1_1_2_research", icon:"search",
          keydef: "Market research is gathering data about customers and competitors to make better business decisions." },
        { code: "1.3.1", heading: "Market positioning", slug: "1_1_3_positioning", icon:"map",
          keydef: "Market positioning is how a brand is seen by customers compared with rivals — often shown on a market map." },
      ]
    },
    {
      id: "t12", code: "1.3.2", title: "The market",
      blurb: "Demand, supply, price & elasticity", icon: "chart",
      points: [
        { code: "1.3.2", heading: "Demand", slug: "1_2_1_demand", icon:"down",
          keydef: "Demand is the quantity of a good consumers are willing and able to buy at each price in a period." },
        { code: "1.3.2", heading: "Supply", slug: "1_2_2_supply", icon:"up",
          keydef: "Supply is the quantity of a good producers are willing and able to sell at each price in a period." },
        { code: "1.3.2", heading: "Markets & equilibrium", slug: "1_2_3_markets", icon:"scale",
          keydef: "Equilibrium is the price where quantity demanded equals quantity supplied — the market clears." },
        { code: "1.3.2", heading: "Price elasticity of demand (PED)", slug: "1_2_4_ped", icon:"elastic",
          keydef: "PED measures how much quantity demanded responds to a change in price: % change in Qd ÷ % change in price." },
        { code: "1.3.2", heading: "Income elasticity of demand (YED)", slug: "1_2_5_yed", icon:"wallet",
          keydef: "YED measures how much demand responds to a change in income: % change in Qd ÷ % change in income." },
      ]
    },
    {
      id: "t13", code: "1.3.3", title: "Marketing mix & strategy",
      blurb: "Objectives, strategy & product design", icon: "mix",
      points: [
        { code: "1.3.3", heading: "Marketing objectives & strategy", slug: "1_3_3_1_objectives", icon:"flag",
          keydef: "Marketing objectives are measurable goals (e.g. grow market share); strategy is the plan to reach them across the market." },
        { code: "1.3.3", heading: "Product & service design", slug: "1_3_3_2_design", icon:"design",
          keydef: "The design mix balances function, aesthetics and cost — and increasingly, social and environmental trends." },
      ]
    },
    {
      id: "t14", code: "1.3.4", title: "Managing people",
      blurb: "Staffing, recruitment, structure, motivation & leadership", icon: "people",
      points: [
        { code: "1.3.4", heading: "Approaches to staffing", slug: "1_3_4_1_staffing", icon:"people",
          keydef: "Staff can be treated as an asset to invest in, or as a cost to keep down; a flexible workforce lets a firm change its labour to match demand." },
        { code: "1.3.4", heading: "Recruitment, selection & training", slug: "1_3_4_2_recruitment", icon:"search",
          keydef: "Recruitment attracts applicants, selection picks the best one, and training (induction, on-the-job, off-the-job) builds their skills." },
        { code: "1.3.4", heading: "Organisational design", slug: "1_3_4_3_design", icon:"chart",
          keydef: "Organisational design is how a business is structured: its hierarchy, chain of command, span of control and where decisions are made." },
        { code: "1.3.4", heading: "Motivation in theory & practice", slug: "1_3_4_4_motivation", icon:"up",
          keydef: "Motivation is what drives staff to work hard; firms use financial incentives and non-financial methods, shaped by Taylor, Mayo, Maslow and Herzberg." },
        { code: "1.3.4", heading: "Leadership", slug: "1_3_4_5_leadership", icon:"flag",
          keydef: "Leadership is setting direction and inspiring people; the style (autocratic, paternalistic, democratic, laissez-faire) should suit the task and team." },
      ]
    },
  ],

  /* ---- UNITS (top-level tabs on home) ----
     Each unit lists its spec topics. A topic with `id` links to a live topic in
     `topics` above (built lessons); a topic without `id` is a placeholder shown as
     "coming soon". Units 2–4 are placeholders until their lessons are built. */
  units: [
    { id:"u1", year:"Year 12", code:"Unit 1", qual:"WBS11", title:"Marketing and People", icon:"target",
      blurb:"Meeting customer needs, the market, marketing mix, people & entrepreneurs",
      topics:[
        { code:"1.3.1", title:"Meeting customer needs", id:"t11" },
        { code:"1.3.2", title:"The market", id:"t12" },
        { code:"1.3.3", title:"Marketing mix & strategy", id:"t13" },
        { code:"1.3.4", title:"Managing people", id:"t14" },
        { code:"1.3.5", title:"Entrepreneurs and leaders" },
      ] },
    { id:"u2", year:"Year 12", code:"Unit 2", qual:"WBS12", title:"Managing Business Activities", icon:"chart",
      blurb:"Raising finance, financial planning, managing finance & resources",
      topics:[
        { code:"2.3.1", title:"Planning a business and raising finance" },
        { code:"2.3.2", title:"Financial planning" },
        { code:"2.3.3", title:"Managing finance" },
        { code:"2.3.4", title:"Resource management" },
        { code:"2.3.5", title:"External influences" },
      ] },
    { id:"u3", year:"Year 13", code:"Unit 3", qual:"WBS13", title:"Business Decisions and Strategy", icon:"scale",
      blurb:"Objectives & strategy, growth, decision-making, change — synoptic",
      topics:[
        { code:"3.3.1", title:"Business objectives and strategy" },
        { code:"3.3.2", title:"Business growth" },
        { code:"3.3.3", title:"Decision-making techniques" },
        { code:"3.3.4", title:"Influences on business decisions" },
        { code:"3.3.5", title:"Assessing competitiveness" },
        { code:"3.3.6", title:"Managing change" },
      ] },
    { id:"u4", year:"Year 13", code:"Unit 4", qual:"WBS14", title:"Global Business", icon:"map",
      blurb:"Globalisation, global markets, global marketing & multinationals — synoptic",
      topics:[
        { code:"4.3.1", title:"Globalisation" },
        { code:"4.3.2", title:"Global markets and business expansion" },
        { code:"4.3.3", title:"Global marketing" },
        { code:"4.3.4", title:"Global industries & companies (MNCs)" },
      ] },
  ],

  /* ---- EXAM STRUCTURES ---- verified against the Edexcel IAL Business spec ---- */
  qualification: {
    note: "The full International A Level is four units. Each is a 2-hour, 80-mark, source-based paper worth 25%. Units 1 & 2 make up the International AS (IAS). This hub covers Unit 1.",
    units: [
      { code: "Unit 1 · WBS11", title: "Marketing and People", mins:120, marks:80, weight:"25% (50% of IAS)", note:"This hub", here:true },
      { code: "Unit 2 · WBS12", title: "Managing Business Activities", mins:120, marks:80, weight:"25% (50% of IAS)", note:"Same structure as Unit 1" },
      { code: "Unit 3 · WBS13", title: "Business Decisions and Strategy", mins:120, marks:80, weight:"25%", note:"Synoptic — assumes Units 1–2" },
      { code: "Unit 4 · WBS14", title: "Global Business", mins:120, marks:80, weight:"25%", note:"Synoptic — assumes Units 1–3" },
    ]
  },
  paper: {
    code: "WBS11",
    rows: [
      ["Unit 1", "Marketing and People — a source-based (data-response) paper."],
      ["Length", "2 hours · 80 marks · 25% of the International A Level (50% of the IAS)."],
      ["Section A", "30 marks — short and extended questions on the sources in Section A."],
      ["Section B", "30 marks — short and extended questions on the sources in Section B."],
      ["Section C", "20 marks — one extended essay (Evaluate) using the source(s)."],
      ["Sources", "A separate source booklet of extracts. Read the named extracts before each question."],
      ["Timing", "About 1.5 minutes per mark, leaving ~10 minutes to check."],
      ["Calculator", "Allowed."],
    ]
  },
  /* Command-word ladder (verified WBS11 mark scheme). minutes = 1.5 × marks. */
  /* The official Edexcel exemplar-responses PDF (Unit 1 WBS11). The candidate answers
     in it are page images, so the hub shows the real question, what each sample scored
     and the examiner's verdict in plain terms — and links out to the PDF for the answer
     images. Nothing is invented; every mark and comment is from this document. */
  cwExemplar: "https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Business/2018/Teaching-and-Learning-Materials/IAL_Business_WBS11_exemplar_responses.pdf",
  commandWords: [
    { word: "Define", marks: 2, slug: "define",
      wants: "State clearly what a term means — a precise one- or two-sentence definition.",
      strands: "Knowledge only",
      example: {
        qref: "Unit 1 (WBS11) · Q1(a)",
        question: "Define the term ‘qualitative research’. (2)",
        howMarked: "2 knowledge marks: 1 for what it is, 1 for how it is collected. No application or analysis — just a precise definition.",
        samples: [
          { grade: "2 / 2", level: "Full marks", verdict: "Said it gathers people’s attitudes, beliefs and intentions (mark 1) AND that it is collected through interviews or focus groups (mark 2). The examiner called it ‘a very good match to the mark scheme’." },
          { grade: "1 / 2", level: "Half marks", verdict: "Said it is about people’s views, opinions and feelings — that earns mark 1. It dropped the second mark because it never named a collection method. The fix: add ‘…gathered through interviews / focus groups’." }
        ],
        lesson: "For a 2-mark Define you need two distinct ideas, not one idea said twice. Here: what it is + how you get it."
      } },
    { word: "Calculate", marks: 4, slug: "calculate",
      wants: "Work out a value from the data. Show the formula and your working, then the answer with units.",
      strands: "Knowledge · Application · Analysis",
      example: {
        qref: "Unit 1 (WBS11) · Q1(b)",
        question: "Calculate the price elasticity of demand (PED) for a Superdry t-shirt if the price decreases by 10% and sales increase from 120,000 to 150,000. (4)",
        howMarked: "Marks for the formula, the % change in quantity, the working, and the final value. Working earns marks even if the final figure is wrong.",
        samples: [
          { grade: "4 / 4", level: "Full marks", verdict: "Showed every step and gave the answer as −2.5. The examiner called it ‘a perfect response, which included all the calculations’." },
          { grade: "3 / 4", level: "Dropped 1 mark", verdict: "Reached 2.5 but left off the minus sign. PED is always negative because price and demand move in opposite directions, so the missing ‘−’ cost the final mark. Always keep the sign." }
        ],
        lesson: "Show the formula and working — you bank marks for method even if the number is off. For PED, keep the negative sign."
      } },
    { word: "Analyse", marks: 6, slug: "analyse",
      wants: "Build two developed chains from the extract: point → because → this means → therefore. No judgement or conclusion.",
      strands: "Knowledge · Application · Analysis",
      example: {
        qref: "Unit 1 (WBS11) · Q1(c)",
        question: "Analyse how two different methods of primary research could help Superdry. (6)",
        howMarked: "Knowledge (name the method) + Application (tie it to THIS business — Superdry) + Analysis (develop the consequence). You need both halves applied and developed.",
        samples: [
          { grade: "6 / 6", level: "Full marks", verdict: "Named two methods, linked each to Superdry’s own context (its feminine range, quality vs value for money) AND developed a consequence such as pricing strategy. Knowledge + application + analysis, twice." },
          { grade: "4 / 6", level: "Lost the application marks", verdict: "Named questionnaires and interviews and developed the consequences — but never linked them to Superdry specifically, so it scored no application marks. Generic analysis caps you out." }
        ],
        lesson: "Analyse = chains, no judgement. The marks you’re most likely to lose are APPLICATION — every chain must mention the actual business, not just ‘a business’."
      } },
    { word: "Discuss", marks: 8, slug: "discuss",
      wants: "Examine both sides using the extract, then reach a short supported judgement. Marked in 3 levels.",
      strands: "Knowledge · Application · Analysis · Evaluation",
      example: {
        qref: "Unit 1 (WBS11) · Q1(d)",
        question: "Using the data in Extract B, discuss the likely impact of Superdry’s profit share plan on employee motivation. (8)",
        howMarked: "Marked in 3 levels. You need accurate knowledge, a developed chain of reasoning, the extract data USED (not just quoted), and a supported balance point.",
        samples: [
          { grade: "6 / 8", level: "Low Level 3", verdict: "Focused on motivation and behaviour and brought in the pay gap between senior and regular staff. The examiner said the chain was ‘a little underdeveloped, assertive and repetitive’ — right track, needed more depth." },
          { grade: "3 / 8", level: "Level 2", verdict: "Started on motivation but drifted into business impact (productivity), which earns nothing here — answer the question asked. It quoted the pay figures but didn’t build them into the argument." }
        ],
        lesson: "Answer the exact focus (motivation, not ‘the business’). Don’t just quote the data — use it in the chain. From 8 marks up, finish with a judgement."
      } },
    { word: "Assess", marks: 10, slug: "assess",
      wants: "Weigh the factors with developed chains, then judge which matters most and why. Marked in 4 levels.",
      strands: "Knowledge · Application · Analysis · Evaluation",
      example: {
        qref: "Unit 1 (WBS11) · Q1(e)",
        question: "T-shirts and hooded tops are Superdry’s cash cows. Assess the extent to which the Boston Matrix may help Superdry compete in the clothing market. (10)",
        howMarked: "Marked in 4 levels. Accurate knowledge with product examples, developed chains, THEN assessment — a judgement weighing how much it really helps.",
        samples: [
          { grade: "7 / 10", level: "Level 3", verdict: "Accurate, with a product example for each category and partly-developed cash-cow / question-mark reasoning — but no real assessment yet. To push higher: bring in competitors, the economy, managing the product life cycle." },
          { grade: "3 / 10", level: "Low Level 2", verdict: "Knew the categories and market share/growth, but labelled the t-shirts as ‘stars’ (weaker fit than cash cow) and never turned it into decision-making. Needed a judgement, e.g. some marketing is still needed to protect share." }
        ],
        lesson: "Knowledge and chains get you to Level 3. The top level needs the ASSESS part: a judgement on how much it matters, using wider factors."
      } },
    { word: "Evaluate", marks: 20, slug: "evaluate",
      wants: "A full essay: several developed arguments both ways, then a reasoned judgement — ‘it depends on…’.",
      strands: "Knowledge · Application · Analysis · Evaluation",
      example: {
        qref: "Unit 1 (WBS11) · Q3 (Section C essay)",
        question: "Function, aesthetics and cost of manufacture are elements of the design mix. Evaluate which of these is the most important element for manufacturers of smartphones. (20)",
        howMarked: "Marked in 4 levels over 20 marks. Cover all elements with logical chains, apply real case context (the source extracts), and reach a detailed, supported judgement.",
        samples: [
          { grade: "15 / 20", level: "Level 4", verdict: "Covered all three elements with logical chains and a balanced view, and argued a conclusion on cost of manufacture backed by the Apple reference. The examiner said it ‘meets most of the requirements of Level 4’; more case detail would lift it further." },
          { grade: "8 / 20", level: "Level 2", verdict: "The ‘function’ reasoning was incomplete and lacked case examples (e.g. the Galaxy Note 7), the aesthetics point was assertive, and the conclusion added no new argument. Thin context and an unsupported judgement held it down." }
        ],
        lesson: "20-markers reward range + support: develop every element, pin each point to real case evidence, and make the judgement decide — not just summarise."
      } },
  ],

  /* ---- FULL SPECIFICATION ---- Edexcel IAL Business (YBS11), all 4 units, real codes.
     Each unit: { code, title, note, topics:[{code, title, subs:[...]}] }. */
  spec: {
    note: "The complete Edexcel International A Level Business content, by unit. The tiles on the home screen cover Unit 1. Units 2–4 are listed in full so you can see the whole course.",
    units: [
      { code: "Unit 1", qual:"WBS11", title: "Marketing and People", here:true, topics: [
        { code:"1.3.1", title:"Meeting customer needs", subs:[
          "Meeting customer needs — markets, mass vs niche, market size & share, dynamic markets, risk & uncertainty",
          "Market research — purpose, primary vs secondary, ICT, sampling & bias",
          "Market positioning — product vs market orientation, market mapping, segmentation, differentiation & USP, added value" ]},
        { code:"1.3.2", title:"The market", subs:[
          "Demand — factors that shift demand",
          "Supply — factors that shift supply",
          "Markets — equilibrium, surplus & shortage, demand/supply diagrams",
          "Price elasticity of demand (PED) — calculation, factors, pricing & revenue",
          "Income elasticity of demand (YED) — calculation, normal vs inferior goods, uses" ]},
        { code:"1.3.3", title:"Marketing mix and strategy", subs:[
          "Marketing objectives & strategy — PLC & extension, Boston Matrix, 4 Ps, mass/niche/B2B/B2C, loyalty",
          "Product/service design — the design mix (function, aesthetics, cost) & social trends",
          "Promotion & branding — benefits of branding, ways to build a brand, viral/social/emotional",
          "Pricing strategies",
          "Distribution (place)" ]},
        { code:"1.3.4", title:"Managing people", subs:[
          "Approaches to staffing — asset vs cost, flexible working, dismissal & redundancy, bargaining",
          "Recruitment, selection & training",
          "Organisational design — tall, flat & matrix structures",
          "Motivation in theory & practice — Taylor, Mayo, Maslow, Herzberg; financial & non-financial",
          "Leadership — management vs leadership, styles" ]},
        { code:"1.3.5", title:"Entrepreneurs and leaders", subs:[
          "Role of an entrepreneur — set up, run & expand, risk & uncertainty",
          "Entrepreneurial motives & characteristics",
          "Business objectives — profit maximisation, survival, cash flow",
          "Business choices — opportunity cost & trade-offs" ]},
      ]},
      { code: "Unit 2", qual:"WBS12", title: "Managing Business Activities", topics: [
        { code:"2.3.1", title:"Planning a business and raising finance", subs:[
          "Planning — business plans reduce risk and help raise finance",
          "Internal finance — owners' savings, retained profit, selling assets",
          "External finance — loans, share capital, venture capital, overdrafts",
          "Forms of business — sole trader, partnership, company; growth paths",
          "Liability — whether owners' personal assets are at risk (limited vs unlimited)" ]},
        { code:"2.3.2", title:"Financial planning", subs:[
          "Sales, revenue & costs — volume, revenue, fixed and variable costs",
          "Sales forecasting — predicting sales and the factors that shift them",
          "Break-even — the output where total revenue equals total costs",
          "Cash flow — money in and out, and cash-flow forecasts",
          "Budgets — setting, controlling and comparing spend against targets" ]},
        { code:"2.3.3", title:"Managing finance", subs:[
          "Profit — gross, operating and net profit, and profit margins",
          "Liquidity — paying short-term debts; current and acid-test ratios",
          "Business failure — financial and non-financial causes, internal and external" ]},
        { code:"2.3.4", title:"Resource management", subs:[
          "Production, productivity & efficiency — methods, output per input, unit costs",
          "Capacity utilisation — the share of maximum output actually used",
          "Inventory control — stock levels, buffer stock, just-in-time",
          "Quality management — quality control, assurance, TQM, continuous improvement" ]},
        { code:"2.3.5", title:"External influences", subs:[
          "Economic influences — how economic change affects different businesses",
          "Legislation — the effect of laws, including protecting ideas",
          "The competitive environment — how rivals and market size shape decisions" ]},
      ]},
      { code: "Unit 3", qual:"WBS13", title: "Business Decisions and Strategy", topics: [
        { code:"3.3.1", title:"Business objectives and strategy", subs:[
          "Corporate objectives — the aims that shape the whole business",
          "Theories of corporate strategy — how firms plan to compete",
          "SWOT analysis — strengths, weaknesses, opportunities, threats",
          "Impact of external influences — how the outside environment shapes strategy" ]},
        { code:"3.3.2", title:"Business growth", subs:[
          "Growth — why and how businesses get bigger; economies of scale",
          "Organic growth — expanding using the firm's own resources",
          "Inorganic growth — mergers, takeovers and joint ventures",
          "Problems arising from growth — diseconomies of scale, overtrading" ]},
        { code:"3.3.3", title:"Decision-making techniques", subs:[
          "Quantitative sales forecasting — moving averages and trends",
          "Investment appraisal — payback, ARR and net present value",
          "Decision trees — mapping choices, probabilities and expected values",
          "Critical path analysis — scheduling a project's tasks and float" ]},
        { code:"3.3.4", title:"Influences on business decisions", subs:[
          "Corporate culture — the shared values and ways of working",
          "Stakeholder vs shareholder model — whose interests come first",
          "Business ethics — the moral side of business decisions" ]},
        { code:"3.3.5", title:"Assessing competitiveness", subs:[
          "Interpretation of financial statements — income statement & balance sheet",
          "Ratio analysis — profitability, liquidity, gearing and efficiency ratios",
          "Human resources — labour productivity, turnover and other HR measures" ]},
        { code:"3.3.6", title:"Managing change", subs:[
          "Key factors in change — causes and managing the impact of change",
          "Contingency planning — preparing for risks and the unexpected" ]},
      ]},
      { code: "Unit 4", qual:"WBS14", title: "Global Business", topics: [
        { code:"4.3.1", title:"Globalisation", subs:[
          "Growing economies — emerging markets and their rising importance",
          "International trade & business growth — why trade drives growth",
          "Factors increasing globalisation — technology, lower trade barriers, transport",
          "Protectionism — tariffs, quotas and other trade barriers",
          "Trading blocs — groups of countries that trade freely together" ]},
        { code:"4.3.2", title:"Global markets and business expansion", subs:[
          "Conditions that prompt trade — push and pull factors to go global",
          "Assessing a country as a market — demand, incomes and ease of entry",
          "Assessing a country as a production location — costs, skills, infrastructure",
          "Global mergers, takeovers & joint ventures — ways to expand abroad",
          "Global expansion & uncertainty — risks of moving into new markets" ]},
        { code:"4.3.3", title:"Global marketing", subs:[
          "Marketing — global vs local (adapting the mix across markets)",
          "Niche markets — serving a global niche segment",
          "Cultural & social factors — how culture shapes marketing abroad" ]},
        { code:"4.3.4", title:"Global industries & companies (MNCs)", subs:[
          "The impact of MNCs — benefits and drawbacks for host economies",
          "Ethics — pay and conditions, the environment, supply chains and marketing",
          "Controlling MNCs — how governments regulate multinationals" ]},
      ]},
    ]
  },
  /* External Pearson resources shown at the bottom of Exam structures */
  pearsonLinks: [
    { title:"Specification (YBS11)", sub:"Pearson qualifications", url:"https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/business-2018.html" },
    { title:"Past papers & mark schemes", sub:"Pearson qualifications", url:"https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/business-2018.html" },
    { title:"Course materials (exemplars & guides)", sub:"Pearson qualifications", url:"https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/business-2018.html#%2Ftab-TeachingandLearningMaterials" },
    { title:"Pearson assessment support page", sub:"Pearson website", url:"https://qualifications.pearson.com/en/support.html" },
  ],

  /* ---- EXAM PRACTICE ---- keyed by lesson slug.
     Timings scale at 1.5 min/mark: 2=3, 4=6, 6=9, 8=12, 10=15, 20=30.
     Each item: extract (array of {label, title, body}), question, marks,
     model (array of paragraphs), checklist (array), levels (array). */
  exams: {
    "1_2_4_ped": [
      {
        id: "ped6",
        marks: 6,
        source: "Q02c WBS11/01, Oct 2025",
        extracts: [
          { label: "Extract C", title: "Growth of the global fashion market",
            body: "The fashion market is a dynamic market and one of the largest markets in the world. New businesses are constantly entering the fashion market to attempt to benefit from its increasing global sales. Womenswear represents 53% of global spending on fashion, menswear is 31% and childrenswear is 16%.\n\nLeading fashion brands include: Louis Vuitton, Gucci, Zara, H&M, Uniqlo. Louis Vuitton is ranked as the best-performing fashion brand with a global brand value of $50bn. It sells high-priced, high-fashion clothing." },
          { label: "Extract E", title: "Shein and fast fashion",
            body: "Fast fashion involves clothing businesses copying high-fashion designs, mass-producing them at a low cost, and getting them to market quickly. It encourages consumers to continually update their clothing and throw away old clothing due to low pricing and rapidly-changing fashion. Chinese business Shein overtook Amazon as the most downloaded shopping app in the US in 2023. Shein uses a wide variety of suppliers to produce up to 10,000 new items of clothing a day." },
        ],
        question: "Analyse two factors that may affect the price elasticity of demand (PED) for clothes in the fashion market.",
        model: [
          "One factor is the availability of substitutes. The fashion market has many competing brands (Extract C lists Louis Vuitton, Zara, H&M, Uniqlo) and fast-fashion firms like Shein producing up to 10,000 new items a day (Extract E). Because close substitutes are easy to find, a consumer can switch brand if one raises its price. This makes demand price elastic (PED > 1): a price rise causes a more-than-proportional fall in quantity demanded as buyers move to a cheaper rival.",
          "A second factor is whether the item is a necessity or a luxury. Louis Vuitton sells high-priced, high-fashion clothing (Extract C) that is a luxury bought for its brand, not out of need. Luxury, brand-led items tend to have more inelastic demand because loyal customers are willing to pay the premium and have few equivalent substitutes, so a price rise causes only a small fall in quantity demanded (PED < 1). The degree of elasticity therefore differs across the market depending on how the product is positioned."
        ],
        checklist: [
          "Identified TWO distinct PED factors (e.g. substitutes; necessity vs luxury; % of income; brand/loyalty; time period).",
          "Used the extract — quoted or referred to specific evidence (brands, Shein's 10,000 items/day, Louis Vuitton's premium).",
          "Explained the CHAIN of logic for each factor (why it makes demand elastic or inelastic).",
          "Used the term PED correctly and linked to elastic (>1) or inelastic (<1).",
          "Two developed points, each a clear line of argument (not just a list)."
        ],
        levels: [
          { band: "Level 3 (5–6)", desc: "Two factors analysed with a logical chain, applied to the fashion market using the extract." },
          { band: "Level 2 (3–4)", desc: "Some analysis but chains underdeveloped, or only one factor developed, or weak application." },
          { band: "Level 1 (1–2)", desc: "Factors identified with little development or application." },
        ]
      }
    ],
    "1_2_1_demand": [
      {
        id: "dem6",
        marks: 6,
        source: "Q01c WBS11/01, Jan 2021",
        extracts: [
          { label: "Extract A", title: "Alibaba Group",
            body: "The Alibaba Group was established in 1999, inspired and led by entrepreneur Jack Ma. Its mission is 'to make it easy to do business anywhere.' The Group's first website allowed small Chinese exporters and entrepreneurs to sell internationally. It has grown into a global leader in online and mobile commerce — a world-recognised brand and the fastest-growing e-commerce business, employing thousands of people.\n\nIts three main websites are Alibaba, Taobao and Tmall. Transactions on its websites totalled $248bn in 2018, more than eBay and Amazon combined." },
        ],
        question: "Analyse two factors that may have increased demand for the Alibaba Group.",
        model: [
          "One factor is the growth of incomes and e-commerce in its markets. Alibaba is described as the fastest-growing e-commerce business, with transactions of $248bn in 2018 (Extract A). As more consumers gain internet access and rising incomes, online shopping becomes affordable to more people. This shifts the demand curve for Alibaba's services to the right, as a normal good whose demand rises as incomes and online activity grow.",
          "A second factor is Alibaba's strong brand and reputation. Extract A calls it a 'world-recognised brand.' A trusted brand reduces the perceived risk of buying online and encourages repeat use, so more buyers and sellers choose Alibaba's platforms over rivals. This increases demand at each price level, again shifting the demand curve outward and helping explain why its transaction value exceeds eBay and Amazon combined."
        ],
        checklist: [
          "Identified TWO distinct demand factors (e.g. incomes, population/market size, brand, advertising, substitutes/complements).",
          "Used Extract A — referred to specific evidence ($248bn, 'world-recognised brand', fastest-growing).",
          "Explained each as a SHIFT in demand (curve moves right), not a movement along it.",
          "Logical chain developed for each factor.",
          "Two developed points rather than a list of factors."
        ],
        levels: [
          { band: "Level 3 (5–6)", desc: "Two factors analysed with a logical chain, applied to Alibaba using the extract, framed as demand shifts." },
          { band: "Level 2 (3–4)", desc: "Some analysis but chains underdeveloped, or weak application / only one factor developed." },
          { band: "Level 1 (1–2)", desc: "Factors identified with little development or application." },
        ]
      }
    ],
  }
};

window.HUB_DATA.modelPapers = [
  { id:"mp_2026_jan", title:"January 2026 · WBS11/01", score:61, out:80, base:"assets/model_papers/mp_2026_jan", pages:16,
    sub:"Full student script, marked. Sections: A 23/30 · B 24/30 · C 14/20." },
  { id:"mp_2025_jan", title:"January 2025 · WBS11/01", score:62, out:80, base:"assets/model_papers/mp_2025_jan", pages:16,
    sub:"Full student script with the examiner's annotations. Sections: A 25/30 · B 21/30 · C 16/20." }
];

window.HUB_DATA.tracker = [
 {
  "id": "u1",
  "code": "Unit 1",
  "qual": "WBS11",
  "title": "Marketing and people",
  "topics": [
   {
    "code": "1.3.1",
    "title": "Meeting customer needs",
    "points": [
     {
      "id": "1.3.1.1",
      "n": 1,
      "title": "The market",
      "know": [
       "What a market is; the difference between mass markets and niche markets, and the pros/cons of each.",
       "Market size, market share and market growth — how to calculate and interpret them.",
       "The concept of adding value (turning inputs into outputs worth more than their cost) and ways to add value.",
       "The dynamic nature of markets: how online retailing, changing consumer tastes and innovation affect markets."
      ],
      "lesson": "1_1_1_market"
     },
     {
      "id": "1.3.1.2",
      "n": 2,
      "title": "Market research",
      "know": [
       "Primary vs secondary research, and qualitative vs quantitative data — uses, benefits and drawbacks.",
       "Methods of primary research (surveys, interviews, focus groups, observation) and secondary sources.",
       "Use of ICT and 'big data' in market research; the limitations of sampling and bias.",
       "Sampling: why a representative sample matters and the risks of an unrepresentative one."
      ],
      "lesson": "1_1_2_research"
     },
     {
      "id": "1.3.1.3",
      "n": 3,
      "title": "Market positioning",
      "know": [
       "Market mapping (perceptual maps) to identify gaps and position products against competitors.",
       "Competitive advantage and unique selling points (USPs) — how a business differentiates itself.",
       "How to add value and the importance of differentiation for survival and profit.",
       "Why a strong market position can be difficult to maintain."
      ],
      "lesson": "1_1_3_positioning"
     }
    ]
   },
   {
    "code": "1.3.2",
    "title": "The market",
    "points": [
     {
      "id": "1.3.2.1",
      "n": 1,
      "title": "Demand",
      "know": [
       "The factors that affect demand: price, incomes, substitutes/complements, fashion/tastes, advertising, external shocks.",
       "How to read and shift a demand curve (movement along vs shift of the curve).",
       "Interpreting how each factor increases or decreases demand for a product."
      ],
      "lesson": "1_2_1_demand"
     },
     {
      "id": "1.3.2.2",
      "n": 2,
      "title": "Supply",
      "know": [
       "Factors that affect supply: costs of production, new technology, indirect taxes, subsidies, external shocks.",
       "How to read and shift a supply curve.",
       "Linking changes in supply to business decisions and prices."
      ],
      "lesson": "1_2_2_supply"
     },
     {
      "id": "1.3.2.3",
      "n": 3,
      "title": "Markets (equilibrium)",
      "know": [
       "Equilibrium price and quantity — where demand meets supply.",
       "How shifts in demand or supply create surpluses/shortages and move the equilibrium.",
       "The relationship between supply and demand and how prices allocate resources."
      ],
      "lesson": "1_2_3_markets"
     },
     {
      "id": "1.3.2.4",
      "n": 4,
      "title": "Price elasticity of demand (PED)",
      "know": [
       "Formula: PED = % change in quantity demanded ÷ % change in price (value is usually negative).",
       "Price elastic (>1) vs price inelastic (<1) demand and the factors that influence PED.",
       "The impact of PED on a firm's pricing decisions and total revenue."
      ],
      "lesson": "1_2_4_ped"
     },
     {
      "id": "1.3.2.5",
      "n": 5,
      "title": "Income elasticity of demand (YED)",
      "know": [
       "Formula: YED = % change in quantity demanded ÷ % change in income.",
       "Normal goods (positive YED), inferior goods (negative YED) and luxury vs necessity.",
       "How YED helps firms plan for booms and recessions and manage a product portfolio."
      ],
      "lesson": "1_2_5_yed"
     }
    ]
   },
   {
    "code": "1.3.3",
    "title": "Marketing mix and strategy",
    "points": [
     {
      "id": "1.3.3.1",
      "n": 1,
      "title": "Marketing objectives and strategy",
      "know": [
       "Marketing objectives and how they link to a firm's overall aims.",
       "The product life cycle and extension strategies; the Boston Matrix and managing a product portfolio.",
       "How the elements of the marketing mix (4Ps) work together and influence each other.",
       "Marketing strategies for mass vs niche markets, and B2B vs B2C.",
       "How and why marketing strategy changes as a product moves through its life cycle and as markets change."
      ],
      "lesson": "1_3_3_1_objectives"
     },
     {
      "id": "1.3.3.2",
      "n": 2,
      "title": "Product/service design",
      "know": [
       "Design mix: function, aesthetics and economic manufacture (cost).",
       "Changes in the design mix to reflect social trends — sustainability, ethical sourcing, waste minimisation.",
       "How good design adds value and supports a USP."
      ],
      "lesson": "1_3_3_2_design"
     },
     {
      "id": "1.3.3.3",
      "n": 3,
      "title": "Promotion and branding",
      "know": [
       "Types of promotion (advertising, sponsorship, PR, sales promotions, direct/digital marketing).",
       "Types of branding (manufacturer, own label, generic) and the benefits of strong branding.",
       "Ways to build a brand and changes in branding/promotion to reflect social trends (viral, emotional, social media marketing)."
      ]
     },
     {
      "id": "1.3.3.4",
      "n": 4,
      "title": "Pricing strategies",
      "know": [
       "Strategies: cost-plus, price skimming, penetration, predatory, competitive, psychological, loss leader.",
       "Factors determining the appropriate pricing strategy (e.g. number of competitors, market segment, costs, product life cycle).",
       "How technology (price comparison sites, online retailing) has changed pricing."
      ]
     },
     {
      "id": "1.3.3.5",
      "n": 5,
      "title": "Distribution",
      "know": [
       "Channels of distribution: producer to consumer, via retailers, wholesalers, and multi-channel.",
       "Distribution to consumer markets vs business markets.",
       "The growing role of e-commerce and the impact of digital distribution."
      ]
     }
    ]
   },
   {
    "code": "1.3.4",
    "title": "Managing people",
    "points": [
     {
      "id": "1.3.4.1",
      "n": 1,
      "title": "Approaches to staffing",
      "know": [
       "Staff as an asset vs staff as a cost; flexible workforce (multi-skilling, part-time/temporary, flexible hours, home/remote working).",
       "Distinction between dismissal and redundancy.",
       "Employer/employee relationships and individual vs collective bargaining."
      ],
      "lesson": "1_3_4_1_staffing"
     },
     {
      "id": "1.3.4.2",
      "n": 2,
      "title": "Recruitment, selection and training",
      "know": [
       "Recruitment process; internal vs external recruitment (costs and benefits).",
       "Types of training: induction, on-the-job and off-the-job training.",
       "How training links to motivation, retention and productivity."
      ],
      "lesson": "1_3_4_2_recruitment"
     },
     {
      "id": "1.3.4.3",
      "n": 3,
      "title": "Organisational design",
      "know": [
       "Structure terms: hierarchy, chain of command, span of control, delayering, centralised vs decentralised.",
       "Types of structure: tall vs flat, and matrix structures.",
       "The impact of different structures on communication, motivation and decision-making."
      ],
      "lesson": "1_3_4_3_design"
     },
     {
      "id": "1.3.4.4",
      "n": 4,
      "title": "Motivation in theory and practice",
      "know": [
       "Theories: Taylor (scientific management), Mayo (human relations), Maslow (hierarchy of needs), Herzberg (two-factor theory).",
       "Financial incentives: piecework, commission, bonus, profit share, performance-related pay.",
       "Non-financial techniques: delegation, consultation, empowerment, team working, job enrichment/enlargement/rotation."
      ],
      "lesson": "1_3_4_4_motivation"
     },
     {
      "id": "1.3.4.5",
      "n": 5,
      "title": "Leadership",
      "know": [
       "Distinction between management and leadership.",
       "Leadership styles: autocratic, paternalistic, democratic and laissez-faire.",
       "How the appropriate style depends on the situation, task and team."
      ],
      "lesson": "1_3_4_5_leadership"
     }
    ]
   },
   {
    "code": "1.3.5",
    "title": "Entrepreneurs and leaders",
    "points": [
     {
      "id": "1.3.5.1",
      "n": 1,
      "title": "Role of an entrepreneur",
      "know": [
       "Creating and setting up a business; running and expanding/developing a business.",
       "Innovation within a business (intrapreneurship).",
       "Barriers to entrepreneurship and anticipating/managing risk."
      ]
     },
     {
      "id": "1.3.5.2",
      "n": 2,
      "title": "Entrepreneurial motives and characteristics",
      "know": [
       "Characteristics and skills of successful entrepreneurs.",
       "Reasons why people set up businesses (financial and non-financial motives).",
       "The role of luck and the importance of risk-taking."
      ]
     },
     {
      "id": "1.3.5.3",
      "n": 3,
      "title": "Business objectives",
      "know": [
       "Objectives: survival, profit maximisation, sales maximisation, market share, cost efficiency, employee welfare, customer satisfaction, social objectives.",
       "Why objectives differ between businesses and change over time.",
       "How objectives translate into decisions and strategy."
      ]
     },
     {
      "id": "1.3.5.4",
      "n": 4,
      "title": "Business choices",
      "know": [
       "Opportunity cost and the idea of trade-offs in decision-making.",
       "Choosing between options; the concept of potential returns vs risk.",
       "How limited resources force prioritisation."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "u2",
  "code": "Unit 2",
  "qual": "WBS12",
  "title": "Managing business activities",
  "topics": [
   {
    "code": "2.3.1",
    "title": "Planning a business and raising finance",
    "points": [
     {
      "id": "2.3.1.1",
      "n": 1,
      "title": "Planning",
      "know": [
       "The purpose and content of a business plan and how it helps raise finance.",
       "The relevance and uses of a business plan, and its limitations (it is only as good as its assumptions)."
      ]
     },
     {
      "id": "2.3.1.2",
      "n": 2,
      "title": "Internal finance",
      "know": [
       "Sources: owner's capital (personal savings), retained profit, sale of assets.",
       "Benefits and drawbacks of each internal source.",
       "When internal finance is appropriate vs when external is needed."
      ]
     },
     {
      "id": "2.3.1.3",
      "n": 3,
      "title": "External finance",
      "know": [
       "Sources: family/friends, banks, peer-to-peer funding, business angels, crowd funding, other businesses.",
       "Methods of finance: loans, share capital, venture capital, overdrafts, leasing, trade credit, grants.",
       "Choosing the most suitable source/method for the situation (cost, control, risk, time)."
      ]
     },
     {
      "id": "2.3.1.4",
      "n": 4,
      "title": "Forms of business",
      "know": [
       "Sole trader, partnership, private limited company (Ltd), public limited company (plc).",
       "Other forms: not-for-profit / social enterprises, and the move from private to public (stock market flotation).",
       "How the form of business affects control, the finance available and risk."
      ]
     },
     {
      "id": "2.3.1.5",
      "n": 5,
      "title": "Liability",
      "know": [
       "Limited vs unlimited liability and its effect on the owner's personal risk.",
       "The implications of liability for sources of finance available to a business.",
       "Why incorporation changes the relationship between owner and business."
      ]
     }
    ]
   },
   {
    "code": "2.3.2",
    "title": "Financial planning",
    "points": [
     {
      "id": "2.3.2.1",
      "n": 1,
      "title": "Sales, revenue and costs",
      "know": [
       "Sales volume vs sales revenue; Revenue = price × quantity sold.",
       "Fixed costs, variable costs, total costs and average cost.",
       "Calculating and interpreting these figures."
      ]
     },
     {
      "id": "2.3.2.2",
      "n": 2,
      "title": "Sales forecasting",
      "know": [
       "Purpose of sales forecasts and the factors affecting them (consumer trends, economic variables, competitor actions).",
       "Difficulties of forecasting sales accurately.",
       "How forecasts feed into financial planning and decision-making."
      ]
     },
     {
      "id": "2.3.2.3",
      "n": 3,
      "title": "Break-even",
      "know": [
       "Contribution per unit = selling price − variable cost per unit; break-even output = fixed costs ÷ contribution.",
       "Constructing and interpreting break-even charts; margin of safety.",
       "The strengths and weaknesses (limitations) of break-even analysis."
      ]
     },
     {
      "id": "2.3.2.4",
      "n": 4,
      "title": "Cash flow",
      "know": [
       "Cash flow forecasts: structure, calculating net cash flow and closing balance.",
       "The difference between cash flow and profit, and the causes/effects of cash flow problems."
      ]
     },
     {
      "id": "2.3.2.5",
      "n": 5,
      "title": "Budgets",
      "know": [
       "Types: income (revenue), expenditure and profit budgets; zero-based vs historical budgeting.",
       "Variance analysis: favourable vs adverse variances.",
       "The benefits and drawbacks of budgeting and what variances tell managers."
      ]
     }
    ]
   },
   {
    "code": "2.3.3",
    "title": "Managing finance",
    "points": [
     {
      "id": "2.3.3.1",
      "n": 1,
      "title": "Profit",
      "know": [
       "Gross profit, operating profit and profit for the year (net profit) — how they differ.",
       "Profit margins (gross, operating, net) and how to calculate/interpret them.",
       "Ways to improve profits and profitability, and the distinction between profit and profitability."
      ]
     },
     {
      "id": "2.3.3.2",
      "n": 2,
      "title": "Liquidity",
      "know": [
       "What liquidity means; current ratio and acid-test ratio (calculation and interpretation).",
       "The structure of the statement of financial position (balance sheet).",
       "How to improve working capital and manage liquidity."
      ]
     },
     {
      "id": "2.3.3.3",
      "n": 3,
      "title": "Business failure",
      "know": [
       "Internal causes of failure (poor management, cash flow problems, overtrading, lack of planning).",
       "External causes of failure (recession, new competition, changing tastes, rising costs).",
       "Why most failures relate to cash flow / lack of liquidity rather than lack of profit."
      ]
     }
    ]
   },
   {
    "code": "2.3.4",
    "title": "Resource management",
    "points": [
     {
      "id": "2.3.4.1",
      "n": 1,
      "title": "Production, productivity and efficiency",
      "know": [
       "Methods of production: job, batch and flow production.",
       "Productivity, efficiency, labour productivity and how to improve them.",
       "Distinction between labour-intensive and capital-intensive production."
      ]
     },
     {
      "id": "2.3.4.2",
      "n": 2,
      "title": "Capacity utilisation",
      "know": [
       "Capacity utilisation = (actual output ÷ maximum possible output) × 100.",
       "The importance of capacity utilisation and the implications of under-utilisation.",
       "Ways of improving capacity utilisation (e.g. rationalisation, subcontracting, increasing sales)."
      ]
     },
     {
      "id": "2.3.4.3",
      "n": 3,
      "title": "Inventory control",
      "know": [
       "Interpreting stock control charts (buffer stock, reorder level, reorder quantity, lead time).",
       "Just-in-time (JIT) vs just-in-case stock management.",
       "Managing waste and the implications of poor stock management."
      ]
     },
     {
      "id": "2.3.4.4",
      "n": 4,
      "title": "Quality management",
      "know": [
       "Quality control vs quality assurance; concept of Total Quality Management (TQM).",
       "The importance and benefits of quality and consequences of poor quality.",
       "Methods of improving quality and the difficulty of maintaining it."
      ]
     }
    ]
   },
   {
    "code": "2.3.5",
    "title": "External influences",
    "points": [
     {
      "id": "2.3.5.1",
      "n": 1,
      "title": "Economic influences",
      "know": [
       "Key variables: inflation, exchange rates, interest rates, taxation, the business cycle (boom/recession).",
       "How changes in each variable affect costs, revenues and business decisions.",
       "The impact of fiscal and monetary policy on businesses."
      ]
     },
     {
      "id": "2.3.5.2",
      "n": 2,
      "title": "Legislation",
      "know": [
       "Consumer protection and employee protection (employment) law.",
       "Environmental and health & safety legislation.",
       "The costs and benefits of legislation for businesses."
      ]
     },
     {
      "id": "2.3.5.3",
      "n": 3,
      "title": "The competitive environment",
      "know": [
       "How competition affects costs, prices and decisions.",
       "The impact of operating in competitive vs less competitive markets.",
       "How businesses respond to competition to remain successful."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "u3",
  "code": "Unit 3",
  "qual": "WBS13",
  "title": "Business decisions and strategy",
  "topics": [
   {
    "code": "3.3.1",
    "title": "Business objectives and strategy",
    "points": [
     {
      "id": "3.3.1.1",
      "n": 1,
      "title": "Corporate objectives",
      "know": [
       "The hierarchy: mission → corporate objectives → functional/departmental objectives.",
       "How corporate objectives influence functional decision-making across the business.",
       "Reasons why objectives might change over time (internal and external triggers)."
      ]
     },
     {
      "id": "3.3.1.2",
      "n": 2,
      "title": "Theories of corporate strategy",
      "know": [
       "Distinction between strategy and tactics.",
       "Porter's strategic matrix: cost leadership, differentiation and focus strategies.",
       "Ansoff's matrix: market penetration, product development, market development, diversification (and the level of risk in each).",
       "How a chosen strategy aims to build sustainable competitive advantage."
      ]
     },
     {
      "id": "3.3.1.3",
      "n": 3,
      "title": "SWOT analysis",
      "know": [
       "Internal strengths and weaknesses vs external opportunities and threats.",
       "Using SWOT to assess a business's current strategic position.",
       "The value and limitations of SWOT analysis."
      ]
     },
     {
      "id": "3.3.1.4",
      "n": 4,
      "title": "Impact of external influences",
      "know": [
       "Political and legal change (e.g. taxation, government intervention, employment, environment, competition policy, infrastructure).",
       "The impact of these external influences on functional areas and overall strategy.",
       "How businesses respond to opportunities and threats from the external environment (PESTLE)."
      ]
     }
    ]
   },
   {
    "code": "3.3.2",
    "title": "Business growth",
    "points": [
     {
      "id": "3.3.2.1",
      "n": 1,
      "title": "Growth",
      "know": [
       "Reasons for growth and the difference between internal (organic) and external (inorganic) growth.",
       "Economies of scale (internal & external) and diseconomies of scale; the experience curve.",
       "The risks and rewards of growth, including overtrading."
      ]
     },
     {
      "id": "3.3.2.2",
      "n": 2,
      "title": "Organic growth",
      "know": [
       "Methods of organic growth.",
       "Advantages and disadvantages of organic growth compared with external growth.",
       "When organic growth is the more appropriate route."
      ]
     },
     {
      "id": "3.3.2.3",
      "n": 3,
      "title": "Inorganic growth",
      "know": [
       "Mergers, takeovers and joint ventures as ways to grow externally.",
       "Reasons for and types of integration: horizontal, vertical (forward/backward) and conglomerate.",
       "The financial and other risks and rewards of mergers/takeovers.",
       "Why many mergers fail to deliver expected benefits."
      ]
     },
     {
      "id": "3.3.2.4",
      "n": 4,
      "title": "Problems arising from growth",
      "know": [
       "Diseconomies of scale and internal communication problems.",
       "Overtrading and its consequences.",
       "Greiner's model of growth (growth through stages and crises)."
      ]
     }
    ]
   },
   {
    "code": "3.3.3",
    "title": "Decision-making techniques",
    "points": [
     {
      "id": "3.3.3.1",
      "n": 1,
      "title": "Quantitative sales forecasting",
      "know": [
       "Time-series analysis: calculating moving averages and identifying the trend, seasonal and cyclical variations.",
       "Scatter graphs, line of best fit and extrapolation.",
       "The limitations of quantitative forecasting."
      ]
     },
     {
      "id": "3.3.3.2",
      "n": 2,
      "title": "Investment appraisal",
      "know": [
       "Payback period, average rate of return (ARR), and net present value (NPV) using discounted cash flow.",
       "How to calculate and interpret each method.",
       "Strengths and limitations of each technique and the role of qualitative factors."
      ]
     },
     {
      "id": "3.3.3.3",
      "n": 3,
      "title": "Decision trees",
      "know": [
       "Calculating expected values and net gains from a decision tree.",
       "Using probabilities to choose between options.",
       "Advantages and limitations of decision trees."
      ]
     },
     {
      "id": "3.3.3.4",
      "n": 4,
      "title": "Critical path analysis",
      "know": [
       "Drawing and interpreting networks; calculating earliest start times (EST) and latest finish times (LFT).",
       "Identifying the critical path and calculating total float.",
       "The value and limitations of CPA for project management."
      ]
     }
    ]
   },
   {
    "code": "3.3.4",
    "title": "Influences on business decisions",
    "points": [
     {
      "id": "3.3.4.1",
      "n": 1,
      "title": "Corporate culture",
      "know": [
       "Strong vs weak cultures and the classification of cultures (e.g. Handy: power, role, task, person).",
       "Reasons for and problems of changing organisational culture.",
       "The impact of culture on performance and behaviour."
      ]
     },
     {
      "id": "3.3.4.2",
      "n": 2,
      "title": "Stakeholder model vs shareholder model",
      "know": [
       "The difference between the shareholder and stakeholder concepts.",
       "Potential conflicts between stakeholder and shareholder interests.",
       "How businesses respond to and balance stakeholder demands."
      ]
     },
     {
      "id": "3.3.4.3",
      "n": 3,
      "title": "Business ethics",
      "know": [
       "Ethics of strategic decisions and the potential trade-off between profit and ethics.",
       "Ethical issues: pay/rewards, environment, supply chain, marketing.",
       "Corporate social responsibility (CSR) and its costs/benefits."
      ]
     }
    ]
   },
   {
    "code": "3.3.5",
    "title": "Assessing competitiveness",
    "points": [
     {
      "id": "3.3.5.1",
      "n": 1,
      "title": "Interpretation of financial statements",
      "know": [
       "The income statement (statement of comprehensive income) and the balance sheet (statement of financial position).",
       "How different stakeholders use financial statements.",
       "The limitations of financial statements."
      ]
     },
     {
      "id": "3.3.5.2",
      "n": 2,
      "title": "Ratio analysis",
      "know": [
       "Return on capital employed (ROCE), current ratio, gearing ratio.",
       "Efficiency ratios: inventory (stock) turnover, payables days, receivables days.",
       "Calculation, interpretation and the limitations of ratio analysis."
      ]
     },
     {
      "id": "3.3.5.3",
      "n": 3,
      "title": "Human resources",
      "know": [
       "Calculating labour productivity, labour turnover and retention, labour cost per unit, absenteeism.",
       "How to interpret these figures and ways to improve them.",
       "HR strategies to improve competitiveness."
      ]
     }
    ]
   },
   {
    "code": "3.3.6",
    "title": "Managing change",
    "points": [
     {
      "id": "3.3.6.1",
      "n": 1,
      "title": "Key factors in change",
      "know": [
       "Internal and external causes of change.",
       "The effects of change on a business and its stakeholders.",
       "Managing change: organisational culture, size of organisation and time/speed of change.",
       "The value of flexible/agile organisation and effective knowledge & information management.",
       "Managing resistance to change."
      ]
     },
     {
      "id": "3.3.6.2",
      "n": 2,
      "title": "Contingency planning",
      "know": [
       "Managing risk: contingency and business continuity planning, and why firms prepare for the unexpected.",
       "The importance of, and difficulties in, planning for risks that are hard to predict.",
       "How planning ahead reduces the damage when a crisis or sudden change hits."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "u4",
  "code": "Unit 4",
  "qual": "WBS14",
  "title": "Global business",
  "topics": [
   {
    "code": "4.3.1",
    "title": "Globalisation",
    "points": [
     {
      "id": "4.3.1.1",
      "n": 1,
      "title": "Growing economies",
      "know": [
       "Indicators of growth: GDP and GDP per capita.",
       "The impact of economic growth on businesses and individuals.",
       "Growth of developing/emerging economies (e.g. BRICS, MINT) and the implications for trade."
      ]
     },
     {
      "id": "4.3.1.2",
      "n": 2,
      "title": "International trade and business growth",
      "know": [
       "Exports vs imports and the link between specialisation and competitive advantage.",
       "The importance of trade for business growth.",
       "Foreign direct investment (FDI) and its role."
      ]
     },
     {
      "id": "4.3.1.3",
      "n": 3,
      "title": "Factors contributing to increased globalisation",
      "know": [
       "Reductions in trade barriers and political change.",
       "Reduced cost of transport and communication; increased investment flows and migration.",
       "Growth of the global labour force and the rising significance of transnational companies."
      ]
     },
     {
      "id": "4.3.1.4",
      "n": 4,
      "title": "Protectionism",
      "know": [
       "Tariffs, import quotas and other trade barriers (legislation, domestic subsidies).",
       "Arguments for protectionism (e.g. protecting infant/declining industries, jobs).",
       "Arguments against protectionism and its impact on businesses."
      ]
     },
     {
      "id": "4.3.1.5",
      "n": 5,
      "title": "Trading blocs",
      "know": [
       "The expansion of trading blocs (e.g. EU, USMCA, ASEAN).",
       "The impact of trading blocs and free-trade agreements on businesses.",
       "Opportunities and threats of operating inside/outside a bloc."
      ]
     }
    ]
   },
   {
    "code": "4.3.2",
    "title": "Global markets and business expansion",
    "points": [
     {
      "id": "4.3.2.1",
      "n": 1,
      "title": "Conditions that prompt trade",
      "know": [
       "Push factors (saturated home markets, competition) and pull factors (economies of scale, risk spreading).",
       "Offshoring and outsourcing — meaning and reasons.",
       "Why businesses choose to expand internationally."
      ]
     },
     {
      "id": "4.3.2.2",
      "n": 2,
      "title": "Assessing a country as a market",
      "know": [
       "Levels and growth of disposable income; ease of doing business.",
       "Infrastructure, political stability and exchange rates.",
       "How these factors affect the attractiveness of a market."
      ]
     },
     {
      "id": "4.3.2.3",
      "n": 3,
      "title": "Assessing a country as a production location",
      "know": [
       "Costs of production, skills and availability of labour, infrastructure.",
       "Location within a trading bloc, government incentives, ease of doing business.",
       "Natural resources, political stability and exchange rates."
      ]
     },
     {
      "id": "4.3.2.4",
      "n": 4,
      "title": "Reasons for global mergers, takeovers or joint ventures",
      "know": [
       "Spreading risk across countries/regions and entering new markets or trade blocs.",
       "Acquiring national/international brand names or patents and securing resources/supplies.",
       "Maintaining or increasing global competitiveness."
      ]
     },
     {
      "id": "4.3.2.5",
      "n": 5,
      "title": "Global expansion and uncertainty",
      "know": [
       "The risks of expanding abroad: exchange rate movements, political instability and economic change in the host country.",
       "How exchange rate changes affect a firm's costs, prices and competitiveness overseas.",
       "How businesses reduce the risk of global expansion, and weigh the potential returns against the uncertainty."
      ]
     }
    ]
   },
   {
    "code": "4.3.3",
    "title": "Global marketing",
    "points": [
     {
      "id": "4.3.3.1",
      "n": 1,
      "title": "Marketing",
      "know": [
       "Global marketing strategy and global localisation ('glocalisation').",
       "Different approaches: domestic/ethnocentric, mixed and international marketing.",
       "Applying the marketing mix (4Ps) to global markets."
      ]
     },
     {
      "id": "4.3.3.2",
      "n": 2,
      "title": "Niche markets",
      "know": [
       "How firms identify and target niche markets internationally.",
       "How cultural diversity can create new niche opportunities.",
       "The benefits and risks of a global niche strategy."
      ]
     },
     {
      "id": "4.3.3.3",
      "n": 3,
      "title": "Cultural/social factors",
      "know": [
       "Cultural differences and the risks of inappropriate or inadequate market research.",
       "Language and translation issues; inappropriate branding and promotion.",
       "Different tastes and the need to adapt products/marketing to local cultures."
      ]
     }
    ]
   },
   {
    "code": "4.3.4",
    "title": "Global industries and companies (MNCs)",
    "points": [
     {
      "id": "4.3.4.1",
      "n": 1,
      "title": "The impact of MNCs",
      "know": [
       "Impact on the local economy: employment, local businesses, infrastructure, the multiplier effect.",
       "Impact on the national economy: balance of payments, technology/skills transfer, tax revenues.",
       "Transfer pricing and the issue of MNCs minimising tax."
      ]
     },
     {
      "id": "4.3.4.2",
      "n": 2,
      "title": "Ethics",
      "know": [
       "Pay and working conditions; potential exploitation of labour.",
       "Environmental considerations and supply-chain responsibilities.",
       "Marketing to potentially vulnerable consumers in less developed economies."
      ]
     },
     {
      "id": "4.3.4.3",
      "n": 3,
      "title": "Controlling MNCs",
      "know": [
       "Political and legal control of multinational companies.",
       "The role of pressure groups, social media and consumer power.",
       "Why MNCs can be difficult for individual governments to control."
      ]
     }
    ]
   }
  ]
 }
];

window.HUB_DATA.sow = [
 {
  "id": "y12",
  "label": "Year 12",
  "years": "2027–28",
  "units": "Units 1 and 2",
  "terms": [
   {
    "title": "Autumn term · Unit 1 Marketing and people",
    "unit": "u1",
    "weeks": [
     {
      "wc": "2027-09-06",
      "type": "teach",
      "n": 1,
      "items": [
       "1.3.1.1"
      ],
      "note": "Course launch: how IAL works, the four units, exam command words"
     },
     {
      "wc": "2027-09-13",
      "type": "teach",
      "n": 2,
      "items": [
       "1.3.1.2"
      ]
     },
     {
      "wc": "2027-09-20",
      "type": "teach",
      "n": 3,
      "items": [
       "1.3.1.3"
      ],
      "note": "End of topic check: 1.3.1"
     },
     {
      "wc": "2027-09-27",
      "type": "teach",
      "n": 4,
      "items": [
       "1.3.2.1",
       "1.3.2.2"
      ]
     },
     {
      "wc": "2027-10-04",
      "type": "teach",
      "n": 5,
      "items": [
       "1.3.2.3"
      ]
     },
     {
      "wc": "2027-10-11",
      "type": "teach",
      "n": 6,
      "items": [
       "1.3.2.4",
       "1.3.2.5"
      ],
      "note": "End of topic check: 1.3.2 (include PED/YED calculations)"
     },
     {
      "wc": "2027-10-18",
      "type": "teach",
      "n": 7,
      "items": [
       "1.3.3.1",
       "1.3.3.2"
      ]
     },
     {
      "wc": "2027-10-25",
      "type": "teach",
      "n": 8,
      "items": [
       "1.3.3.3",
       "1.3.3.4"
      ]
     },
     {
      "wc": "2027-11-01",
      "type": "teach",
      "n": 9,
      "items": [
       "1.3.3.5"
      ],
      "note": "End of topic check: 1.3.3"
     },
     {
      "wc": "2027-11-08",
      "type": "teach",
      "n": 10,
      "items": [
       "1.3.4.1",
       "1.3.4.2"
      ]
     },
     {
      "wc": "2027-11-15",
      "type": "teach",
      "n": 11,
      "items": [
       "1.3.4.3",
       "1.3.4.4"
      ]
     },
     {
      "wc": "2027-11-22",
      "type": "teach",
      "n": 12,
      "items": [
       "1.3.4.5",
       "1.3.5.1"
      ],
      "note": "End of topic check: 1.3.4"
     },
     {
      "wc": "2027-11-29",
      "type": "teach",
      "n": 13,
      "items": [
       "1.3.5.2",
       "1.3.5.3",
       "1.3.5.4"
      ],
      "note": "End of topic check: 1.3.5. Short week: UAE National Day holiday"
     },
     {
      "wc": "2027-12-06",
      "type": "assess",
      "n": 14,
      "items": [],
      "note": "Unit 1 review and full WBS11 mock paper (2 hours)"
     },
     {
      "wc": "2027-12-13",
      "type": "break",
      "note": "Winter break"
     },
     {
      "wc": "2027-12-20",
      "type": "break",
      "note": "Winter break"
     }
    ]
   },
   {
    "title": "Spring term · Unit 2 Managing business activities",
    "unit": "u2",
    "weeks": [
     {
      "wc": "2028-01-03",
      "type": "teach",
      "n": 1,
      "items": [
       "2.3.1.1",
       "2.3.1.2"
      ]
     },
     {
      "wc": "2028-01-10",
      "type": "teach",
      "n": 2,
      "items": [
       "2.3.1.3"
      ]
     },
     {
      "wc": "2028-01-17",
      "type": "teach",
      "n": 3,
      "items": [
       "2.3.1.4",
       "2.3.1.5"
      ],
      "note": "End of topic check: 2.3.1"
     },
     {
      "wc": "2028-01-24",
      "type": "teach",
      "n": 4,
      "items": [
       "2.3.2.1"
      ],
      "note": "Ramadan expected to begin around this week: shorter school day"
     },
     {
      "wc": "2028-01-31",
      "type": "teach",
      "n": 5,
      "items": [
       "2.3.2.2",
       "2.3.2.3"
      ]
     },
     {
      "wc": "2028-02-07",
      "type": "teach",
      "n": 6,
      "items": [
       "2.3.2.4"
      ]
     },
     {
      "wc": "2028-02-14",
      "type": "teach",
      "n": 7,
      "items": [
       "2.3.2.5"
      ],
      "note": "End of topic check: 2.3.2 (calculations: break-even, cash flow, variances)"
     },
     {
      "wc": "2028-02-21",
      "type": "teach",
      "n": 8,
      "items": [
       "2.3.3.1"
      ],
      "note": "Eid al-Fitr expected at the end of this week"
     },
     {
      "wc": "2028-02-28",
      "type": "teach",
      "n": 9,
      "items": [
       "2.3.3.2",
       "2.3.3.3"
      ],
      "note": "End of topic check: 2.3.3"
     },
     {
      "wc": "2028-03-06",
      "type": "teach",
      "n": 10,
      "items": [
       "2.3.4.1",
       "2.3.4.2"
      ]
     },
     {
      "wc": "2028-03-13",
      "type": "teach",
      "n": 11,
      "items": [
       "2.3.4.3",
       "2.3.4.4"
      ],
      "note": "End of topic check: 2.3.4"
     },
     {
      "wc": "2028-03-20",
      "type": "break",
      "note": "Spring break (dates to be confirmed)"
     },
     {
      "wc": "2028-03-27",
      "type": "break",
      "note": "Spring break (dates to be confirmed)"
     },
     {
      "wc": "2028-04-03",
      "type": "teach",
      "n": 12,
      "items": [
       "2.3.5.1"
      ]
     },
     {
      "wc": "2028-04-10",
      "type": "teach",
      "n": 13,
      "items": [
       "2.3.5.2",
       "2.3.5.3"
      ],
      "note": "End of topic check: 2.3.5"
     },
     {
      "wc": "2028-04-17",
      "type": "assess",
      "n": 14,
      "items": [],
      "note": "Unit 2 review and full WBS12 mock paper (2 hours)"
     },
     {
      "wc": "2028-04-24",
      "type": "review",
      "n": 15,
      "items": [],
      "note": "Exam technique across Units 1 and 2: 10 and 20 mark answers"
     }
    ]
   }
  ],
  "after": "May: revision and study leave. Units 1 and 2 are sat in the May/June 2028 series (Unit 1 can be sat in January 2028 instead, if entered)."
 },
 {
  "id": "y13",
  "label": "Year 13",
  "years": "2028–29",
  "units": "Units 3 and 4",
  "terms": [
   {
    "title": "Autumn term · Unit 3 Business decisions and strategy",
    "unit": "u3",
    "weeks": [
     {
      "wc": "2028-09-04",
      "type": "teach",
      "n": 1,
      "items": [
       "3.3.1.1",
       "3.3.1.2"
      ],
      "note": "Welcome back: Unit 3 is synoptic, so Units 1 and 2 come back in answers"
     },
     {
      "wc": "2028-09-11",
      "type": "teach",
      "n": 2,
      "items": [
       "3.3.1.2",
       "3.3.1.3"
      ],
      "note": "Strategy continued: Porter's generic strategies and Ansoff's matrix"
     },
     {
      "wc": "2028-09-18",
      "type": "teach",
      "n": 3,
      "items": [
       "3.3.1.4"
      ],
      "note": "End of topic check: 3.3.1"
     },
     {
      "wc": "2028-09-25",
      "type": "teach",
      "n": 4,
      "items": [
       "3.3.2.1",
       "3.3.2.2"
      ]
     },
     {
      "wc": "2028-10-02",
      "type": "teach",
      "n": 5,
      "items": [
       "3.3.2.3",
       "3.3.2.4"
      ],
      "note": "End of topic check: 3.3.2"
     },
     {
      "wc": "2028-10-09",
      "type": "teach",
      "n": 6,
      "items": [
       "3.3.3.1"
      ]
     },
     {
      "wc": "2028-10-16",
      "type": "teach",
      "n": 7,
      "items": [
       "3.3.3.2"
      ],
      "note": "Investment appraisal: payback, ARR and NPV practice"
     },
     {
      "wc": "2028-10-23",
      "type": "teach",
      "n": 8,
      "items": [
       "3.3.3.3"
      ]
     },
     {
      "wc": "2028-10-30",
      "type": "teach",
      "n": 9,
      "items": [
       "3.3.3.4"
      ],
      "note": "End of topic check: 3.3.3 (all four techniques)"
     },
     {
      "wc": "2028-11-06",
      "type": "teach",
      "n": 10,
      "items": [
       "3.3.4.1",
       "3.3.4.2"
      ]
     },
     {
      "wc": "2028-11-13",
      "type": "teach",
      "n": 11,
      "items": [
       "3.3.4.3",
       "3.3.5.1"
      ],
      "note": "End of topic check: 3.3.4"
     },
     {
      "wc": "2028-11-20",
      "type": "teach",
      "n": 12,
      "items": [
       "3.3.5.2",
       "3.3.5.3"
      ],
      "note": "End of topic check: 3.3.5 (ratio calculations)"
     },
     {
      "wc": "2028-11-27",
      "type": "teach",
      "n": 13,
      "items": [
       "3.3.6.1",
       "3.3.6.2"
      ],
      "note": "End of topic check: 3.3.6"
     },
     {
      "wc": "2028-12-04",
      "type": "assess",
      "n": 14,
      "items": [],
      "note": "Unit 3 review and full WBS13 mock paper (2 hours)"
     },
     {
      "wc": "2028-12-11",
      "type": "break",
      "note": "Winter break"
     },
     {
      "wc": "2028-12-18",
      "type": "break",
      "note": "Winter break"
     }
    ]
   },
   {
    "title": "Spring term · Unit 4 Global business",
    "unit": "u4",
    "weeks": [
     {
      "wc": "2029-01-01",
      "type": "teach",
      "n": 1,
      "items": [
       "4.3.1.1"
      ],
      "note": "Short week: New Year's Day holiday"
     },
     {
      "wc": "2029-01-08",
      "type": "teach",
      "n": 2,
      "items": [
       "4.3.1.2",
       "4.3.1.3"
      ]
     },
     {
      "wc": "2029-01-15",
      "type": "teach",
      "n": 3,
      "items": [
       "4.3.1.4",
       "4.3.1.5"
      ],
      "note": "End of topic check: 4.3.1. Ramadan expected to begin around this week: shorter school day"
     },
     {
      "wc": "2029-01-22",
      "type": "teach",
      "n": 4,
      "items": [
       "4.3.2.1",
       "4.3.2.2"
      ]
     },
     {
      "wc": "2029-01-29",
      "type": "teach",
      "n": 5,
      "items": [
       "4.3.2.3"
      ]
     },
     {
      "wc": "2029-02-05",
      "type": "teach",
      "n": 6,
      "items": [
       "4.3.2.4",
       "4.3.2.5"
      ],
      "note": "End of topic check: 4.3.2"
     },
     {
      "wc": "2029-02-12",
      "type": "teach",
      "n": 7,
      "items": [
       "4.3.3.1"
      ],
      "note": "Eid al-Fitr expected around the middle of this week"
     },
     {
      "wc": "2029-02-19",
      "type": "teach",
      "n": 8,
      "items": [
       "4.3.3.2",
       "4.3.3.3"
      ],
      "note": "End of topic check: 4.3.3"
     },
     {
      "wc": "2029-02-26",
      "type": "teach",
      "n": 9,
      "items": [
       "4.3.4.1"
      ]
     },
     {
      "wc": "2029-03-05",
      "type": "teach",
      "n": 10,
      "items": [
       "4.3.4.2",
       "4.3.4.3"
      ],
      "note": "End of topic check: 4.3.4"
     },
     {
      "wc": "2029-03-12",
      "type": "review",
      "n": 11,
      "items": [],
      "note": "Synoptic practice: 20 mark Unit 3 and Unit 4 essays using unseen case studies"
     },
     {
      "wc": "2029-03-19",
      "type": "break",
      "note": "Spring break (dates to be confirmed)"
     },
     {
      "wc": "2029-03-26",
      "type": "break",
      "note": "Spring break (dates to be confirmed)"
     },
     {
      "wc": "2029-04-02",
      "type": "assess",
      "n": 12,
      "items": [],
      "note": "Unit 4 review and full WBS14 mock paper (2 hours)"
     },
     {
      "wc": "2029-04-09",
      "type": "review",
      "n": 13,
      "items": [],
      "note": "Unit 3 refresh: decision-making calculations and ratio analysis"
     },
     {
      "wc": "2029-04-16",
      "type": "review",
      "n": 14,
      "items": [],
      "note": "Exam technique across Units 3 and 4: evaluation and judgement"
     },
     {
      "wc": "2029-04-23",
      "type": "review",
      "n": 15,
      "items": [],
      "note": "Personal revision: work from your red and amber topics"
     }
    ]
   }
  ],
  "after": "May: revision and study leave. Units 3 and 4 are sat in the May/June 2029 series. Any Unit 1 or 2 resits can be taken in January or June."
 }
];
