/* ============================================================
   IAL Business Student Hub — data model
   HUB is injected at publish time with the asset base URL.
   Each lesson's assets live at `${HUB}/<slug>/s01.jpg … / ws01.jpg … / deck.pdf`
   ============================================================ */
window.HUB_DATA = {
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
  ],

  /* ---- UNITS (top-level tabs on home) ----
     Each unit lists its spec topics. A topic with `id` links to a live topic in
     `topics` above (built lessons); a topic without `id` is a placeholder shown as
     "coming soon". Units 2–4 are placeholders until their lessons are built. */
  units: [
    { id:"u1", code:"Unit 1", qual:"WBS11", title:"Marketing and People", icon:"target",
      blurb:"Meeting customer needs, the market, marketing mix, people & entrepreneurs",
      topics:[
        { code:"1.3.1", title:"Meeting customer needs", id:"t11" },
        { code:"1.3.2", title:"The market", id:"t12" },
        { code:"1.3.3", title:"Marketing mix & strategy", id:"t13" },
        { code:"1.3.4", title:"Managing people" },
        { code:"1.3.5", title:"Entrepreneurs and leaders" },
      ] },
    { id:"u2", code:"Unit 2", qual:"WBS12", title:"Managing Business Activities", icon:"chart",
      blurb:"Raising finance, financial planning, managing finance & resources",
      topics:[
        { code:"2.3.1", title:"Planning a business and raising finance" },
        { code:"2.3.2", title:"Financial planning" },
        { code:"2.3.3", title:"Managing finance" },
        { code:"2.3.4", title:"Resource management" },
        { code:"2.3.5", title:"External influences" },
      ] },
    { id:"u3", code:"Unit 3", qual:"WBS13", title:"Business Decisions and Strategy", icon:"scale",
      blurb:"Objectives & strategy, growth, decision-making, change — synoptic",
      topics:[
        { code:"3.3.1", title:"Business objectives and strategy" },
        { code:"3.3.2", title:"Business growth" },
        { code:"3.3.3", title:"Decision-making techniques" },
        { code:"3.3.4", title:"Influences on business decisions" },
        { code:"3.3.5", title:"Assessing competitiveness" },
        { code:"3.3.6", title:"Managing change" },
      ] },
    { id:"u4", code:"Unit 4", qual:"WBS14", title:"Global Business", icon:"map",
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
          "Impact of MNCs on stakeholders — workers, consumers, governments",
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
