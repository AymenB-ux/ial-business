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
        { code: "1.3.3", heading: "Promotion & branding", slug: "1_3_3_3_promotion", icon:"medal",
          keydef: "Promotion tells customers about a product; a strong brand adds value, lets a firm charge a premium and makes demand less price elastic." },
        { code: "1.3.3", heading: "Pricing strategies", slug: "1_3_3_4_pricing", icon:"wallet",
          keydef: "A pricing strategy is the method a firm uses to set its price, such as cost plus, skimming, penetration, predatory, competitive or psychological pricing." },
        { code: "1.3.3", heading: "Distribution", slug: "1_3_3_5_distribution", icon:"shop",
          keydef: "Distribution is how a product gets from the producer to the consumer, through a four, three or two stage channel, or online." },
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
    {
      id: "t15", code: "1.3.5", title: "Entrepreneurs and leaders",
      blurb: "What entrepreneurs do, why they start up, objectives & choices", icon: "flag",
      points: [
        { code: "1.3.5", heading: "Role of an entrepreneur", slug: "1_3_5_1_entrepreneur", icon:"flag",
          keydef: "An entrepreneur spots an opportunity, sets up and grows a business, and takes on the risk and uncertainty that come with it." },
        { code: "1.3.5", heading: "Entrepreneurial motives & characteristics", slug: "1_3_5_2_motives", icon:"people",
          keydef: "People start businesses for financial motives (profit maximising or satisficing) and non-financial ones (ethics, social aims, independence)." },
        { code: "1.3.5", heading: "Business objectives", slug: "1_3_5_3_objectives", icon:"target",
          keydef: "Business objectives are the goals a firm works towards, from survival and profit maximisation to market share, cost efficiency and social aims." },
        { code: "1.3.5", heading: "Business choices", slug: "1_3_5_4_choices", icon:"scale",
          keydef: "Opportunity cost is the next best alternative given up when a choice is made; every business decision involves a trade-off." },
      ]
    },
    {
      id: "t21", code: "2.3.1", title: "Planning a business and raising finance",
      blurb: "Business plans, internal and external finance, forms of business, liability", icon: "wallet",
      points: [
        { code: "2.3.1", heading: "Planning", slug: "2_3_1_1_planning", icon:"spec",
          keydef: "A business plan sets out what the business will do, how it will make money and how it will be financed, so owners and lenders can judge it." },
        { code: "2.3.1", heading: "Internal finance", slug: "2_3_1_2_internal", icon:"wallet",
          keydef: "Internal finance comes from inside the business: the owner's capital, retained profit and the sale of assets." },
        { code: "2.3.1", heading: "External finance", slug: "2_3_1_3_external", icon:"search",
          keydef: "External finance comes from outside the business, through sources such as banks, business angels and crowd funding, and methods such as loans, share capital and overdrafts." },
        { code: "2.3.1", heading: "Forms of business", slug: "2_3_1_4_forms", icon:"people",
          keydef: "The legal form of a business (sole trader, partnership, Ltd, plc and others) decides who owns it, who controls it and how it can raise money." },
        { code: "2.3.1", heading: "Liability", slug: "2_3_1_5_liability", icon:"scale",
          keydef: "Unlimited liability means owners can lose personal assets to pay business debts; limited liability caps their loss at what they invested." },
      ]
    },
    {
      id: "t22", code: "2.3.2", title: "Financial planning",
      blurb: "Revenue and costs, sales forecasts, break-even, cash flow and budgets", icon: "chart",
      points: [
        { code: "2.3.2", heading: "Sales, revenue & costs", slug: "2_3_2_1_revenue", icon:"chart",
          keydef: "Sales revenue is price × quantity sold; total costs are fixed costs plus variable costs, and profit is what is left of revenue after costs." },
        { code: "2.3.2", heading: "Sales forecasting", slug: "2_3_2_2_forecasting", icon:"up",
          keydef: "A sales forecast predicts future sales using past data and expected changes in consumer trends, the economy and competitors." },
        { code: "2.3.2", heading: "Break-even", slug: "2_3_2_3_breakeven", icon:"scale",
          keydef: "Break-even output is where total revenue equals total costs: fixed costs ÷ contribution per unit." },
        { code: "2.3.2", heading: "Cash flow forecasts", slug: "2_3_2_4_cashflow", icon:"wallet",
          keydef: "A cash-flow forecast predicts the money coming into and going out of a business each month, showing when it may run short of cash." },
        { code: "2.3.2", heading: "Budgets", slug: "2_3_2_5_budgets", icon:"spec",
          keydef: "A budget is a financial plan for revenue or spending over a set period; variance analysis compares actual results with the budget." },
      ]
    },
    {
      id: "t23", code: "2.3.3", title: "Managing finance",
      blurb: "Profit and profitability, liquidity and why businesses fail", icon: "target",
      points: [
        { code: "2.3.3", heading: "Profit", slug: "2_3_3_1_profit", icon:"chart",
          keydef: "Gross profit is revenue minus cost of sales; operating profit also takes off expenses; profit for the year is what is left after interest and tax." },
        { code: "2.3.3", heading: "Liquidity", slug: "2_3_3_2_liquidity", icon:"wallet",
          keydef: "Liquidity is a firm's ability to pay its short-term debts, measured by the current ratio and acid test ratio." },
        { code: "2.3.3", heading: "Business failure", slug: "2_3_3_3_failure", icon:"down",
          keydef: "Businesses fail for internal reasons, such as poor cash-flow management or overtrading, and external ones, such as competition or economic change." },
      ]
    },
    {
      id: "t24", code: "2.3.4", title: "Resource management",
      blurb: "Production methods, productivity, capacity, inventory and quality", icon: "mix",
      points: [
        { code: "2.3.4", heading: "Production, productivity & efficiency", slug: "2_3_4_1_production", icon:"mix",
          keydef: "Productivity is output per unit of input per time period; efficiency means producing at the lowest possible average cost." },
        { code: "2.3.4", heading: "Capacity utilisation", slug: "2_3_4_2_capacity", icon:"scale",
          keydef: "Capacity utilisation is current output as a percentage of the maximum possible output: current output ÷ maximum output × 100." },
        { code: "2.3.4", heading: "Inventory control", slug: "2_3_4_3_inventory", icon:"shop",
          keydef: "Inventory control means holding enough stock to meet demand without tying up cash; buffer stock, JIT and lean production help firms get the balance right." },
        { code: "2.3.4", heading: "Quality management", slug: "2_3_4_4_quality", icon:"check",
          keydef: "Quality control inspects products after they are made; quality assurance builds quality into every stage, as in TQM and Kaizen." },
      ]
    },
    {
      id: "t25", code: "2.3.5", title: "External influences",
      blurb: "The economy, the law and the competitive environment", icon: "map",
      points: [
        { code: "2.3.5", heading: "Economic influences", slug: "2_3_5_1_economic", icon:"chart",
          keydef: "Changes in inflation, exchange rates, interest rates, tax, government spending and the business cycle affect a firm's costs and demand." },
        { code: "2.3.5", heading: "Legislation", slug: "2_3_5_2_legislation", icon:"spec",
          keydef: "Laws protect consumers, employees, the environment and competition; complying adds costs but can also protect a firm's ideas and reputation." },
        { code: "2.3.5", heading: "The competitive environment", slug: "2_3_5_3_competition", icon:"target",
          keydef: "The number, size and behaviour of competitors shape what a business can charge and how it must compete." },
      ]
    },
    {
      id: "t31", code: "3.3.1", title: "Business objectives and strategy",
      blurb: "Corporate objectives, strategy, SWOT and external influences", icon: "target",
      points: [
        { code: "3.3.1", heading: "Corporate objectives", slug: "3_3_1_1_objectives", icon:"target",
          keydef: "Corporate objectives are measurable targets for the whole business, developed from its mission statement and corporate aims." },
        { code: "3.3.1", heading: "Theories of corporate strategy", slug: "3_3_1_2_strategy", icon:"map",
          keydef: "Corporate strategy is the long-term plan to meet objectives; Ansoff's Matrix and Porter's Strategic Matrix help firms choose how to grow and compete." },
        { code: "3.3.1", heading: "SWOT analysis", slug: "3_3_1_3_swot", icon:"search",
          keydef: "SWOT analysis looks at internal strengths and weaknesses and external opportunities and threats to inform strategic decisions." },
        { code: "3.3.1", heading: "Impact of external influences", slug: "3_3_1_4_external", icon:"chart",
          keydef: "PESTLE factors, a changing competitive environment and Porter's five forces shape what strategy a business can follow." },
      ]
    },
    {
      id: "t32", code: "3.3.2", title: "Business growth",
      blurb: "Why firms grow, organic and inorganic growth, and what goes wrong", icon: "up",
      points: [
        { code: "3.3.2", heading: "Growth", slug: "3_3_2_1_growth", icon:"up",
          keydef: "Firms grow to gain economies of scale, market power, market share and higher profits; growth can be organic or inorganic." },
        { code: "3.3.2", heading: "Organic growth", slug: "3_3_2_2_organic", icon:"chart",
          keydef: "Organic growth means expanding from within, using the firm's own resources, such as new stores, products or markets." },
        { code: "3.3.2", heading: "Inorganic growth", slug: "3_3_2_3_inorganic", icon:"people",
          keydef: "Inorganic growth means growing by merging with or taking over another business, through horizontal, vertical or conglomerate integration." },
        { code: "3.3.2", heading: "Problems arising from growth", slug: "3_3_2_4_problems", icon:"down",
          keydef: "Growth can bring diseconomies of scale, poorer internal communication and overtrading, where a firm expands faster than its cash allows." },
      ]
    },
    {
      id: "t33", code: "3.3.3", title: "Decision-making techniques",
      blurb: "Forecasting, investment appraisal, decision trees, CPA and contribution", icon: "scale",
      points: [
        { code: "3.3.3", heading: "Quantitative sales forecasting", slug: "3_3_3_1_forecasting", icon:"chart",
          keydef: "Quantitative sales forecasting uses past data, such as moving averages and lines of best fit, to predict future sales." },
        { code: "3.3.3", heading: "Investment appraisal", slug: "3_3_3_2_appraisal", icon:"wallet",
          keydef: "Investment appraisal judges whether an investment is worthwhile using payback, average rate of return and net present value." },
        { code: "3.3.3", heading: "Decision trees", slug: "3_3_3_3_trees", icon:"map",
          keydef: "A decision tree maps out choices and chance outcomes with probabilities, so expected values can be compared." },
        { code: "3.3.3", heading: "Critical path analysis", slug: "3_3_3_4_cpa", icon:"calendar",
          keydef: "Critical path analysis plans a project's tasks to find the shortest completion time and the tasks that cannot be delayed." },
        { code: "3.3.3", heading: "Contribution", slug: "3_3_3_5_contribution", icon:"scale",
          keydef: "Contribution is selling price minus variable cost per unit; it shows how much each product adds towards fixed costs and profit." },
      ]
    },
    {
      id: "t34", code: "3.3.4", title: "Influences on business decisions",
      blurb: "Corporate culture, stakeholders versus shareholders, and ethics", icon: "people",
      points: [
        { code: "3.3.4", heading: "Corporate culture", slug: "3_3_4_1_culture", icon:"people",
          keydef: "Corporate culture is the shared values, beliefs and ways of working in a business; it can be strong or weak, and power, role, task or person based." },
        { code: "3.3.4", heading: "Stakeholder vs shareholder model", slug: "3_3_4_2_stakeholders", icon:"scale",
          keydef: "The shareholder model says a business should focus on returns to its owners; the stakeholder model says it should consider everyone its decisions affect." },
        { code: "3.3.4", heading: "Business ethics", slug: "3_3_4_3_ethics", icon:"check",
          keydef: "Business ethics are the moral principles behind decisions; firms often face a trade-off between doing what is right and maximising profit." },
      ]
    },
    {
      id: "t35", code: "3.3.5", title: "Assessing competitiveness",
      blurb: "Financial statements, ratio analysis and human resource measures", icon: "chart",
      points: [
        { code: "3.3.5", heading: "Interpretation of financial statements", slug: "3_3_5_1_statements", icon:"spec",
          keydef: "The statement of comprehensive income shows performance over a period; the statement of financial position shows what a business owns and owes on one date." },
        { code: "3.3.5", heading: "Ratio analysis", slug: "3_3_5_2_ratios", icon:"chart",
          keydef: "Ratio analysis compares figures from the accounts, such as profit margins, the current ratio, gearing and ROCE, to judge performance." },
        { code: "3.3.5", heading: "Human resources", slug: "3_3_5_3_hr", icon:"people",
          keydef: "Labour productivity, labour turnover, retention and absenteeism measure how well a workforce is performing and help firms choose HR strategies." },
      ]
    },
    {
      id: "t36", code: "3.3.6", title: "Managing change",
      blurb: "What makes change succeed or fail, and planning for risk", icon: "mix",
      points: [
        { code: "3.3.6", heading: "Key factors in change", slug: "3_3_6_1_change", icon:"mix",
          keydef: "How well change goes depends on the organisation's culture and size, how fast the change happens, how resistance is managed and the quality of leadership." },
        { code: "3.3.6", heading: "Contingency planning (scenario planning)", slug: "3_3_6_2_contingency", icon:"map",
          keydef: "Contingency planning means identifying key risks, such as IT failure or losing key staff, and planning how the business will keep running if they happen." },
      ]
    },
    {
      id: "t41", code: "4.3.1", title: "Globalisation",
      blurb: "Growing economies, trade, globalisation, protectionism and trading blocs", icon: "map",
      points: [
        { code: "4.3.1", heading: "Growing economies", slug: "4_3_1_1_economies", icon:"up",
          keydef: "Emerging economies are countries with fast economic growth and rising incomes; growth is measured by GDP, GDP per capita and the human development index." },
        { code: "4.3.1", heading: "International trade & business growth", slug: "4_3_1_2_trade", icon:"shop",
          keydef: "International trade is the buying and selling of goods and services across borders; foreign direct investment lets firms grow by setting up or buying operations abroad." },
        { code: "4.3.1", heading: "Factors contributing to increased globalisation", slug: "4_3_1_3_globalisation", icon:"map",
          keydef: "Globalisation is the growing integration of the world's economies, driven by trade liberalisation, cheaper transport and communication, and the growth of multinationals." },
        { code: "4.3.1", heading: "Protectionism", slug: "4_3_1_4_protectionism", icon:"scale",
          keydef: "Protectionism means restricting imports to protect domestic firms, using tariffs, quotas, legislation and subsidies." },
        { code: "4.3.1", heading: "Trading blocs", slug: "4_3_1_5_blocs", icon:"people",
          keydef: "A trading bloc is a group of countries that remove trade barriers between members, such as the EU, ASEAN and NAFTA." },
      ]
    },
    {
      id: "t42", code: "4.3.2", title: "Global markets and business expansion",
      blurb: "Why firms trade, choosing markets and locations, global deals and risk", icon: "map",
      points: [
        { code: "4.3.2", heading: "Conditions that prompt trade", slug: "4_3_2_1_conditions", icon:"up",
          keydef: "Push factors, such as saturated home markets, drive firms abroad; pull factors, such as higher sales and spreading risk, draw them to new markets." },
        { code: "4.3.2", heading: "Assessment of a country as a market", slug: "4_3_2_2_market", icon:"search",
          keydef: "Before selling in a country, a firm weighs disposable income, ease of doing business, infrastructure, political stability and exchange rates." },
        { code: "4.3.2", heading: "Assessment of a country as a production location", slug: "4_3_2_3_location", icon:"mix",
          keydef: "Choosing where to produce means weighing costs, labour skills, infrastructure, trade bloc membership, government incentives and likely return on investment." },
        { code: "4.3.2", heading: "Reasons for global mergers, takeovers or joint ventures", slug: "4_3_2_4_mergers", icon:"people",
          keydef: "Firms join with foreign businesses to enter new markets, gain brands and resources, share costs and risks, and use local knowledge." },
        { code: "4.3.2", heading: "Global expansion and uncertainty (global competitiveness)", slug: "4_3_2_5_uncertainty", icon:"scale",
          keydef: "Expanding abroad exposes firms to uncertainty, such as exchange rate movements and skill shortages that hit international competitiveness." },
      ]
    },
    {
      id: "t43", code: "4.3.3", title: "Global marketing",
      blurb: "Global marketing strategy, global niches and cultural factors", icon: "medal",
      points: [
        { code: "4.3.3", heading: "Marketing", slug: "4_3_3_1_marketing", icon:"medal",
          keydef: "Global marketing means choosing how far to standardise or adapt the marketing mix for each country; glocalisation keeps one global brand but adapts it to local tastes." },
        { code: "4.3.3", heading: "Niche markets", slug: "4_3_3_2_niche", icon:"target",
          keydef: "A global niche market is a small, specialised group of customers with shared interests spread across many countries, which together can be big enough to be profitable." },
        { code: "4.3.3", heading: "Cultural/social factors", slug: "4_3_3_3_cultural", icon:"people",
          keydef: "Firms selling abroad must allow for cultural differences, local tastes, language and the risk of branding or promotion that offends or misleads." },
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
        { code:"1.3.5", title:"Entrepreneurs and leaders", id: 't15' },
      ] },
    { id:"u2", year:"Year 12", code:"Unit 2", qual:"WBS12", title:"Managing Business Activities", icon:"chart",
      blurb:"Raising finance, financial planning, managing finance & resources",
      topics:[
        { code:"2.3.1", title:"Planning a business and raising finance", id: "t21" },
        { code:"2.3.2", title:"Financial planning", id: "t22" },
        { code:"2.3.3", title:"Managing finance", id: "t23" },
        { code:"2.3.4", title:"Resource management", id: "t24" },
        { code:"2.3.5", title:"External influences", id: "t25" },
      ] },
    { id:"u3", year:"Year 13", code:"Unit 3", qual:"WBS13", title:"Business Decisions and Strategy", icon:"scale",
      blurb:"Objectives & strategy, growth, decision-making, change — synoptic",
      topics:[
        { code:"3.3.1", title:"Business objectives and strategy", id: "t31" },
        { code:"3.3.2", title:"Business growth", id: "t32" },
        { code:"3.3.3", title:"Decision-making techniques", id: "t33" },
        { code:"3.3.4", title:"Influences on business decisions", id: "t34" },
        { code:"3.3.5", title:"Assessing competitiveness", id: "t35" },
        { code:"3.3.6", title:"Managing change", id: "t36" },
      ] },
    { id:"u4", year:"Year 13", code:"Unit 4", qual:"WBS14", title:"Global Business", icon:"map",
      blurb:"Globalisation, global markets, global marketing & multinationals — synoptic",
      topics:[
        { code:"4.3.1", title:"Globalisation", id: "t41" },
        { code:"4.3.2", title:"Global markets and business expansion", id: "t42" },
        { code:"4.3.3", title:"Global marketing", id: "t43" },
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
 "note": "The full Pearson Edexcel International Advanced Level Business specification content (YBS11), word for word, for all four units. Every point here can be examined.",
 "units": [
  {
   "code": "Unit 1",
   "qual": "WBS11",
   "title": "Marketing and people",
   "topics": [
    {
     "code": "1.3.1",
     "title": "Meeting customer needs",
     "subs": [
      {
       "n": 1,
       "title": "The market",
       "items": [
        {
         "l": "a",
         "t": "Mass markets and niche markets:",
         "b": [
          "characteristics",
          "market size and market share",
          "brands."
         ]
        },
        {
         "l": "b",
         "t": "Dynamic markets:",
         "b": [
          "online retailing",
          "how markets change",
          "innovation and market growth",
          "adapting to change."
         ]
        },
        {
         "l": "c",
         "t": "How competition affects the market.",
         "b": []
        },
        {
         "l": "d",
         "t": "The difference between risk and uncertainty.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Market research",
       "items": [
        {
         "l": "a",
         "t": "Primary and secondary market research data (quantitative and qualitative) used to:",
         "b": [
          "identify and anticipate customer needs and wants",
          "quantify likely demand",
          "gain insight into consumer behaviour."
         ]
        },
        {
         "l": "b",
         "t": "Methods of primary market research:",
         "b": [
          "surveys/questionnaires",
          "focus groups/consumer panels",
          "face-to-face/telephone interviews",
          "product trials/test marketing."
         ]
        },
        {
         "l": "c",
         "t": "Methods of secondary market research:",
         "b": [
          "websites/social media",
          "newspapers/magazines/TV/radio",
          "reports",
          "databases."
         ]
        },
        {
         "l": "d",
         "t": "Sampling methods:",
         "b": [
          "random",
          "quota",
          "stratified."
         ]
        }
       ]
      },
      {
       "n": 3,
       "title": "Market positioning",
       "items": [
        {
         "l": "a",
         "t": "Product and market orientation.",
         "b": []
        },
        {
         "l": "b",
         "t": "Market mapping.",
         "b": []
        },
        {
         "l": "c",
         "t": "Market segmentation.",
         "b": []
        },
        {
         "l": "d",
         "t": "Competitive advantage of a product or service.",
         "b": []
        },
        {
         "l": "e",
         "t": "The purpose of product differentiation.",
         "b": []
        },
        {
         "l": "f",
         "t": "Adding value to products/services.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "1.3.2",
     "title": "The market",
     "subs": [
      {
       "n": 1,
       "title": "Demand",
       "items": [
        {
         "l": "a",
         "t": "Factors leading to a change in demand:",
         "b": [
          "changes in the prices of substitutes and complementary goods",
          "changes in consumer incomes",
          "fashions, tastes and preferences",
          "marketing, advertising and branding",
          "demographics",
          "external shocks",
          "seasonality."
         ]
        }
       ]
      },
      {
       "n": 2,
       "title": "Supply",
       "items": [
        {
         "l": "a",
         "t": "Factors leading to a change in supply:",
         "b": [
          "changes in the costs of production",
          "introduction of new technology",
          "indirect taxes",
          "government subsidies",
          "external shocks."
         ]
        }
       ]
      },
      {
       "n": 3,
       "title": "Markets",
       "items": [
        {
         "l": "a",
         "t": "The interaction of demand and supply.",
         "b": []
        },
        {
         "l": "b",
         "t": "The drawing and interpretation of demand and supply diagrams to show the causes and consequences of changes in demand and supply.",
         "b": []
        }
       ]
      },
      {
       "n": 4,
       "title": "Price elasticity of demand (PED)",
       "items": [
        {
         "l": "a",
         "t": "Calculation of price elasticity of demand.",
         "b": []
        },
        {
         "l": "b",
         "t": "Interpretation of numerical values of price elasticity of demand.",
         "b": []
        },
        {
         "l": "c",
         "t": "The factors influencing price elasticity of demand.",
         "b": []
        },
        {
         "l": "d",
         "t": "The significance of price elasticity of demand to businesses in terms of implications for pricing.",
         "b": []
        },
        {
         "l": "e",
         "t": "Calculation and interpretation of the relationship between price elasticity of demand and total revenue.",
         "b": []
        }
       ]
      },
      {
       "n": 5,
       "title": "Income elasticity of demand (YED)",
       "items": [
        {
         "l": "a",
         "t": "Calculation of income elasticity of demand.",
         "b": []
        },
        {
         "l": "b",
         "t": "Normal and inferior goods.",
         "b": []
        },
        {
         "l": "c",
         "t": "Interpretation of numerical values of income elasticity of demand.",
         "b": []
        },
        {
         "l": "d",
         "t": "The factors influencing income elasticity of demand.",
         "b": []
        },
        {
         "l": "e",
         "t": "The significance of income elasticity of demand to businesses.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "1.3.3",
     "title": "Marketing mix and strategy",
     "subs": [
      {
       "n": 1,
       "title": "Marketing objectives and strategy",
       "items": [
        {
         "l": "a",
         "t": "Marketing objectives",
         "b": [
          "increase market share",
          "increase revenue",
          "building a brand."
         ]
        },
        {
         "l": "b",
         "t": "The product life cycle and extension strategies.",
         "b": []
        },
        {
         "l": "c",
         "t": "The Boston Matrix and the product portfolio.",
         "b": []
        },
        {
         "l": "d",
         "t": "The concept of ‘marketing mix’.",
         "b": []
        },
        {
         "l": "e",
         "t": "Marketing strategies appropriate for different types of market:",
         "b": [
          "mass markets",
          "niche markets",
          "business to business (B2B)",
          "business to consumer (B2C)."
         ]
        },
        {
         "l": "f",
         "t": "Consumer behaviour – how businesses develop customer loyalty.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Product/service design",
       "items": [
        {
         "l": "a",
         "t": "Design mix:",
         "b": [
          "function",
          "aesthetics",
          "cost/economic manufacture."
         ]
        },
        {
         "l": "b",
         "t": "Changes in the elements of the design mix to reflect social trends:",
         "b": [
          "concern over resource depletion: designing for waste minimisation, re-use and recycling",
          "ethical sourcing."
         ]
        }
       ]
      },
      {
       "n": 3,
       "title": "Promotion and branding",
       "items": [
        {
         "l": "a",
         "t": "Types of promotion.",
         "b": []
        },
        {
         "l": "b",
         "t": "Types of branding.",
         "b": []
        },
        {
         "l": "c",
         "t": "The benefits of strong branding:",
         "b": [
          "added value",
          "ability to charge premium prices",
          "reduced price elasticity of demand."
         ]
        },
        {
         "l": "d",
         "t": "Ways to build a brand:",
         "b": [
          "unique selling points (USPs)/differentiation",
          "advertising",
          "sponsorship",
          "the use of social media."
         ]
        },
        {
         "l": "e",
         "t": "Changes in branding and promotion to reflect social trends:",
         "b": [
          "viral marketing",
          "social media",
          "emotional branding."
         ]
        }
       ]
      },
      {
       "n": 4,
       "title": "Pricing strategies",
       "items": [
        {
         "l": "a",
         "t": "Types of pricing strategy:",
         "b": [
          "cost plus (mark-up on unit cost)",
          "price skimming",
          "penetration",
          "predatory",
          "competitive",
          "psychological."
         ]
        },
        {
         "l": "b",
         "t": "Factors that determine the most appropriate pricing strategy for a particular situation:",
         "b": [
          "number of USPs/amount of differentiation",
          "price elasticity of demand",
          "level of competition in the business environment",
          "strength of brand",
          "stage in the product life cycle",
          "costs and the need to make a profit."
         ]
        },
        {
         "l": "c",
         "t": "Changes in pricing to reflect social trends:",
         "b": [
          "online sales",
          "price comparison sites."
         ]
        }
       ]
      },
      {
       "n": 5,
       "title": "Distribution",
       "items": [
        {
         "l": "a",
         "t": "Distribution channels:",
         "b": [
          "four stage: producer to wholesaler to retailer to consumer",
          "three stage: producer to retailer to consumer",
          "two stage: producer to consumer."
         ]
        },
        {
         "l": "b",
         "t": "Changes in distribution methods.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "1.3.4",
     "title": "Managing people",
     "subs": [
      {
       "n": 1,
       "title": "Approaches to staffing",
       "items": [
        {
         "l": "a",
         "t": "Staff as an asset; staff as a cost.",
         "b": []
        },
        {
         "l": "b",
         "t": "Flexible workforce:",
         "b": [
          "multi-skilling",
          "part-time and temporary",
          "zero-hour contracts",
          "flexible hours and home working",
          "outsourcing."
         ]
        },
        {
         "l": "c",
         "t": "Distinction between dismissal and redundancy.",
         "b": []
        },
        {
         "l": "d",
         "t": "Employer/employee relationships",
         "b": [
          "individual approach",
          "collective bargaining."
         ]
        }
       ]
      },
      {
       "n": 2,
       "title": "Recruitment, selection and training",
       "items": [
        {
         "l": "a",
         "t": "Recruitment and selection process:",
         "b": [
          "internal versus external recruitment."
         ]
        },
        {
         "l": "b",
         "t": "Costs of recruitment, selection and training",
         "b": []
        },
        {
         "l": "c",
         "t": "Types of training:",
         "b": [
          "induction",
          "on-the-job",
          "off-the-job."
         ]
        }
       ]
      },
      {
       "n": 3,
       "title": "Organisational design",
       "items": [
        {
         "l": "a",
         "t": "Structure:",
         "b": [
          "hierarchy",
          "chain of command",
          "span of control",
          "centralised and decentralised."
         ]
        },
        {
         "l": "b",
         "t": "Types of structure:",
         "b": [
          "tall",
          "flat",
          "matrix."
         ]
        },
        {
         "l": "c",
         "t": "Impact of different organisational structures on business efficiency and employee motivation.",
         "b": []
        }
       ]
      },
      {
       "n": 4,
       "title": "Motivation in theory and practice",
       "items": [
        {
         "l": "a",
         "t": "The importance of employee motivation to a business",
         "b": []
        },
        {
         "l": "b",
         "t": "Motivation theories:",
         "b": [
          "Taylor (scientific management)",
          "Mayo (human relations theory)",
          "Maslow (hierarchy of needs)",
          "Herzberg (two-factor theory)."
         ]
        },
        {
         "l": "c",
         "t": "Financial methods to improve employee performance:",
         "b": [
          "piecework",
          "commission",
          "bonus",
          "profit share",
          "performance-related pay."
         ]
        },
        {
         "l": "d",
         "t": "Non-financial methods to improve employee performance:",
         "b": [
          "delegation",
          "consultation",
          "empowerment",
          "team working",
          "flexible working",
          "job enrichment",
          "job rotation",
          "job enlargement."
         ]
        }
       ]
      },
      {
       "n": 5,
       "title": "Leadership",
       "items": [
        {
         "l": "a",
         "t": "Leadership:",
         "b": [
          "the distinction between management and leadership."
         ]
        },
        {
         "l": "b",
         "t": "Types of leadership style:",
         "b": [
          "autocratic",
          "paternalistic",
          "democratic",
          "laissez-faire."
         ]
        },
        {
         "l": "c",
         "t": "The difficulty of moving from entrepreneur to leader.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "1.3.5",
     "title": "Entrepreneurs and leaders",
     "subs": [
      {
       "n": 1,
       "title": "Role of an entrepreneur",
       "items": [
        {
         "l": "a",
         "t": "Creating and setting up a business.",
         "b": []
        },
        {
         "l": "b",
         "t": "Running and expanding/developing a business.",
         "b": []
        },
        {
         "l": "c",
         "t": "Innovation within a business (intrapreneurship).",
         "b": []
        },
        {
         "l": "d",
         "t": "Barriers to entrepreneurship.",
         "b": []
        },
        {
         "l": "e",
         "t": "Anticipating risk and uncertainty in the business environment.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Entrepreneurial motives and characteristics",
       "items": [
        {
         "l": "a",
         "t": "Characteristics and skills required.",
         "b": []
        },
        {
         "l": "b",
         "t": "Reasons why people set up businesses:",
         "b": [
          "financial motives: profit maximisation and profit satisficing",
          "non-financial motives: ethical stance, social entrepreneurship, independence and home working."
         ]
        }
       ]
      },
      {
       "n": 3,
       "title": "Business objectives",
       "items": [
        {
         "l": "a",
         "t": "Survival.",
         "b": []
        },
        {
         "l": "b",
         "t": "Profit maximisation.",
         "b": []
        },
        {
         "l": "c",
         "t": "Other objectives:",
         "b": [
          "sales maximisation",
          "market share",
          "cost efficiency",
          "employee welfare",
          "customer satisfaction",
          "social objectives."
         ]
        }
       ]
      },
      {
       "n": 4,
       "title": "Business choices",
       "items": [
        {
         "l": "a",
         "t": "Opportunity cost.",
         "b": []
        },
        {
         "l": "b",
         "t": "Trade-offs.",
         "b": []
        }
       ]
      }
     ]
    }
   ],
   "here": true
  },
  {
   "code": "Unit 2",
   "qual": "WBS12",
   "title": "Managing business activities",
   "topics": [
    {
     "code": "2.3.1",
     "title": "Planning a business and raising finance",
     "subs": [
      {
       "n": 1,
       "title": "Planning",
       "items": [
        {
         "l": "a",
         "t": "Content of a business plan.",
         "b": []
        },
        {
         "l": "b",
         "t": "Relevance and uses of a business plan.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Internal finance",
       "items": [
        {
         "l": "a",
         "t": "Owner’s capital: personal savings.",
         "b": []
        },
        {
         "l": "b",
         "t": "Retained profit.",
         "b": []
        },
        {
         "l": "c",
         "t": "Sale of assets.",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "External finance",
       "items": [
        {
         "l": "a",
         "t": "Sources of finance and their suitability for different circumstances:",
         "b": [
          "family and friends",
          "banks",
          "peer-to-peer funding",
          "business angels",
          "crowd funding",
          "other businesses."
         ]
        },
        {
         "l": "b",
         "t": "Methods of finance and their suitability for different circumstances:",
         "b": [
          "loans",
          "share capital",
          "venture capital",
          "overdrafts",
          "leasing",
          "trade credit",
          "grants."
         ]
        }
       ]
      },
      {
       "n": 4,
       "title": "Forms of business",
       "items": [
        {
         "l": "a",
         "t": "Sole trader, partnership and private limited company (Ltd).",
         "b": []
        },
        {
         "l": "b",
         "t": "Franchising, social enterprise, lifestyle businesses, online businesses.",
         "b": []
        },
        {
         "l": "c",
         "t": "Growth to public limited companies (plc) and stock market flotation.",
         "b": []
        }
       ]
      },
      {
       "n": 5,
       "title": "Liability",
       "items": [
        {
         "l": "a",
         "t": "Implications of limited and unlimited liability, including advantages and disadvantages.",
         "b": []
        },
        {
         "l": "b",
         "t": "Finance appropriate for limited and unlimited liability businesses.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "2.3.2",
     "title": "Financial planning",
     "subs": [
      {
       "n": 1,
       "title": "Sales, revenue and costs",
       "items": [
        {
         "l": "a",
         "t": "Calculation of sales volume and sales revenue.",
         "b": []
        },
        {
         "l": "b",
         "t": "Calculation of fixed, variable costs, total costs and average costs.",
         "b": []
        },
        {
         "l": "c",
         "t": "Ways of improving sales volumes and sales revenues.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Sales forecasting",
       "items": [
        {
         "l": "a",
         "t": "Purpose of sales forecasts.",
         "b": []
        },
        {
         "l": "b",
         "t": "Factors affecting sales forecasts:",
         "b": [
          "consumer trends",
          "economic variables",
          "actions of competitors."
         ]
        },
        {
         "l": "c",
         "t": "Difficulties of sales forecasting.",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "Break-even",
       "items": [
        {
         "l": "a",
         "t": "Contribution: selling price − variable cost per unit.",
         "b": []
        },
        {
         "l": "b",
         "t": "Break-even point:",
         "b": [
          "total fixed costs + total variable costs = total revenue."
         ]
        },
        {
         "l": "c",
         "t": "Using contribution to calculate the break-even point.",
         "b": []
        },
        {
         "l": "d",
         "t": "Margin of safety.",
         "b": []
        },
        {
         "l": "e",
         "t": "Interpretation of break-even charts.",
         "b": []
        },
        {
         "l": "f",
         "t": "Limitations of break-even analysis.",
         "b": []
        }
       ]
      },
      {
       "n": 4,
       "title": "Cash flow",
       "items": [
        {
         "l": "a",
         "t": "Construction and interpretation of simple cash-flow forecasts.",
         "b": []
        },
        {
         "l": "b",
         "t": "Use and limitations of cash-flow forecasts.",
         "b": []
        }
       ]
      },
      {
       "n": 5,
       "title": "Budgets",
       "items": [
        {
         "l": "a",
         "t": "Purposes of budgets.",
         "b": []
        },
        {
         "l": "b",
         "t": "Types of budget:",
         "b": [
          "based on historical figures",
          "zero based."
         ]
        },
        {
         "l": "c",
         "t": "Variance analysis.",
         "b": []
        },
        {
         "l": "d",
         "t": "Difficulties of budgeting.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "2.3.3",
     "title": "Managing finance",
     "subs": [
      {
       "n": 1,
       "title": "Profit",
       "items": [
        {
         "l": "a",
         "t": "Calculation of:",
         "b": [
          "gross profit",
          "operating profit",
          "profit for the year (net profit)."
         ]
        },
        {
         "l": "b",
         "t": "Ways to increase profits.",
         "b": []
        },
        {
         "l": "c",
         "t": "Statement of comprehensive income (profit and loss account):",
         "b": [
          "measuring profitability: calculation of gross profit margin, operating profit margin, and profit for the year (net profit) margin",
          "ways to improve profitability."
         ]
        }
       ]
      },
      {
       "n": 2,
       "title": "Liquidity",
       "items": [
        {
         "l": "a",
         "t": "Distinction between profit and cash.",
         "b": []
        },
        {
         "l": "b",
         "t": "Statement of financial position (balance sheet):",
         "b": [
          "measuring liquidity: calculating current ratio and acid test ratio",
          "ways to improve liquidity, including assets, supplier credit terms, factoring, inventory JIT."
         ]
        },
        {
         "l": "c",
         "t": "Working capital and its management: the importance of cash.",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "Business failure",
       "items": [
        {
         "l": "a",
         "t": "Internal causes of business failure:",
         "b": [
          "poor management of cash flow",
          "overestimation of sales",
          "overtrading",
          "poor inventory control",
          "poor marketing",
          "poor quality."
         ]
        },
        {
         "l": "b",
         "t": "External causes of business failure:",
         "b": [
          "market conditions",
          "competition",
          "economic",
          "exchange rates",
          "interest rates",
          "government regulations",
          "supplier problems",
          "natural phenomena."
         ]
        }
       ]
      }
     ]
    },
    {
     "code": "2.3.4",
     "title": "Resource management",
     "subs": [
      {
       "n": 1,
       "title": "Production, productivity and efficiency",
       "items": [
        {
         "l": "a",
         "t": "Methods of production:",
         "b": [
          "job",
          "batch",
          "flow",
          "cell."
         ]
        },
        {
         "l": "b",
         "t": "Productivity:",
         "b": [
          "output per unit of input per time period",
          "factors influencing productivity",
          "link between productivity and competitiveness",
          "ways to improve productivity."
         ]
        },
        {
         "l": "c",
         "t": "Efficiency:",
         "b": [
          "production at minimum average cost",
          "factors influencing efficiency",
          "ways to improve efficiency."
         ]
        },
        {
         "l": "d",
         "t": "The distinction between labour- and capital-intensive production.",
         "b": []
        },
        {
         "l": "e",
         "t": "Competitive advantage from short product lead-in times.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Capacity utilisation",
       "items": [
        {
         "l": "a",
         "t": "Capacity utilisation: current output (divided by) maximum possible output (× 100).",
         "b": []
        },
        {
         "l": "b",
         "t": "Implications of under- and over-utilisation of capacity.",
         "b": []
        },
        {
         "l": "c",
         "t": "Ways of improving capacity utilisation (under and over utilisation).",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "Inventory control",
       "items": [
        {
         "l": "a",
         "t": "Interpretation of inventory control diagram.",
         "b": []
        },
        {
         "l": "b",
         "t": "Buffer inventory.",
         "b": []
        },
        {
         "l": "c",
         "t": "Implications of poor inventory control.",
         "b": []
        },
        {
         "l": "d",
         "t": "Just in time (JIT).",
         "b": []
        },
        {
         "l": "e",
         "t": "Waste minimisation.",
         "b": []
        },
        {
         "l": "f",
         "t": "Competitive advantage from lean production.",
         "b": []
        }
       ]
      },
      {
       "n": 4,
       "title": "Quality management",
       "items": [
        {
         "l": "a",
         "t": "Quality:",
         "b": [
          "control",
          "assurance",
          "circles."
         ]
        },
        {
         "l": "b",
         "t": "Total Quality Management (TQM).",
         "b": []
        },
        {
         "l": "c",
         "t": "Continuous improvement (Kaizen).",
         "b": []
        },
        {
         "l": "d",
         "t": "Competitive advantage from quality management.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "2.3.5",
     "title": "External influences",
     "subs": [
      {
       "n": 1,
       "title": "Economic influences",
       "items": [
        {
         "l": "a",
         "t": "The effect on businesses of, and how they can best respond to, changes in:",
         "b": [
          "the rate of inflation",
          "exchange rates (appreciation, depreciation)",
          "interest rates",
          "taxation and government spending",
          "the business cycle."
         ]
        }
       ]
      },
      {
       "n": 2,
       "title": "Legislation",
       "items": [
        {
         "l": "a",
         "t": "The effects on businesses of:",
         "b": [
          "consumer protection",
          "employee protection",
          "environmental protection",
          "competition policy",
          "health and safety",
          "intellectual property rights (copyright, patents and trademarks)."
         ]
        }
       ]
      },
      {
       "n": 3,
       "title": "The competitive environment",
       "items": [
        {
         "l": "a",
         "t": "The effects on businesses of competition in terms of competitor:",
         "b": [
          "numbers",
          "size",
          "behaviour."
         ]
        },
        {
         "l": "b",
         "t": "Ways for a small business to compete in a competitive market.",
         "b": []
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "code": "Unit 3",
   "qual": "WBS13",
   "title": "Business decisions and strategy",
   "topics": [
    {
     "code": "3.3.1",
     "title": "Business objectives and strategy",
     "subs": [
      {
       "n": 1,
       "title": "Corporate objectives",
       "items": [
        {
         "l": "a",
         "t": "Development of corporate objectives from mission statement/corporate aims.",
         "b": []
        },
        {
         "l": "b",
         "t": "Critical appraisal of mission statements.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Theories of corporate strategy",
       "items": [
        {
         "l": "a",
         "t": "Development of corporate strategy:",
         "b": [
          "Ansoff’s Matrix",
          "Porter’s Strategic Matrix."
         ]
        },
        {
         "l": "b",
         "t": "Aim of portfolio analysis.",
         "b": []
        },
        {
         "l": "c",
         "t": "Effect of strategic and tactical decisions on human, physical, and financial resources.",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "SWOT analysis",
       "items": [
        {
         "l": "a",
         "t": "SWOT analysis",
         "b": [
          "internal considerations: strengths and weaknesses",
          "external considerations: opportunities and threats."
         ]
        }
       ]
      },
      {
       "n": 4,
       "title": "Impact of external influences",
       "items": [
        {
         "l": "a",
         "t": "PESTLE (political, economic, social, technological, legal and environmental).",
         "b": []
        },
        {
         "l": "b",
         "t": "The changing competitive environment.",
         "b": []
        },
        {
         "l": "c",
         "t": "Porter’s five forces.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "3.3.2",
     "title": "Business growth",
     "subs": [
      {
       "n": 1,
       "title": "Growth",
       "items": [
        {
         "l": "a",
         "t": "Objectives of growth:",
         "b": [
          "economies of scale (internal and external)",
          "increased market power over customers and suppliers",
          "increased market share and brand recognition",
          "increased profitability."
         ]
        },
        {
         "l": "b",
         "t": "The distinction between inorganic and organic growth.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Organic growth",
       "items": [
        {
         "l": "a",
         "t": "Methods of growing organically.",
         "b": []
        },
        {
         "l": "b",
         "t": "Advantages and disadvantages of organic growth.",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "Inorganic growth",
       "items": [
        {
         "l": "a",
         "t": "Mergers and takeovers:",
         "b": [
          "reasons for mergers and takeovers",
          "distinction between mergers and takeovers",
          "horizontal and vertical integration",
          "conglomerates",
          "financial risks and rewards."
         ]
        },
        {
         "l": "b",
         "t": "Advantages and disadvantages of inorganic growth.",
         "b": []
        }
       ]
      },
      {
       "n": 4,
       "title": "Problems arising from growth",
       "items": [
        {
         "l": "a",
         "t": "Diseconomies of scale.",
         "b": []
        },
        {
         "l": "b",
         "t": "Internal communication.",
         "b": []
        },
        {
         "l": "c",
         "t": "Overtrading.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "3.3.3",
     "title": "Decision-making techniques",
     "subs": [
      {
       "n": 1,
       "title": "Quantitative sales forecasting",
       "items": [
        {
         "l": "a",
         "t": "Calculation of time-series analysis: moving averages (three period/four quarter).",
         "b": []
        },
        {
         "l": "b",
         "t": "Interpretation of scatter graphs and line of best fit: extrapolation of past data to future.",
         "b": []
        },
        {
         "l": "c",
         "t": "Limitations of quantitative sales forecasting techniques.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Investment appraisal",
       "items": [
        {
         "l": "a",
         "t": "Simple payback.",
         "b": []
        },
        {
         "l": "b",
         "t": "Average (accounting) rate of return.",
         "b": []
        },
        {
         "l": "c",
         "t": "Discounted cash flow (net present value only).",
         "b": []
        },
        {
         "l": "d",
         "t": "Calculations and interpretations of figures generated by these techniques.",
         "b": []
        },
        {
         "l": "e",
         "t": "Limitations of these techniques.",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "Decision trees",
       "items": [
        {
         "l": "a",
         "t": "Construct and interpret simple decision-tree diagrams.",
         "b": []
        },
        {
         "l": "b",
         "t": "Calculations and interpretations of figures generated by these techniques.",
         "b": []
        },
        {
         "l": "c",
         "t": "Limitations of using decision trees.",
         "b": []
        }
       ]
      },
      {
       "n": 4,
       "title": "Critical path analysis",
       "items": [
        {
         "l": "a",
         "t": "Nature and purpose of critical path analysis.",
         "b": []
        },
        {
         "l": "b",
         "t": "Complete and interpret simple networks to identify the critical path.",
         "b": []
        },
        {
         "l": "c",
         "t": "Calculate:",
         "b": [
          "earliest start time",
          "latest finish time",
          "total float."
         ]
        },
        {
         "l": "d",
         "t": "Limitations of using critical path analysis.",
         "b": []
        }
       ]
      },
      {
       "n": 5,
       "title": "Contribution",
       "items": [
        {
         "l": "a",
         "t": "Nature and purpose of contribution.",
         "b": []
        },
        {
         "l": "b",
         "t": "Calculation and interpretation of contribution.",
         "b": []
        },
        {
         "l": "c",
         "t": "Use of contribution as a decision-making technique.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "3.3.4",
     "title": "Influences on business decisions",
     "subs": [
      {
       "n": 1,
       "title": "Corporate culture",
       "items": [
        {
         "l": "a",
         "t": "Strong and weak cultures.",
         "b": []
        },
        {
         "l": "b",
         "t": "Classification of company cultures:",
         "b": [
          "power",
          "role",
          "task",
          "person."
         ]
        },
        {
         "l": "c",
         "t": "How corporate culture is formed.",
         "b": []
        },
        {
         "l": "d",
         "t": "Difficulties in changing an established culture.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Stakeholder model versus shareholder model",
       "items": [
        {
         "l": "a",
         "t": "Internal and external stakeholders.",
         "b": []
        },
        {
         "l": "b",
         "t": "Stakeholder objectives.",
         "b": []
        },
        {
         "l": "c",
         "t": "Stakeholder and shareholder influences:",
         "b": [
          "stakeholder: that the business considers all of its stakeholders in its business decisions/objectives",
          "shareholder: that the business should focus purely on shareholder returns (increasing share price and dividends) in its business decisions/objectives."
         ]
        },
        {
         "l": "d",
         "t": "The potential for conflict between profit-based (shareholder) and wider objectives (stakeholder).",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "Business ethics",
       "items": [
        {
         "l": "a",
         "t": "Ethics of strategic decisions: trade-offs between profit and ethics.",
         "b": []
        },
        {
         "l": "b",
         "t": "Pay and rewards.",
         "b": []
        },
        {
         "l": "c",
         "t": "Corporate social responsibility (CSR).",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "3.3.5",
     "title": "Assessing competitiveness",
     "subs": [
      {
       "n": 1,
       "title": "Interpretation of financial statements",
       "items": [
        {
         "l": "a",
         "t": "Statement of comprehensive income (profit and loss account):",
         "b": [
          "key information",
          "stakeholder interest."
         ]
        },
        {
         "l": "b",
         "t": "Statement of financial position (balance sheet)",
         "b": [
          "key information",
          "stakeholder interest."
         ]
        }
       ]
      },
      {
       "n": 2,
       "title": "Ratio analysis",
       "items": [
        {
         "l": "a",
         "t": "Calculate:",
         "b": [
          "profitability (gross profit margin and profit for the year margin)",
          "liquidity (current and acid test ratios)",
          "gearing ratio",
          "return on capital employed (ROCE)."
         ]
        },
        {
         "l": "b",
         "t": "Interpret ratios to make business decisions.",
         "b": []
        },
        {
         "l": "c",
         "t": "The limitations of ratio analysis.",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "Human resources",
       "items": [
        {
         "l": "a",
         "t": "Calculate and interpret the following to help make business decisions:",
         "b": [
          "labour productivity",
          "labour turnover and retention",
          "absenteeism."
         ]
        },
        {
         "l": "b",
         "t": "Limitations of these calculations.",
         "b": []
        },
        {
         "l": "c",
         "t": "Human resource strategies to increase productivity and retention and to reduce turnover and absenteeism:",
         "b": [
          "financial rewards",
          "employee share ownership",
          "consultation strategies",
          "empowerment strategies."
         ]
        }
       ]
      }
     ]
    },
    {
     "code": "3.3.6",
     "title": "Managing change",
     "subs": [
      {
       "n": 1,
       "title": "Key factors in change",
       "items": [
        {
         "l": "a",
         "t": "Organisational culture.",
         "b": []
        },
        {
         "l": "b",
         "t": "Size of organisation.",
         "b": []
        },
        {
         "l": "c",
         "t": "Time/speed of change.",
         "b": []
        },
        {
         "l": "d",
         "t": "Managing resistance to change.",
         "b": []
        },
        {
         "l": "e",
         "t": "Transformative leadership.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Contingency planning",
       "items": [
        {
         "l": "a",
         "t": "Identifying key risks through risk assessment:",
         "b": [
          "natural disasters",
          "IT systems failure",
          "loss of key staff."
         ]
        },
        {
         "l": "b",
         "t": "Planning for risk mitigation:",
         "b": [
          "business continuity",
          "succession planning."
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "code": "Unit 4",
   "qual": "WBS14",
   "title": "Global business",
   "topics": [
    {
     "code": "4.3.1",
     "title": "Globalisation",
     "subs": [
      {
       "n": 1,
       "title": "Growing economies",
       "items": [
        {
         "l": "a",
         "t": "Characteristics of developed, developing and emerging economies.",
         "b": []
        },
        {
         "l": "b",
         "t": "Growing economic power of countries within Asia, Africa and other parts of the world.",
         "b": []
        },
        {
         "l": "c",
         "t": "Implications of economic growth for individuals and businesses:",
         "b": [
          "trade opportunities for businesses",
          "employment patterns."
         ]
        },
        {
         "l": "d",
         "t": "Indicators of growth:",
         "b": [
          "gross domestic product (GDP) and GDP per capita",
          "human development index (HDI)."
         ]
        }
       ]
      },
      {
       "n": 2,
       "title": "International trade and business growth",
       "items": [
        {
         "l": "a",
         "t": "Exports and imports.",
         "b": []
        },
        {
         "l": "b",
         "t": "Implications of increasing specialisation by countries and businesses.",
         "b": []
        },
        {
         "l": "c",
         "t": "Foreign direct investment (FDI) and link to business growth.",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "Factors contributing to increased globalisation",
       "items": [
        {
         "l": "a",
         "t": "Trade liberalisation, the reduction of trade barriers and the role of the WTO.",
         "b": []
        },
        {
         "l": "b",
         "t": "Political change.",
         "b": []
        },
        {
         "l": "c",
         "t": "Reduced cost of transport and communication.",
         "b": []
        },
        {
         "l": "d",
         "t": "Increased significance of global (multinational) corporations (MNCs).",
         "b": []
        },
        {
         "l": "e",
         "t": "Increased investment flows (FDI).",
         "b": []
        },
        {
         "l": "f",
         "t": "Migration within and between economies.",
         "b": []
        },
        {
         "l": "g",
         "t": "Growth of the global labour force.",
         "b": []
        },
        {
         "l": "h",
         "t": "Structural change.",
         "b": []
        },
        {
         "l": "i",
         "t": "Impact on businesses of increased globalisation.",
         "b": []
        }
       ]
      },
      {
       "n": 4,
       "title": "Protectionism",
       "items": [
        {
         "l": "a",
         "t": "Reasons for protectionism.",
         "b": []
        },
        {
         "l": "b",
         "t": "Tariffs.",
         "b": []
        },
        {
         "l": "c",
         "t": "Import quotas.",
         "b": []
        },
        {
         "l": "d",
         "t": "Other trade barriers:",
         "b": [
          "government legislation",
          "domestic subsidies."
         ]
        },
        {
         "l": "e",
         "t": "Impact on businesses of protectionism.",
         "b": []
        }
       ]
      },
      {
       "n": 5,
       "title": "Trading blocs",
       "items": [
        {
         "l": "a",
         "t": "Expansion of trading blocs:",
         "b": [
          "EU and the single market",
          "ASEAN",
          "NAFTA."
         ]
        },
        {
         "l": "b",
         "t": "The impact on businesses of trading blocs.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "4.3.2",
     "title": "Global markets and business expansion",
     "subs": [
      {
       "n": 1,
       "title": "Conditions that prompt trade",
       "items": [
        {
         "l": "a",
         "t": "Push factors:",
         "b": [
          "saturated markets",
          "competition."
         ]
        },
        {
         "l": "b",
         "t": "Pull factors:",
         "b": [
          "increased sales and profitability",
          "risk spreading and economies of scale."
         ]
        },
        {
         "l": "c",
         "t": "Cost competitiveness by off-shoring and outsourcing.",
         "b": []
        },
        {
         "l": "d",
         "t": "Extending the product life cycle.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Assessment of a country as a market",
       "items": [
        {
         "l": "a",
         "t": "Factors to consider:",
         "b": [
          "levels and growth of disposable income",
          "ease of doing business",
          "infrastructure",
          "political stability",
          "exchange rates."
         ]
        },
        {
         "l": "b",
         "t": "Application of Porter’s five forces in assessing potential markets.",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "Assessment of a country as a production location",
       "items": [
        {
         "l": "a",
         "t": "Factors to consider:",
         "b": [
          "costs of production",
          "skills and availability of labour force",
          "infrastructure",
          "location in trade bloc",
          "government incentives",
          "ease of doing business",
          "political stability",
          "natural resources",
          "likely return on investment."
         ]
        }
       ]
      },
      {
       "n": 4,
       "title": "Reasons for global mergers, takeovers or joint ventures",
       "items": [
        {
         "l": "a",
         "t": "Spreading risk and economies of scale.",
         "b": []
        },
        {
         "l": "b",
         "t": "Entering new markets/trade blocs.",
         "b": []
        },
        {
         "l": "c",
         "t": "Acquiring national/international brand names/patents.",
         "b": []
        },
        {
         "l": "d",
         "t": "Securing resources/supplies.",
         "b": []
        },
        {
         "l": "e",
         "t": "Maintaining/increasing global competitiveness.",
         "b": []
        },
        {
         "l": "f",
         "t": "Reducing competition.",
         "b": []
        },
        {
         "l": "g",
         "t": "Making use of local knowledge.",
         "b": []
        },
        {
         "l": "h",
         "t": "Government or legal requirement.",
         "b": []
        },
        {
         "l": "i",
         "t": "Accessing supply chains/distribution networks.",
         "b": []
        },
        {
         "l": "j",
         "t": "Sharing costs/risks.",
         "b": []
        }
       ]
      },
      {
       "n": 5,
       "title": "Global expansion and uncertainty",
       "items": [
        {
         "l": "a",
         "t": "The impact on businesses of movements in exchange rates.",
         "b": []
        },
        {
         "l": "b",
         "t": "Skill shortages and their impact on international competitiveness.",
         "b": []
        }
       ]
      }
     ]
    },
    {
     "code": "4.3.3",
     "title": "Global marketing",
     "subs": [
      {
       "n": 1,
       "title": "Marketing",
       "items": [
        {
         "l": "a",
         "t": "Global marketing strategy and global localisation (glocalisation).",
         "b": []
        },
        {
         "l": "b",
         "t": "Different marketing approaches:",
         "b": [
          "domestic/ethnocentric",
          "mixed/geocentric",
          "international/polycentric."
         ]
        },
        {
         "l": "c",
         "t": "Application and adaptation of the marketing mix (4Ps) to global markets.",
         "b": []
        },
        {
         "l": "d",
         "t": "Application of Ansoff’s matrix and Porter’s matrix to global marketing decisions.",
         "b": []
        }
       ]
      },
      {
       "n": 2,
       "title": "Niche markets",
       "items": [
        {
         "l": "a",
         "t": "Cultural diversity: recognition that groups of people across the globe have different interests and values.",
         "b": []
        },
        {
         "l": "b",
         "t": "Features of global niche markets.",
         "b": []
        },
        {
         "l": "c",
         "t": "Application and adaptation of the marketing mix (4Ps) to suit global niches.",
         "b": []
        }
       ]
      },
      {
       "n": 3,
       "title": "Cultural/social factors",
       "items": [
        {
         "l": "a",
         "t": "Considerations for businesses:",
         "b": [
          "cultural differences",
          "different tastes and preferences",
          "language and unintended meanings",
          "inappropriate branding and promotion."
         ]
        }
       ]
      }
     ]
    },
    {
     "code": "4.3.4",
     "title": "Global industries and companies (multinational corporations)",
     "subs": [
      {
       "n": 1,
       "title": "The impact of MNCs",
       "items": [
        {
         "l": "a",
         "t": "Impact of MNCs on the local economy:",
         "b": [
          "local labour, wages, working conditions and job creation",
          "local businesses",
          "the local community and environment."
         ]
        },
        {
         "l": "b",
         "t": "Impact of MNCs on the national economy:",
         "b": [
          "economic growth",
          "FDI flows",
          "balance of payments",
          "technology and skills transfer",
          "consumers",
          "business culture",
          "tax revenues."
         ]
        }
       ]
      },
      {
       "n": 2,
       "title": "International business ethics",
       "items": [
        {
         "l": "a",
         "t": "Stakeholder conflicts.",
         "b": []
        },
        {
         "l": "b",
         "t": "Environmental considerations:",
         "b": [
          "emissions and waste disposal",
          "sustainability."
         ]
        },
        {
         "l": "c",
         "t": "Supply chain considerations:",
         "b": [
          "pay and working conditions",
          "exploitation of labour and child labour."
         ]
        },
        {
         "l": "d",
         "t": "Marketing considerations:",
         "b": [
          "misleading product labelling",
          "inappropriate marketing activities."
         ]
        }
       ]
      },
      {
       "n": 3,
       "title": "Controlling MNCs",
       "items": [
        {
         "l": "a",
         "t": "Factors to consider:",
         "b": [
          "power of MNC",
          "political influence",
          "legal control",
          "consumer pressure",
          "pressure groups",
          "social media",
          "self-regulation."
         ]
        }
       ]
      }
     ]
    }
   ]
  }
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
       "a) Mass markets and niche markets: characteristics; market size and market share; brands.",
       "b) Dynamic markets: online retailing; how markets change; innovation and market growth; adapting to change.",
       "c) How competition affects the market.",
       "d) The difference between risk and uncertainty."
      ],
      "lesson": "1_1_1_market"
     },
     {
      "id": "1.3.1.2",
      "n": 2,
      "title": "Market research",
      "know": [
       "a) Primary and secondary market research data (quantitative and qualitative) used to: identify and anticipate customer needs and wants; quantify likely demand; gain insight into consumer behaviour.",
       "b) Methods of primary market research: surveys/questionnaires; focus groups/consumer panels; face-to-face/telephone interviews; product trials/test marketing.",
       "c) Methods of secondary market research: websites/social media; newspapers/magazines/TV/radio; reports; databases.",
       "d) Sampling methods: random; quota; stratified."
      ],
      "lesson": "1_1_2_research"
     },
     {
      "id": "1.3.1.3",
      "n": 3,
      "title": "Market positioning",
      "know": [
       "a) Product and market orientation.",
       "b) Market mapping.",
       "c) Market segmentation.",
       "d) Competitive advantage of a product or service.",
       "e) The purpose of product differentiation.",
       "f) Adding value to products/services."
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
       "a) Factors leading to a change in demand: changes in the prices of substitutes and complementary goods; changes in consumer incomes; fashions, tastes and preferences; marketing, advertising and branding; demographics; external shocks; seasonality."
      ],
      "lesson": "1_2_1_demand"
     },
     {
      "id": "1.3.2.2",
      "n": 2,
      "title": "Supply",
      "know": [
       "a) Factors leading to a change in supply: changes in the costs of production; introduction of new technology; indirect taxes; government subsidies; external shocks."
      ],
      "lesson": "1_2_2_supply"
     },
     {
      "id": "1.3.2.3",
      "n": 3,
      "title": "Markets",
      "know": [
       "a) The interaction of demand and supply.",
       "b) The drawing and interpretation of demand and supply diagrams to show the causes and consequences of changes in demand and supply."
      ],
      "lesson": "1_2_3_markets"
     },
     {
      "id": "1.3.2.4",
      "n": 4,
      "title": "Price elasticity of demand (PED)",
      "know": [
       "a) Calculation of price elasticity of demand.",
       "b) Interpretation of numerical values of price elasticity of demand.",
       "c) The factors influencing price elasticity of demand.",
       "d) The significance of price elasticity of demand to businesses in terms of implications for pricing.",
       "e) Calculation and interpretation of the relationship between price elasticity of demand and total revenue."
      ],
      "lesson": "1_2_4_ped"
     },
     {
      "id": "1.3.2.5",
      "n": 5,
      "title": "Income elasticity of demand (YED)",
      "know": [
       "a) Calculation of income elasticity of demand.",
       "b) Normal and inferior goods.",
       "c) Interpretation of numerical values of income elasticity of demand.",
       "d) The factors influencing income elasticity of demand.",
       "e) The significance of income elasticity of demand to businesses."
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
       "a) Marketing objectives: increase market share; increase revenue; building a brand.",
       "b) The product life cycle and extension strategies.",
       "c) The Boston Matrix and the product portfolio.",
       "d) The concept of ‘marketing mix’.",
       "e) Marketing strategies appropriate for different types of market: mass markets; niche markets; business to business (B2B); business to consumer (B2C).",
       "f) Consumer behaviour – how businesses develop customer loyalty."
      ],
      "lesson": "1_3_3_1_objectives"
     },
     {
      "id": "1.3.3.2",
      "n": 2,
      "title": "Product/service design",
      "know": [
       "a) Design mix: function; aesthetics; cost/economic manufacture.",
       "b) Changes in the elements of the design mix to reflect social trends: concern over resource depletion: designing for waste minimisation, re-use and recycling; ethical sourcing."
      ],
      "lesson": "1_3_3_2_design"
     },
     {
      "id": "1.3.3.3",
      "n": 3,
      "title": "Promotion and branding",
      "know": [
       "a) Types of promotion.",
       "b) Types of branding.",
       "c) The benefits of strong branding: added value; ability to charge premium prices; reduced price elasticity of demand.",
       "d) Ways to build a brand: unique selling points (USPs)/differentiation; advertising; sponsorship; the use of social media.",
       "e) Changes in branding and promotion to reflect social trends: viral marketing; social media; emotional branding."
      ],
   "lesson": "1_3_3_3_promotion"
     },
     {
      "id": "1.3.3.4",
      "n": 4,
      "title": "Pricing strategies",
      "know": [
       "a) Types of pricing strategy: cost plus (mark-up on unit cost); price skimming; penetration; predatory; competitive; psychological.",
       "b) Factors that determine the most appropriate pricing strategy for a particular situation: number of USPs/amount of differentiation; price elasticity of demand; level of competition in the business environment; strength of brand; stage in the product life cycle; costs and the need to make a profit.",
       "c) Changes in pricing to reflect social trends: online sales; price comparison sites."
      ],
   "lesson": "1_3_3_4_pricing"
     },
     {
      "id": "1.3.3.5",
      "n": 5,
      "title": "Distribution",
      "know": [
       "a) Distribution channels: four stage: producer to wholesaler to retailer to consumer; three stage: producer to retailer to consumer; two stage: producer to consumer.",
       "b) Changes in distribution methods."
      ],
   "lesson": "1_3_3_5_distribution"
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
       "a) Staff as an asset; staff as a cost.",
       "b) Flexible workforce: multi-skilling; part-time and temporary; zero-hour contracts; flexible hours and home working; outsourcing.",
       "c) Distinction between dismissal and redundancy.",
       "d) Employer/employee relationships: individual approach; collective bargaining."
      ],
      "lesson": "1_3_4_1_staffing"
     },
     {
      "id": "1.3.4.2",
      "n": 2,
      "title": "Recruitment, selection and training",
      "know": [
       "a) Recruitment and selection process: internal versus external recruitment.",
       "b) Costs of recruitment, selection and training",
       "c) Types of training: induction; on-the-job; off-the-job."
      ],
      "lesson": "1_3_4_2_recruitment"
     },
     {
      "id": "1.3.4.3",
      "n": 3,
      "title": "Organisational design",
      "know": [
       "a) Structure: hierarchy; chain of command; span of control; centralised and decentralised.",
       "b) Types of structure: tall; flat; matrix.",
       "c) Impact of different organisational structures on business efficiency and employee motivation."
      ],
      "lesson": "1_3_4_3_design"
     },
     {
      "id": "1.3.4.4",
      "n": 4,
      "title": "Motivation in theory and practice",
      "know": [
       "a) The importance of employee motivation to a business",
       "b) Motivation theories: Taylor (scientific management); Mayo (human relations theory); Maslow (hierarchy of needs); Herzberg (two-factor theory).",
       "c) Financial methods to improve employee performance: piecework; commission; bonus; profit share; performance-related pay.",
       "d) Non-financial methods to improve employee performance: delegation; consultation; empowerment; team working; flexible working; job enrichment; job rotation; job enlargement."
      ],
      "lesson": "1_3_4_4_motivation"
     },
     {
      "id": "1.3.4.5",
      "n": 5,
      "title": "Leadership",
      "know": [
       "a) Leadership: the distinction between management and leadership.",
       "b) Types of leadership style: autocratic; paternalistic; democratic; laissez-faire.",
       "c) The difficulty of moving from entrepreneur to leader."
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
       "a) Creating and setting up a business.",
       "b) Running and expanding/developing a business.",
       "c) Innovation within a business (intrapreneurship).",
       "d) Barriers to entrepreneurship.",
       "e) Anticipating risk and uncertainty in the business environment."
      ],
   "lesson": "1_3_5_1_entrepreneur"
     },
     {
      "id": "1.3.5.2",
      "n": 2,
      "title": "Entrepreneurial motives and characteristics",
      "know": [
       "a) Characteristics and skills required.",
       "b) Reasons why people set up businesses: financial motives: profit maximisation and profit satisficing; non-financial motives: ethical stance, social entrepreneurship, independence and home working."
      ],
   "lesson": "1_3_5_2_motives"
     },
     {
      "id": "1.3.5.3",
      "n": 3,
      "title": "Business objectives",
      "know": [
       "a) Survival.",
       "b) Profit maximisation.",
       "c) Other objectives: sales maximisation; market share; cost efficiency; employee welfare; customer satisfaction; social objectives."
      ],
   "lesson": "1_3_5_3_objectives"
     },
     {
      "id": "1.3.5.4",
      "n": 4,
      "title": "Business choices",
      "know": [
       "a) Opportunity cost.",
       "b) Trade-offs."
      ],
   "lesson": "1_3_5_4_choices"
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
       "a) Content of a business plan.",
       "b) Relevance and uses of a business plan."
      ],
   "lesson": "2_3_1_1_planning"
     },
     {
      "id": "2.3.1.2",
      "n": 2,
      "title": "Internal finance",
      "know": [
       "a) Owner’s capital: personal savings.",
       "b) Retained profit.",
       "c) Sale of assets."
      ],
   "lesson": "2_3_1_2_internal"
     },
     {
      "id": "2.3.1.3",
      "n": 3,
      "title": "External finance",
      "know": [
       "a) Sources of finance and their suitability for different circumstances: family and friends; banks; peer-to-peer funding; business angels; crowd funding; other businesses.",
       "b) Methods of finance and their suitability for different circumstances: loans; share capital; venture capital; overdrafts; leasing; trade credit; grants."
      ],
   "lesson": "2_3_1_3_external"
     },
     {
      "id": "2.3.1.4",
      "n": 4,
      "title": "Forms of business",
      "know": [
       "a) Sole trader, partnership and private limited company (Ltd).",
       "b) Franchising, social enterprise, lifestyle businesses, online businesses.",
       "c) Growth to public limited companies (plc) and stock market flotation."
      ],
   "lesson": "2_3_1_4_forms"
     },
     {
      "id": "2.3.1.5",
      "n": 5,
      "title": "Liability",
      "know": [
       "a) Implications of limited and unlimited liability, including advantages and disadvantages.",
       "b) Finance appropriate for limited and unlimited liability businesses."
      ],
   "lesson": "2_3_1_5_liability"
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
       "a) Calculation of sales volume and sales revenue.",
       "b) Calculation of fixed, variable costs, total costs and average costs.",
       "c) Ways of improving sales volumes and sales revenues."
      ],
   "lesson": "2_3_2_1_revenue"
     },
     {
      "id": "2.3.2.2",
      "n": 2,
      "title": "Sales forecasting",
      "know": [
       "a) Purpose of sales forecasts.",
       "b) Factors affecting sales forecasts: consumer trends; economic variables; actions of competitors.",
       "c) Difficulties of sales forecasting."
      ],
   "lesson": "2_3_2_2_forecasting"
     },
     {
      "id": "2.3.2.3",
      "n": 3,
      "title": "Break-even",
      "know": [
       "a) Contribution: selling price − variable cost per unit.",
       "b) Break-even point: total fixed costs + total variable costs = total revenue.",
       "c) Using contribution to calculate the break-even point.",
       "d) Margin of safety.",
       "e) Interpretation of break-even charts.",
       "f) Limitations of break-even analysis."
      ],
   "lesson": "2_3_2_3_breakeven"
     },
     {
      "id": "2.3.2.4",
      "n": 4,
      "title": "Cash flow",
      "know": [
       "a) Construction and interpretation of simple cash-flow forecasts.",
       "b) Use and limitations of cash-flow forecasts."
      ],
   "lesson": "2_3_2_4_cashflow"
     },
     {
      "id": "2.3.2.5",
      "n": 5,
      "title": "Budgets",
      "know": [
       "a) Purposes of budgets.",
       "b) Types of budget: based on historical figures; zero based.",
       "c) Variance analysis.",
       "d) Difficulties of budgeting."
      ],
   "lesson": "2_3_2_5_budgets"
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
       "a) Calculation of: gross profit; operating profit; profit for the year (net profit).",
       "b) Ways to increase profits.",
       "c) Statement of comprehensive income (profit and loss account): measuring profitability: calculation of gross profit margin, operating profit margin, and profit for the year (net profit) margin; ways to improve profitability."
      ],
   "lesson": "2_3_3_1_profit"
     },
     {
      "id": "2.3.3.2",
      "n": 2,
      "title": "Liquidity",
      "know": [
       "a) Distinction between profit and cash.",
       "b) Statement of financial position (balance sheet): measuring liquidity: calculating current ratio and acid test ratio; ways to improve liquidity, including assets, supplier credit terms, factoring, inventory JIT.",
       "c) Working capital and its management: the importance of cash."
      ],
   "lesson": "2_3_3_2_liquidity"
     },
     {
      "id": "2.3.3.3",
      "n": 3,
      "title": "Business failure",
      "know": [
       "a) Internal causes of business failure: poor management of cash flow; overestimation of sales; overtrading; poor inventory control; poor marketing; poor quality.",
       "b) External causes of business failure: market conditions; competition; economic; exchange rates; interest rates; government regulations; supplier problems; natural phenomena."
      ],
   "lesson": "2_3_3_3_failure"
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
       "a) Methods of production: job; batch; flow; cell.",
       "b) Productivity: output per unit of input per time period; factors influencing productivity; link between productivity and competitiveness; ways to improve productivity.",
       "c) Efficiency: production at minimum average cost; factors influencing efficiency; ways to improve efficiency.",
       "d) The distinction between labour- and capital-intensive production.",
       "e) Competitive advantage from short product lead-in times."
      ],
   "lesson": "2_3_4_1_production"
     },
     {
      "id": "2.3.4.2",
      "n": 2,
      "title": "Capacity utilisation",
      "know": [
       "a) Capacity utilisation: current output (divided by) maximum possible output (× 100).",
       "b) Implications of under- and over-utilisation of capacity.",
       "c) Ways of improving capacity utilisation (under and over utilisation)."
      ],
   "lesson": "2_3_4_2_capacity"
     },
     {
      "id": "2.3.4.3",
      "n": 3,
      "title": "Inventory control",
      "know": [
       "a) Interpretation of inventory control diagram.",
       "b) Buffer inventory.",
       "c) Implications of poor inventory control.",
       "d) Just in time (JIT).",
       "e) Waste minimisation.",
       "f) Competitive advantage from lean production."
      ],
   "lesson": "2_3_4_3_inventory"
     },
     {
      "id": "2.3.4.4",
      "n": 4,
      "title": "Quality management",
      "know": [
       "a) Quality: control; assurance; circles.",
       "b) Total Quality Management (TQM).",
       "c) Continuous improvement (Kaizen).",
       "d) Competitive advantage from quality management."
      ],
   "lesson": "2_3_4_4_quality"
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
       "a) The effect on businesses of, and how they can best respond to, changes in: the rate of inflation; exchange rates (appreciation, depreciation); interest rates; taxation and government spending; the business cycle."
      ],
   "lesson": "2_3_5_1_economic"
     },
     {
      "id": "2.3.5.2",
      "n": 2,
      "title": "Legislation",
      "know": [
       "a) The effects on businesses of: consumer protection; employee protection; environmental protection; competition policy; health and safety; intellectual property rights (copyright, patents and trademarks)."
      ],
   "lesson": "2_3_5_2_legislation"
     },
     {
      "id": "2.3.5.3",
      "n": 3,
      "title": "The competitive environment",
      "know": [
       "a) The effects on businesses of competition in terms of competitor: numbers; size; behaviour.",
       "b) Ways for a small business to compete in a competitive market."
      ],
   "lesson": "2_3_5_3_competition"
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
       "a) Development of corporate objectives from mission statement/corporate aims.",
       "b) Critical appraisal of mission statements."
      ],
   "lesson": "3_3_1_1_objectives"
     },
     {
      "id": "3.3.1.2",
      "n": 2,
      "title": "Theories of corporate strategy",
      "know": [
       "a) Development of corporate strategy: Ansoff’s Matrix; Porter’s Strategic Matrix.",
       "b) Aim of portfolio analysis.",
       "c) Effect of strategic and tactical decisions on human, physical, and financial resources."
      ],
   "lesson": "3_3_1_2_strategy"
     },
     {
      "id": "3.3.1.3",
      "n": 3,
      "title": "SWOT analysis",
      "know": [
       "a) SWOT analysis: internal considerations: strengths and weaknesses; external considerations: opportunities and threats."
      ],
   "lesson": "3_3_1_3_swot"
     },
     {
      "id": "3.3.1.4",
      "n": 4,
      "title": "Impact of external influences",
      "know": [
       "a) PESTLE (political, economic, social, technological, legal and environmental).",
       "b) The changing competitive environment.",
       "c) Porter’s five forces."
      ],
   "lesson": "3_3_1_4_external"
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
       "a) Objectives of growth: economies of scale (internal and external); increased market power over customers and suppliers; increased market share and brand recognition; increased profitability.",
       "b) The distinction between inorganic and organic growth."
      ],
   "lesson": "3_3_2_1_growth"
     },
     {
      "id": "3.3.2.2",
      "n": 2,
      "title": "Organic growth",
      "know": [
       "a) Methods of growing organically.",
       "b) Advantages and disadvantages of organic growth."
      ],
   "lesson": "3_3_2_2_organic"
     },
     {
      "id": "3.3.2.3",
      "n": 3,
      "title": "Inorganic growth",
      "know": [
       "a) Mergers and takeovers: reasons for mergers and takeovers; distinction between mergers and takeovers; horizontal and vertical integration; conglomerates; financial risks and rewards.",
       "b) Advantages and disadvantages of inorganic growth."
      ],
   "lesson": "3_3_2_3_inorganic"
     },
     {
      "id": "3.3.2.4",
      "n": 4,
      "title": "Problems arising from growth",
      "know": [
       "a) Diseconomies of scale.",
       "b) Internal communication.",
       "c) Overtrading."
      ],
   "lesson": "3_3_2_4_problems"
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
       "a) Calculation of time-series analysis: moving averages (three period/four quarter).",
       "b) Interpretation of scatter graphs and line of best fit: extrapolation of past data to future.",
       "c) Limitations of quantitative sales forecasting techniques."
      ],
   "lesson": "3_3_3_1_forecasting"
     },
     {
      "id": "3.3.3.2",
      "n": 2,
      "title": "Investment appraisal",
      "know": [
       "a) Simple payback.",
       "b) Average (accounting) rate of return.",
       "c) Discounted cash flow (net present value only).",
       "d) Calculations and interpretations of figures generated by these techniques.",
       "e) Limitations of these techniques."
      ],
   "lesson": "3_3_3_2_appraisal"
     },
     {
      "id": "3.3.3.3",
      "n": 3,
      "title": "Decision trees",
      "know": [
       "a) Construct and interpret simple decision-tree diagrams.",
       "b) Calculations and interpretations of figures generated by these techniques.",
       "c) Limitations of using decision trees."
      ],
   "lesson": "3_3_3_3_trees"
     },
     {
      "id": "3.3.3.4",
      "n": 4,
      "title": "Critical path analysis",
      "know": [
       "a) Nature and purpose of critical path analysis.",
       "b) Complete and interpret simple networks to identify the critical path.",
       "c) Calculate: earliest start time; latest finish time; total float.",
       "d) Limitations of using critical path analysis."
      ],
   "lesson": "3_3_3_4_cpa"
     },
     {
      "id": "3.3.3.5",
      "n": 5,
      "title": "Contribution",
      "know": [
       "a) Nature and purpose of contribution.",
       "b) Calculation and interpretation of contribution.",
       "c) Use of contribution as a decision-making technique."
      ],
   "lesson": "3_3_3_5_contribution"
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
       "a) Strong and weak cultures.",
       "b) Classification of company cultures: power; role; task; person.",
       "c) How corporate culture is formed.",
       "d) Difficulties in changing an established culture."
      ],
   "lesson": "3_3_4_1_culture"
     },
     {
      "id": "3.3.4.2",
      "n": 2,
      "title": "Stakeholder model versus shareholder model",
      "know": [
       "a) Internal and external stakeholders.",
       "b) Stakeholder objectives.",
       "c) Stakeholder and shareholder influences: stakeholder: that the business considers all of its stakeholders in its business decisions/objectives; shareholder: that the business should focus purely on shareholder returns (increasing share price and dividends) in its business decisions/objectives.",
       "d) The potential for conflict between profit-based (shareholder) and wider objectives (stakeholder)."
      ],
   "lesson": "3_3_4_2_stakeholders"
     },
     {
      "id": "3.3.4.3",
      "n": 3,
      "title": "Business ethics",
      "know": [
       "a) Ethics of strategic decisions: trade-offs between profit and ethics.",
       "b) Pay and rewards.",
       "c) Corporate social responsibility (CSR)."
      ],
   "lesson": "3_3_4_3_ethics"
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
       "a) Statement of comprehensive income (profit and loss account): key information; stakeholder interest.",
       "b) Statement of financial position (balance sheet): key information; stakeholder interest."
      ],
   "lesson": "3_3_5_1_statements"
     },
     {
      "id": "3.3.5.2",
      "n": 2,
      "title": "Ratio analysis",
      "know": [
       "a) Calculate: profitability (gross profit margin and profit for the year margin); liquidity (current and acid test ratios); gearing ratio; return on capital employed (ROCE).",
       "b) Interpret ratios to make business decisions.",
       "c) The limitations of ratio analysis."
      ],
   "lesson": "3_3_5_2_ratios"
     },
     {
      "id": "3.3.5.3",
      "n": 3,
      "title": "Human resources",
      "know": [
       "a) Calculate and interpret the following to help make business decisions: labour productivity; labour turnover and retention; absenteeism.",
       "b) Limitations of these calculations.",
       "c) Human resource strategies to increase productivity and retention and to reduce turnover and absenteeism: financial rewards; employee share ownership; consultation strategies; empowerment strategies."
      ],
   "lesson": "3_3_5_3_hr"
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
       "a) Organisational culture.",
       "b) Size of organisation.",
       "c) Time/speed of change.",
       "d) Managing resistance to change.",
       "e) Transformative leadership."
      ],
   "lesson": "3_3_6_1_change"
     },
     {
      "id": "3.3.6.2",
      "n": 2,
      "title": "Contingency planning",
      "know": [
       "a) Identifying key risks through risk assessment: natural disasters; IT systems failure; loss of key staff.",
       "b) Planning for risk mitigation: business continuity; succession planning."
      ],
   "lesson": "3_3_6_2_contingency"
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
       "a) Characteristics of developed, developing and emerging economies.",
       "b) Growing economic power of countries within Asia, Africa and other parts of the world.",
       "c) Implications of economic growth for individuals and businesses: trade opportunities for businesses; employment patterns.",
       "d) Indicators of growth: gross domestic product (GDP) and GDP per capita; human development index (HDI)."
      ],
   "lesson": "4_3_1_1_economies"
     },
     {
      "id": "4.3.1.2",
      "n": 2,
      "title": "International trade and business growth",
      "know": [
       "a) Exports and imports.",
       "b) Implications of increasing specialisation by countries and businesses.",
       "c) Foreign direct investment (FDI) and link to business growth."
      ]
     },
     {
      "id": "4.3.1.3",
      "n": 3,
      "title": "Factors contributing to increased globalisation",
      "know": [
       "a) Trade liberalisation, the reduction of trade barriers and the role of the WTO.",
       "b) Political change.",
       "c) Reduced cost of transport and communication.",
       "d) Increased significance of global (multinational) corporations (MNCs).",
       "e) Increased investment flows (FDI).",
       "f) Migration within and between economies.",
       "g) Growth of the global labour force.",
       "h) Structural change.",
       "i) Impact on businesses of increased globalisation."
      ]
     },
     {
      "id": "4.3.1.4",
      "n": 4,
      "title": "Protectionism",
      "know": [
       "a) Reasons for protectionism.",
       "b) Tariffs.",
       "c) Import quotas.",
       "d) Other trade barriers: government legislation; domestic subsidies.",
       "e) Impact on businesses of protectionism."
      ]
     },
     {
      "id": "4.3.1.5",
      "n": 5,
      "title": "Trading blocs",
      "know": [
       "a) Expansion of trading blocs: EU and the single market; ASEAN; NAFTA.",
       "b) The impact on businesses of trading blocs."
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
       "a) Push factors: saturated markets; competition.",
       "b) Pull factors: increased sales and profitability; risk spreading and economies of scale.",
       "c) Cost competitiveness by off-shoring and outsourcing.",
       "d) Extending the product life cycle."
      ],
   "lesson": "4_3_2_1_conditions"
     },
     {
      "id": "4.3.2.2",
      "n": 2,
      "title": "Assessment of a country as a market",
      "know": [
       "a) Factors to consider: levels and growth of disposable income; ease of doing business; infrastructure; political stability; exchange rates.",
       "b) Application of Porter’s five forces in assessing potential markets."
      ],
   "lesson": "4_3_2_2_market"
     },
     {
      "id": "4.3.2.3",
      "n": 3,
      "title": "Assessment of a country as a production location",
      "know": [
       "a) Factors to consider: costs of production; skills and availability of labour force; infrastructure; location in trade bloc; government incentives; ease of doing business; political stability; natural resources; likely return on investment."
      ],
   "lesson": "4_3_2_3_location"
     },
     {
      "id": "4.3.2.4",
      "n": 4,
      "title": "Reasons for global mergers, takeovers or joint ventures",
      "know": [
       "a) Spreading risk and economies of scale.",
       "b) Entering new markets/trade blocs.",
       "c) Acquiring national/international brand names/patents.",
       "d) Securing resources/supplies.",
       "e) Maintaining/increasing global competitiveness.",
       "f) Reducing competition.",
       "g) Making use of local knowledge.",
       "h) Government or legal requirement.",
       "i) Accessing supply chains/distribution networks.",
       "j) Sharing costs/risks."
      ],
   "lesson": "4_3_2_4_mergers"
     },
     {
      "id": "4.3.2.5",
      "n": 5,
      "title": "Global expansion and uncertainty",
      "know": [
       "a) The impact on businesses of movements in exchange rates.",
       "b) Skill shortages and their impact on international competitiveness."
      ],
   "lesson": "4_3_2_5_uncertainty"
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
       "a) Global marketing strategy and global localisation (glocalisation).",
       "b) Different marketing approaches: domestic/ethnocentric; mixed/geocentric; international/polycentric.",
       "c) Application and adaptation of the marketing mix (4Ps) to global markets.",
       "d) Application of Ansoff’s matrix and Porter’s matrix to global marketing decisions."
      ],
   "lesson": "4_3_3_1_marketing"
     },
     {
      "id": "4.3.3.2",
      "n": 2,
      "title": "Niche markets",
      "know": [
       "a) Cultural diversity: recognition that groups of people across the globe have different interests and values.",
       "b) Features of global niche markets.",
       "c) Application and adaptation of the marketing mix (4Ps) to suit global niches."
      ],
   "lesson": "4_3_3_2_niche"
     },
     {
      "id": "4.3.3.3",
      "n": 3,
      "title": "Cultural/social factors",
      "know": [
       "a) Considerations for businesses: cultural differences; different tastes and preferences; language and unintended meanings; inappropriate branding and promotion."
      ],
   "lesson": "4_3_3_3_cultural"
     }
    ]
   },
   {
    "code": "4.3.4",
    "title": "Global industries and companies (multinational corporations)",
    "points": [
     {
      "id": "4.3.4.1",
      "n": 1,
      "title": "The impact of MNCs",
      "know": [
       "a) Impact of MNCs on the local economy: local labour, wages, working conditions and job creation; local businesses; the local community and environment.",
       "b) Impact of MNCs on the national economy: economic growth; FDI flows; balance of payments; technology and skills transfer; consumers; business culture; tax revenues."
      ]
     },
     {
      "id": "4.3.4.2",
      "n": 2,
      "title": "International business ethics",
      "know": [
       "a) Stakeholder conflicts.",
       "b) Environmental considerations: emissions and waste disposal; sustainability.",
       "c) Supply chain considerations: pay and working conditions; exploitation of labour and child labour.",
       "d) Marketing considerations: misleading product labelling; inappropriate marketing activities."
      ]
     },
     {
      "id": "4.3.4.3",
      "n": 3,
      "title": "Controlling MNCs",
      "know": [
       "a) Factors to consider: power of MNC; political influence; legal control; consumer pressure; pressure groups; social media; self-regulation."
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
       "3.3.3.4",
      "3.3.3.5"
      ],
      "note": "End of topic check: 3.3.3 (all five techniques)"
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

window.HUB_DATA.revision = {
 "banks": [],
 "guides": [
  {
   "id": "ig1",
   "unit": 1,
   "title": "Marketing and people",
   "pages": 61,
   "intro": {
    "from": 4,
    "to": 7
   },
   "topics": [
    {
     "code": "1.1.1",
     "title": "The market",
     "from": 8,
     "to": 10
    },
    {
     "code": "1.1.2",
     "title": "Market research",
     "from": 11,
     "to": 13
    },
    {
     "code": "1.1.3",
     "title": "Market positioning",
     "from": 14,
     "to": 16
    },
    {
     "code": "1.2.1",
     "title": "Demand",
     "from": 17,
     "to": 19
    },
    {
     "code": "1.2.2",
     "title": "Supply",
     "from": 20,
     "to": 21
    },
    {
     "code": "1.2.3",
     "title": "Markets and equilibrium",
     "from": 22,
     "to": 23
    },
    {
     "code": "1.2.4",
     "title": "Price elasticity of demand",
     "from": 24,
     "to": 25
    },
    {
     "code": "1.2.5",
     "title": "Income elasticity of demand",
     "from": 26,
     "to": 27
    },
    {
     "code": "1.3.1",
     "title": "Marketing objectives and strategy",
     "from": 28,
     "to": 30
    },
    {
     "code": "1.3.2",
     "title": "Product and service design",
     "from": 31,
     "to": 32
    },
    {
     "code": "1.3.3",
     "title": "Promotion and branding",
     "from": 33,
     "to": 34
    },
    {
     "code": "1.3.4",
     "title": "Pricing strategies",
     "from": 35,
     "to": 36
    },
    {
     "code": "1.3.5",
     "title": "Distribution",
     "from": 37,
     "to": 38
    },
    {
     "code": "1.4.1",
     "title": "Approaches to staffing",
     "from": 39,
     "to": 40
    },
    {
     "code": "1.4.2",
     "title": "Recruitment, selection and training",
     "from": 41,
     "to": 42
    },
    {
     "code": "1.4.3",
     "title": "Organisational design",
     "from": 43,
     "to": 45
    },
    {
     "code": "1.4.4",
     "title": "Motivation in theory and practice",
     "from": 46,
     "to": 48
    },
    {
     "code": "1.4.5",
     "title": "Leadership",
     "from": 49,
     "to": 51
    },
    {
     "code": "1.5.1",
     "title": "The role of an entrepreneur",
     "from": 52,
     "to": 53
    },
    {
     "code": "1.5.2",
     "title": "Entrepreneurial motives and characteristics",
     "from": 54,
     "to": 55
    },
    {
     "code": "1.5.3",
     "title": "Business objectives",
     "from": 56,
     "to": 57
    },
    {
     "code": "1.5.4",
     "title": "Business choices",
     "from": 58,
     "to": 59
    }
   ],
   "tail": {
    "label": "Formula bank and Model and diagram bank",
    "from": 60,
    "to": 61
   }
  },
  {
   "id": "ig2",
   "unit": 2,
   "title": "Managing business activities",
   "pages": 51,
   "intro": {
    "from": 3,
    "to": 6
   },
   "topics": [
    {
     "code": "2.1.1",
     "title": "Planning",
     "from": 7,
     "to": 8
    },
    {
     "code": "2.1.2",
     "title": "Internal finance",
     "from": 9,
     "to": 10
    },
    {
     "code": "2.1.3",
     "title": "External finance",
     "from": 11,
     "to": 12
    },
    {
     "code": "2.1.4",
     "title": "Forms of business",
     "from": 13,
     "to": 14
    },
    {
     "code": "2.1.5",
     "title": "Liability",
     "from": 15,
     "to": 16
    },
    {
     "code": "2.2.1",
     "title": "Sales, revenue and costs",
     "from": 17,
     "to": 18
    },
    {
     "code": "2.2.2",
     "title": "Sales forecasting",
     "from": 19,
     "to": 20
    },
    {
     "code": "2.2.3",
     "title": "Break-even",
     "from": 21,
     "to": 23
    },
    {
     "code": "2.2.4",
     "title": "Cash flow",
     "from": 24,
     "to": 25
    },
    {
     "code": "2.2.5",
     "title": "Budgets",
     "from": 26,
     "to": 27
    },
    {
     "code": "2.3.1",
     "title": "Profit",
     "from": 28,
     "to": 29
    },
    {
     "code": "2.3.2",
     "title": "Liquidity",
     "from": 30,
     "to": 31
    },
    {
     "code": "2.3.3",
     "title": "Business failure",
     "from": 32,
     "to": 33
    },
    {
     "code": "2.4.1",
     "title": "Production, productivity and efficiency",
     "from": 34,
     "to": 35
    },
    {
     "code": "2.4.2",
     "title": "Capacity utilisation",
     "from": 36,
     "to": 37
    },
    {
     "code": "2.4.3",
     "title": "Inventory control",
     "from": 38,
     "to": 40
    },
    {
     "code": "2.4.4",
     "title": "Quality management",
     "from": 41,
     "to": 42
    },
    {
     "code": "2.5.1",
     "title": "Economic influences",
     "from": 43,
     "to": 45
    },
    {
     "code": "2.5.2",
     "title": "Legislation",
     "from": 46,
     "to": 47
    },
    {
     "code": "2.5.3",
     "title": "The competitive environment",
     "from": 48,
     "to": 49
    }
   ],
   "tail": {
    "label": "Formula bank and Model and diagram bank",
    "from": 50,
    "to": 51
   }
  },
  {
   "id": "ig3",
   "unit": 3,
   "title": "Business decisions and strategy",
   "pages": 58,
   "intro": {
    "from": 4,
    "to": 7
   },
   "topics": [
    {
     "code": "3.1.1",
     "title": "Corporate objectives",
     "from": 8,
     "to": 9
    },
    {
     "code": "3.1.2",
     "title": "Theories of corporate strategy",
     "from": 10,
     "to": 12
    },
    {
     "code": "3.1.3",
     "title": "SWOT analysis",
     "from": 13,
     "to": 14
    },
    {
     "code": "3.1.4",
     "title": "Impact of external influences",
     "from": 15,
     "to": 16
    },
    {
     "code": "3.2.1",
     "title": "Growth",
     "from": 17,
     "to": 19
    },
    {
     "code": "3.2.2",
     "title": "Organic growth",
     "from": 20,
     "to": 21
    },
    {
     "code": "3.2.3",
     "title": "Inorganic growth",
     "from": 22,
     "to": 23
    },
    {
     "code": "3.2.4",
     "title": "Problems arising from growth",
     "from": 24,
     "to": 25
    },
    {
     "code": "3.3.1",
     "title": "Quantitative sales forecasting",
     "from": 26,
     "to": 28
    },
    {
     "code": "3.3.2",
     "title": "Investment appraisal",
     "from": 29,
     "to": 31
    },
    {
     "code": "3.3.3",
     "title": "Decision trees",
     "from": 32,
     "to": 33
    },
    {
     "code": "3.3.4",
     "title": "Critical path analysis",
     "from": 34,
     "to": 35
    },
    {
     "code": "3.3.5",
     "title": "Contribution",
     "from": 36,
     "to": 37
    },
    {
     "code": "3.4.1",
     "title": "Corporate culture",
     "from": 38,
     "to": 40
    },
    {
     "code": "3.4.2",
     "title": "Shareholders vs stakeholders",
     "from": 41,
     "to": 42
    },
    {
     "code": "3.4.3",
     "title": "Business ethics",
     "from": 43,
     "to": 45
    },
    {
     "code": "3.5.1",
     "title": "Interpreting financial statements",
     "from": 46,
     "to": 47
    },
    {
     "code": "3.5.2",
     "title": "Ratio analysis",
     "from": 48,
     "to": 49
    },
    {
     "code": "3.5.3",
     "title": "Human resources",
     "from": 50,
     "to": 51
    },
    {
     "code": "3.6.1",
     "title": "Key factors in change",
     "from": 52,
     "to": 54
    },
    {
     "code": "3.6.2",
     "title": "Contingency planning",
     "from": 55,
     "to": 56
    }
   ],
   "tail": {
    "label": "Formula bank and Model and diagram bank",
    "from": 57,
    "to": 58
   }
  },
  {
   "id": "ig4",
   "unit": 4,
   "title": "Global business",
   "pages": 40,
   "intro": {
    "from": 3,
    "to": 6
   },
   "topics": [
    {
     "code": "4.1.1",
     "title": "Growing economies",
     "from": 7,
     "to": 8
    },
    {
     "code": "4.1.2",
     "title": "International trade and business growth",
     "from": 9,
     "to": 10
    },
    {
     "code": "4.1.3",
     "title": "Factors contributing to increased globalisation",
     "from": 11,
     "to": 12
    },
    {
     "code": "4.1.4",
     "title": "Protectionism",
     "from": 13,
     "to": 14
    },
    {
     "code": "4.1.5",
     "title": "Trading blocs",
     "from": 15,
     "to": 16
    },
    {
     "code": "4.2.1",
     "title": "Conditions that prompt trade",
     "from": 17,
     "to": 18
    },
    {
     "code": "4.2.2",
     "title": "Assessment of a country as a market",
     "from": 19,
     "to": 20
    },
    {
     "code": "4.2.3",
     "title": "Assessment of a country as a production",
     "from": 21,
     "to": 22
    },
    {
     "code": "4.2.4",
     "title": "Reasons for global mergers or joint ventures",
     "from": 23,
     "to": 24
    },
    {
     "code": "4.2.5",
     "title": "Global competitiveness",
     "from": 25,
     "to": 26
    },
    {
     "code": "4.3.1",
     "title": "Global marketing",
     "from": 27,
     "to": 28
    },
    {
     "code": "4.3.2",
     "title": "Global niche markets",
     "from": 29,
     "to": 30
    },
    {
     "code": "4.3.3",
     "title": "Cultural and social factors",
     "from": 31,
     "to": 32
    },
    {
     "code": "4.4.1",
     "title": "The impact of multinational corporations",
     "from": 33,
     "to": 34
    },
    {
     "code": "4.4.2",
     "title": "Ethics",
     "from": 35,
     "to": 36
    },
    {
     "code": "4.4.3",
     "title": "Controlling MNCs",
     "from": 37,
     "to": 38
    }
   ],
   "tail": {
    "label": "Formula bank and Model and diagram bank",
    "from": 39,
    "to": 40
   }
  }
 ],
 "unitTitles": {
  "1": "Marketing and people",
  "2": "Managing business activities",
  "3": "Business decisions and strategy",
  "4": "Global business"
 },
 "booklets": [
  {
   "id": "u1cust",
   "unit": 1,
   "code": "1.3.1",
   "title": "Meeting customer needs",
   "pages": 136,
   "intro": {
    "from": 1,
    "to": 3
   },
   "items": [
    {
     "q": 1,
     "biz": "Skechers",
     "topic": "Focus groups",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2020",
     "from": 4,
     "to": 6,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "Analyse two advantages of using focus groups for a business such as Skechers."
    },
    {
     "q": 2,
     "biz": "The Coffee House",
     "topic": "Secondary research",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2024",
     "from": 7,
     "to": 10,
     "ex": [
      7,
      7
     ],
     "th": [
      8,
      9
     ],
     "qt": "Analyse two methods of secondary research The Coffee House could use to help grow its business."
    },
    {
     "q": 3,
     "biz": "JLP",
     "topic": "Primary research",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2025",
     "from": 11,
     "to": 13,
     "ex": [
      11,
      11
     ],
     "th": [
      12,
      12
     ],
     "qt": "Analyse two possible problems for JLP of using primary research to gather market data for its Partnership Plan."
    },
    {
     "q": 4,
     "biz": "Sony",
     "topic": "Product orientation",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2025",
     "from": 14,
     "to": 16,
     "ex": [
      14,
      14
     ],
     "th": [
      15,
      15
     ],
     "qt": "Assess the advantages for a business, such as Sony, of using a product orientation approach when developing its products."
    },
    {
     "q": 5,
     "biz": "Chocolate market",
     "topic": "Market segmentation",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2021",
     "from": 17,
     "to": 20,
     "ex": [
      17,
      17
     ],
     "th": [
      18,
      19
     ],
     "qt": "Assess the advantages of market segmentation to a business in the chocolate market."
    },
    {
     "q": 6,
     "biz": "Coca-Cola",
     "topic": "Interviews",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2019",
     "from": 21,
     "to": 23,
     "ex": [
      21,
      21
     ],
     "th": [
      22,
      22
     ],
     "qt": "Assess the advantages for a company, such as Coca-Cola, of using face-to-face surveys when collecting market data."
    },
    {
     "q": 7,
     "biz": "Oppo",
     "topic": "Primary research",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2021",
     "from": 24,
     "to": 26,
     "ex": [
      24,
      24
     ],
     "th": [
      25,
      25
     ],
     "qt": "During its market research, Oppo used two primary research methods, interviews and product trials. Assess the advantages to Oppo of using these methods when developing its brand."
    },
    {
     "q": 8,
     "biz": "Lehman",
     "topic": "Niche markets",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2020",
     "from": 27,
     "to": 29,
     "ex": [
      27,
      27
     ],
     "th": [
      28,
      28
     ],
     "qt": "Assess the benefits of operating in a niche market for a business such as Lehman's."
    },
    {
     "q": 9,
     "biz": "GoPro",
     "topic": "Product orientation",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2022",
     "from": 30,
     "to": 32,
     "ex": [
      30,
      30
     ],
     "th": [
      31,
      31
     ],
     "qt": "Assess the benefits of using a product orientation approach for a business such as GoPro."
    },
    {
     "q": 10,
     "biz": "Mr Cory's Cookies",
     "topic": "Online retailing",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2023",
     "from": 33,
     "to": 35,
     "ex": [
      33,
      33
     ],
     "th": [
      34,
      34
     ],
     "qt": "Assess the decision by Mr Cory's Cookies to use only online retailing to sell its cookies."
    },
    {
     "q": 11,
     "biz": "Just Naples",
     "topic": "Secondary research",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2026",
     "from": 36,
     "to": 38,
     "ex": [
      36,
      36
     ],
     "th": [
      37,
      37
     ],
     "qt": "Just Naples aims to increase its market share of pizza sales in Australia. Assess the extent to which secondary research may help Just Naples to achieve this aim."
    },
    {
     "q": 12,
     "biz": "Market Kurly",
     "topic": "Market mapping",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2024",
     "from": 39,
     "to": 41,
     "ex": [
      39,
      39
     ],
     "th": [
      40,
      40
     ],
     "qt": "Assess the likely benefits of market mapping to Market Kurly when Sophie Kim started her business."
    },
    {
     "q": 13,
     "biz": "Nando",
     "topic": "Market research data",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2023",
     "from": 42,
     "to": 45,
     "ex": [
      42,
      42
     ],
     "th": [
      43,
      44
     ],
     "qt": "Nando's collected market research data in China using random sampling. Assess the likely disadvantages to Nando's of using random sampling."
    },
    {
     "q": 14,
     "biz": "Vietjet Air",
     "topic": "Market research data",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2022",
     "from": 46,
     "to": 49,
     "ex": [
      46,
      46
     ],
     "th": [
      47,
      48
     ],
     "qt": "Vietjet Air has 80 planes. Each plane: has 240 seats flies 3 flights a day is 88% full. Using this data, calculate the total demand for Vietjet Air seats each day. You are advised to show your working."
    },
    {
     "q": 15,
     "biz": "",
     "topic": "Market share",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2021",
     "from": 50,
     "to": 53,
     "ex": [
      50,
      50
     ],
     "th": [
      51,
      52
     ],
     "qt": "The total revenue in 2018 for global chocolate sales was $130bn. Using this data and Extract B, calculate, to two decimal places, the total percentage market share of the top three chocolate manufacturers. You are advised to show your working."
    },
    {
     "q": 16,
     "biz": "Key term",
     "topic": "Competitive advantage",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2023",
     "from": 54,
     "to": 57,
     "ex": [
      54,
      54
     ],
     "th": [
      55,
      56
     ],
     "qt": "Define the term 'competitive advantage'. (Extract A, line 5)"
    },
    {
     "q": 17,
     "biz": "Key term",
     "topic": "Branding",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2021",
     "from": 58,
     "to": 60,
     "ex": [
      58,
      58
     ],
     "th": [
      59,
      59
     ],
     "qt": "Define the term 'brand'. (Extract A, line 9)"
    },
    {
     "q": 18,
     "biz": "Key term",
     "topic": "Competition",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2026",
     "from": 61,
     "to": 63,
     "ex": [
      61,
      61
     ],
     "th": [
      62,
      62
     ],
     "qt": "Define the term ‘competition’. (Extract A, line 8)"
    },
    {
     "q": 19,
     "biz": "Key term",
     "topic": "Dynamic markets",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2024",
     "from": 64,
     "to": 66,
     "ex": [
      64,
      64
     ],
     "th": [
      65,
      65
     ],
     "qt": "Define the term 'dynamic market'. (Extract A, line 3)"
    },
    {
     "q": 20,
     "biz": "Key term",
     "topic": "Market share",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2022",
     "from": 67,
     "to": 69,
     "ex": [
      67,
      67
     ],
     "th": [
      68,
      68
     ],
     "qt": "Define the term 'market share'. (Extract A, line 10)"
    },
    {
     "q": 21,
     "biz": "Key term",
     "topic": "Mass markets",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2025",
     "from": 70,
     "to": 73,
     "ex": [
      70,
      70
     ],
     "th": [
      71,
      72
     ],
     "qt": "Define the term 'mass market'. (Extract A, line 4)"
    },
    {
     "q": 22,
     "biz": "Key term",
     "topic": "Niche markets",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2021",
     "from": 74,
     "to": 76,
     "ex": [
      74,
      74
     ],
     "th": [
      75,
      75
     ],
     "qt": "Define the term 'niche market'. (Extract A, line 8)"
    },
    {
     "q": 23,
     "biz": "Key term",
     "topic": "Market research",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2020",
     "from": 77,
     "to": 79,
     "ex": [
      77,
      77
     ],
     "th": [
      78,
      78
     ],
     "qt": "Define the term 'product differentiation'. (Extract B, line 6)"
    },
    {
     "q": 24,
     "biz": "Key term",
     "topic": "Market research",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2021",
     "from": 80,
     "to": 82,
     "ex": [
      80,
      80
     ],
     "th": [
      81,
      81
     ],
     "qt": "Define the term 'product innovation'. (Extract D, line 5)"
    },
    {
     "q": 25,
     "biz": "Key term",
     "topic": "Risk and uncertainty",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2023",
     "from": 83,
     "to": 86,
     "ex": [
      83,
      83
     ],
     "th": [
      84,
      85
     ],
     "qt": "(a) Define the term 'risk'. (Extract A, line 4)"
    },
    {
     "q": 26,
     "biz": "Key term",
     "topic": "Secondary research",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2020",
     "from": 87,
     "to": 89,
     "ex": [
      87,
      87
     ],
     "th": [
      88,
      88
     ],
     "qt": "Define the term 'secondary market research'. (Extract C, line 6)"
    },
    {
     "q": 27,
     "biz": "Key term",
     "topic": "Test marketing",
     "marks": 2,
     "cw": "Define",
     "series": "June 2024",
     "from": 90,
     "to": 92,
     "ex": [
      90,
      90
     ],
     "th": [
      91,
      91
     ],
     "qt": "Define the term 'test marketing'. (Extract C, line 12)"
    },
    {
     "q": 28,
     "biz": "Key term",
     "topic": "Risk and uncertainty",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2020",
     "from": 93,
     "to": 96,
     "ex": [
      93,
      93
     ],
     "th": [
      94,
      95
     ],
     "qt": "Define the term 'uncertainty'. (Extract B, line 8)"
    },
    {
     "q": 29,
     "biz": "Key term",
     "topic": "Market research data",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2022",
     "from": 97,
     "to": 99,
     "ex": [
      97,
      97
     ],
     "th": [
      98,
      98
     ],
     "qt": "Define the term 'quantitative data'. (Extract A, line 12)"
    },
    {
     "q": 30,
     "biz": "Mr Cory's Cookies",
     "topic": "Test marketing",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2023",
     "from": 100,
     "to": 102,
     "ex": [
      100,
      100
     ],
     "th": [
      101,
      101
     ],
     "qt": "Discuss the advantages for Mr Cory's Cookies of using test marketing as a method of market research."
    },
    {
     "q": 31,
     "biz": "Birkenstock",
     "topic": "Focus groups",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2022",
     "from": 103,
     "to": 105,
     "ex": [
      103,
      103
     ],
     "th": [
      104,
      104
     ],
     "qt": "Discuss the advantages for Birkenstock of using focus groups when designing new shoes."
    },
    {
     "q": 32,
     "biz": "Vietjet Air",
     "topic": "Competition",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2022",
     "from": 106,
     "to": 109,
     "ex": [
      106,
      106
     ],
     "th": [
      107,
      108
     ],
     "qt": "Vietjet Air faces increased competition from new airline businesses in Vietnam. Discuss how increased competition may affect airline passengers in Vietnam."
    },
    {
     "q": 33,
     "biz": "",
     "topic": "Online retailing",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2020",
     "from": 110,
     "to": 113,
     "ex": [
      110,
      110
     ],
     "th": [
      111,
      112
     ],
     "qt": "Discuss the advantages for small businesses, such as the farms in Bulgaria, of using an online retailing service to sell their products."
    },
    {
     "q": 34,
     "biz": "Mumzworld",
     "topic": "Online retailing",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2025",
     "from": 114,
     "to": 116,
     "ex": [
      114,
      114
     ],
     "th": [
      115,
      115
     ],
     "qt": "Discuss the advantages to Mumzworld of using online retailing to sell its baby products."
    },
    {
     "q": 35,
     "biz": "Vaibhav Anant",
     "topic": "Secondary research",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2022",
     "from": 117,
     "to": 119,
     "ex": [
      117,
      117
     ],
     "th": [
      118,
      118
     ],
     "qt": "Discuss the benefits for Vaibhav Anant of using secondary market research when starting his business."
    },
    {
     "q": 36,
     "biz": "Samsung",
     "topic": "Secondary research",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2020",
     "from": 120,
     "to": 122,
     "ex": [
      120,
      120
     ],
     "th": [
      121,
      121
     ],
     "qt": "Discuss the benefits, for a business such as Samsung, of using secondary research when developing new products."
    },
    {
     "q": 37,
     "biz": "",
     "topic": "Niche markets",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2023",
     "from": 123,
     "to": 126,
     "ex": [
      123,
      123
     ],
     "th": [
      124,
      125
     ],
     "qt": "The folding smartphone is a niche product. Discuss the likely benefits to a business of selling a niche product, such as the folding smartphone."
    },
    {
     "q": 38,
     "biz": "Oppo",
     "topic": "Market research",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2021",
     "from": 127,
     "to": 129,
     "ex": [
      127,
      127
     ],
     "th": [
      128,
      128
     ],
     "qt": "Discuss the importance of product differentiation to the success of Oppo."
    },
    {
     "q": 39,
     "biz": "",
     "topic": "Market mapping",
     "marks": 4,
     "cw": "Explain",
     "series": "Oct 2023",
     "from": 130,
     "to": 133,
     "ex": [
      130,
      130
     ],
     "th": [
      131,
      132
     ],
     "qt": "Explain one possible benefit to Fernando and Robert of using market mapping when starting their business."
    },
    {
     "q": 40,
     "biz": "Emirates",
     "topic": "Market mapping",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2019",
     "from": 134,
     "to": 136,
     "ex": [
      134,
      134
     ],
     "th": [
      135,
      135
     ],
     "qt": "Assess the extent to which market mapping may have been useful to Emirates in growing its business."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u1mkt",
   "unit": 1,
   "code": "1.3.2",
   "title": "The market",
   "pages": 100,
   "intro": {
    "from": 1,
    "to": 3
   },
   "items": [
    {
     "q": 1,
     "biz": "Alibaba",
     "topic": "Demand",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2021",
     "from": 4,
     "to": 6,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "Analyse two factors that may have increased demand for the Alibaba Group."
    },
    {
     "q": 2,
     "biz": "",
     "topic": "Demand",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2025",
     "from": 7,
     "to": 10,
     "ex": [
      7,
      7
     ],
     "th": [
      8,
      9
     ],
     "qt": "Analyse two factors, other than price, that may lead to a change in demand for chocolate confectionery."
    },
    {
     "q": 3,
     "biz": "Fast-food market",
     "topic": "Supply",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2024",
     "from": 11,
     "to": 14,
     "ex": [
      11,
      11
     ],
     "th": [
      12,
      13
     ],
     "qt": "Analyse two factors that may lead to a change in supply in the fast-food market."
    },
    {
     "q": 4,
     "biz": "Turkey",
     "topic": "Supply",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2021",
     "from": 15,
     "to": 17,
     "ex": [
      15,
      15
     ],
     "th": [
      16,
      16
     ],
     "qt": "Analyse two factors that may lead to a change in the supply of delivery services in Turkey."
    },
    {
     "q": 5,
     "biz": "",
     "topic": "Price elasticity of demand (PED)",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2021",
     "from": 18,
     "to": 20,
     "ex": [
      18,
      18
     ],
     "th": [
      19,
      19
     ],
     "qt": "Analyse two factors that might influence the price elasticity of demand (PED) for ice cream."
    },
    {
     "q": 6,
     "biz": "Turkey",
     "topic": "Consumer income",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2019",
     "from": 21,
     "to": 24,
     "ex": [
      21,
      21
     ],
     "th": [
      22,
      23
     ],
     "qt": "In 2018, incomes in Turkey increased by 6% and BiSU sales increased from 100,000 deliveries to 112,000 deliveries a month."
    },
    {
     "q": 7,
     "biz": "Turkey",
     "topic": "Consumer income",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2021",
     "from": 25,
     "to": 27,
     "ex": [
      25,
      25
     ],
     "th": [
      26,
      26
     ],
     "qt": "In 2018, incomes in Turkey increased by 6% and BiSU sales increased from 100,000 deliveries to 112,000 deliveries a month."
    },
    {
     "q": 8,
     "biz": "Meqnes",
     "topic": "Income elasticity of demand (YED)",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2024",
     "from": 28,
     "to": 30,
     "ex": [
      28,
      28
     ],
     "th": [
      29,
      29
     ],
     "qt": "In 2022, average incomes in Europe increased by 4% and Meqnes' sales in Europe increased from 1,000 travel bags to 1,120 travel bags a week. Using this data, calculate the income elasticity of demand (YED) for Meqnes travel bags."
    },
    {
     "q": 9,
     "biz": "Sony",
     "topic": "Income elasticity of demand (YED)",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2025",
     "from": 31,
     "to": 33,
     "ex": [
      31,
      31
     ],
     "th": [
      32,
      32
     ],
     "qt": "In 2023, average incomes in Japan increased by 3.5%. That year, the number of Sony games consoles sold in Japan increased from 3.0 million to 3.21 million. Using this data, calculate the income elasticity of demand (YED) for Sony's games console."
    },
    {
     "q": 10,
     "biz": "",
     "topic": "Income elasticity of demand (YED)",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2024",
     "from": 34,
     "to": 36,
     "ex": [
      34,
      34
     ],
     "th": [
      35,
      35
     ],
     "qt": "In 2023, in Mumbai, the income elasticity of demand (YED) for parcel delivery was 1.8. The average income had increased by 5%. Using this data calculate the percentage change in demand for parcel delivery in 2023. You are advised to show your working."
    },
    {
     "q": 11,
     "biz": "Coca-Cola",
     "topic": "Income elasticity of demand (YED)",
     "marks": 4,
     "cw": "Calculate",
     "series": "Oct 2019",
     "from": 37,
     "to": 39,
     "ex": [
      37,
      37
     ],
     "th": [
      38,
      38
     ],
     "qt": "The income elasticity of demand (YED) in a country for Coca-Cola is 0.5. The average income in the country increases by 5%. Calculate the percentage change in quantity demanded of Coca-Cola. You are advised to show your working."
    },
    {
     "q": 12,
     "biz": "GoPro",
     "topic": "Income elasticity of demand (YED)",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2022",
     "from": 40,
     "to": 42,
     "ex": [
      40,
      40
     ],
     "th": [
      41,
      41
     ],
     "qt": "In a country where GoPro sells its products the income elasticity of demand for cameras is 0.6. Average incomes increased by 5%. Using this data, calculate the percentage change in sales of GoPro cameras. You are advised to show your working."
    },
    {
     "q": 13,
     "biz": "",
     "topic": "Price elasticity of demand (PED)",
     "marks": 4,
     "cw": "Calculate",
     "series": "Oct 2020",
     "from": 43,
     "to": 45,
     "ex": [
      43,
      43
     ],
     "th": [
      44,
      44
     ],
     "qt": "A retailer decreases the price of a Samsung television from $800 to $780. Sales of that television increase from 9,000 to 9,450. Calculate the price elasticity of demand (PED) for the television. You are advised to show your working."
    },
    {
     "q": 14,
     "biz": "Nurus",
     "topic": "Price elasticity of demand (PED)",
     "marks": 4,
     "cw": "Calculate",
     "series": "Jan 2026",
     "from": 46,
     "to": 48,
     "ex": [
      46,
      46
     ],
     "th": [
      47,
      47
     ],
     "qt": "Nurus increased the price of an office table from $480 to $504. Sales of these office tables decreased by 2%. Calculate the price elasticity of demand (PED) for this office table. You are advised to show your working."
    },
    {
     "q": 15,
     "biz": "",
     "topic": "Price elasticity of demand (PED)",
     "marks": 4,
     "cw": "Calculate",
     "series": "Oct 2023",
     "from": 49,
     "to": 51,
     "ex": [
      49,
      49
     ],
     "th": [
      50,
      50
     ],
     "qt": "A retailer selling Pukka tea decreased the price of a packet of tea from $10 to $8. Sales increased from 2,500 packets to 3,500 packets per week. Calculate the price elasticity of demand (PED) for the packets of tea. You are advised to show your working."
    },
    {
     "q": 16,
     "biz": "",
     "topic": "Supply",
     "marks": 4,
     "cw": "Construct",
     "series": "Oct 2021",
     "from": 52,
     "to": 54,
     "ex": [
      52,
      52
     ],
     "th": [
      53,
      53
     ],
     "qt": "Milk and cream are used to produce ice cream. Construct a supply and demand diagram to show the impact of a decrease in the price of milk and cream on the ice cream market."
    },
    {
     "q": 17,
     "biz": "Market Kurly",
     "topic": "Substitutes and complements",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2024",
     "from": 55,
     "to": 57,
     "ex": [
      55,
      55
     ],
     "th": [
      56,
      56
     ],
     "qt": "Market Kurly sells both pasta and rice, which can be regarded as substitute goods."
    },
    {
     "q": 18,
     "biz": "Oceans of the world",
     "topic": "Supply",
     "marks": 4,
     "cw": "Construct",
     "series": "Jan 2022",
     "from": 58,
     "to": 60,
     "ex": [
      58,
      58
     ],
     "th": [
      59,
      59
     ],
     "qt": "There is increasing publicity about animals suffering from waste plastic and other non-biodegradable waste in the oceans of the world. Construct a supply and demand diagram to show the impact of increasing publicity on the biodegradable packaging market."
    },
    {
     "q": 19,
     "biz": "",
     "topic": "Supply",
     "marks": 4,
     "cw": "Construct",
     "series": "Oct 2022",
     "from": 61,
     "to": 63,
     "ex": [
      61,
      61
     ],
     "th": [
      62,
      62
     ],
     "qt": "Construct a supply and demand diagram to show the impact on the shoe market of a decrease in the cost of materials used in making shoes."
    },
    {
     "q": 20,
     "biz": "",
     "topic": "Supply",
     "marks": 4,
     "cw": "Construct",
     "series": "Jan 2025",
     "from": 64,
     "to": 66,
     "ex": [
      64,
      64
     ],
     "th": [
      65,
      65
     ],
     "qt": "The main material used to manufacture baby toys is plastic. Construct a supply and demand diagram to show the effect on the market for baby toys of an increase in the cost of plastic."
    },
    {
     "q": 21,
     "biz": "Lehman",
     "topic": "Supply",
     "marks": 4,
     "cw": "Construct",
     "series": "Oct 2020",
     "from": 67,
     "to": 69,
     "ex": [
      67,
      67
     ],
     "th": [
      68,
      68
     ],
     "qt": "Construct a supply and demand diagram to show the impact of increased advertising by Lehman's on the handmade tools market."
    },
    {
     "q": 22,
     "biz": "",
     "topic": "Supply",
     "marks": 4,
     "cw": "Construct",
     "series": "Jan 2020",
     "from": 70,
     "to": 73,
     "ex": [
      70,
      70
     ],
     "th": [
      71,
      72
     ],
     "qt": "Construct a supply and demand diagram to show the impact of increasing farming costs on the Bulgarian food market."
    },
    {
     "q": 23,
     "biz": "Key term",
     "topic": "Consumer income",
     "marks": 2,
     "cw": "Define",
     "series": "June 2022",
     "from": 74,
     "to": 77,
     "ex": [
      74,
      74
     ],
     "th": [
      75,
      76
     ],
     "qt": "Define the term 'consumer income'. (Extract A, line 3)"
    },
    {
     "q": 24,
     "biz": "Key term",
     "topic": "Demand",
     "marks": 2,
     "cw": "Define",
     "series": "June 2021",
     "from": 78,
     "to": 81,
     "ex": [
      78,
      78
     ],
     "th": [
      79,
      80
     ],
     "qt": "Define the term 'demand'. (Extract A, line 4)"
    },
    {
     "q": 25,
     "biz": "Key term",
     "topic": "Demand",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2024",
     "from": 82,
     "to": 84,
     "ex": [
      82,
      82
     ],
     "th": [
      83,
      83
     ],
     "qt": "Define the term 'demand'. (Extract A, line 7)"
    },
    {
     "q": 26,
     "biz": "",
     "topic": "Price elasticity of demand (PED)",
     "marks": 4,
     "cw": "Explain",
     "series": "Jan 2023",
     "from": 85,
     "to": 88,
     "ex": [
      85,
      85
     ],
     "th": [
      86,
      87
     ],
     "qt": "A retailer increased the price of the Apple smartphone by 8%. It has a price elasticity of demand (PED) of –0.5. Explain how the data above is likely to affect the revenue of the retailer."
    },
    {
     "q": 27,
     "biz": "",
     "topic": "Demand",
     "marks": 4,
     "cw": "Explain",
     "series": "Oct 2022",
     "from": 89,
     "to": 91,
     "ex": [
      89,
      89
     ],
     "th": [
      90,
      90
     ],
     "qt": "Explain one factor influencing the demand for the rental of electric scooters."
    },
    {
     "q": 28,
     "biz": "",
     "topic": "Price elasticity of demand (PED)",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2021",
     "from": 92,
     "to": 94,
     "ex": [
      92,
      92
     ],
     "th": [
      93,
      93
     ],
     "qt": "The price elasticity of demand (PED) is estimated to be –1.5 for games consoles. If Nintendo reduces its console prices by 8%, calculate the estimated percentage change in demand. You are advised to show your working."
    },
    {
     "q": 29,
     "biz": "Pukka",
     "topic": "Demand",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2019",
     "from": 95,
     "to": 97,
     "ex": [
      95,
      95
     ],
     "th": [
      96,
      96
     ],
     "qt": "Analyse two factors, other than price, that may have caused an increase in the demand for Pukka tea."
    },
    {
     "q": 30,
     "biz": "Pukka",
     "topic": "Demand",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2023",
     "from": 98,
     "to": 100,
     "ex": [
      98,
      98
     ],
     "th": [
      99,
      99
     ],
     "qt": "Analyse two factors, other than price, that may have caused an increase in the demand for Pukka tea."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u1mix",
   "unit": 1,
   "code": "1.3.3",
   "title": "Marketing mix and strategy",
   "pages": 181,
   "intro": {
    "from": 1,
    "to": 3
   },
   "items": [
    {
     "q": 1,
     "biz": "",
     "topic": "Pricing strategies",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2021",
     "from": 4,
     "to": 7,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      6
     ],
     "qt": "Analyse two factors that are likely to determine the pricing strategy used by chocolate manufacturers."
    },
    {
     "q": 2,
     "biz": "Emirates",
     "topic": "Branding",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2019",
     "from": 8,
     "to": 10,
     "ex": [
      8,
      8
     ],
     "th": [
      9,
      9
     ],
     "qt": "Many businesses now recognise the importance of social media as a way of building a brand. Analyse two benefits for a company, such as Emirates, of using social media."
    },
    {
     "q": 3,
     "biz": "Coca-Cola",
     "topic": "Branding",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2019",
     "from": 11,
     "to": 13,
     "ex": [
      11,
      11
     ],
     "th": [
      12,
      12
     ],
     "qt": "Analyse two benefits of strong branding for Coca-Cola."
    },
    {
     "q": 4,
     "biz": "GoPro",
     "topic": "Promotion",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2022",
     "from": 14,
     "to": 16,
     "ex": [
      14,
      14
     ],
     "th": [
      15,
      15
     ],
     "qt": "Analyse two benefits that a business, such as GoPro, may gain from the use of social media."
    },
    {
     "q": 5,
     "biz": "Meqnes",
     "topic": "Branding",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2024",
     "from": 17,
     "to": 19,
     "ex": [
      17,
      17
     ],
     "th": [
      18,
      18
     ],
     "qt": "Analyse two benefits to Meqnes of having strong branding."
    },
    {
     "q": 6,
     "biz": "",
     "topic": "Product and service design",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2022",
     "from": 20,
     "to": 22,
     "ex": [
      20,
      20
     ],
     "th": [
      21,
      21
     ],
     "qt": "Analyse two elements of the design mix, which may be important to the success of electric scooters."
    },
    {
     "q": 7,
     "biz": "",
     "topic": "The marketing mix",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2023",
     "from": 23,
     "to": 26,
     "ex": [
      23,
      23
     ],
     "th": [
      24,
      25
     ],
     "qt": "Analyse two elements of the marketing mix that are important for the sale of smartphones."
    },
    {
     "q": 8,
     "biz": "Samsung",
     "topic": "Branding",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2023",
     "from": 27,
     "to": 29,
     "ex": [
      27,
      27
     ],
     "th": [
      28,
      28
     ],
     "qt": "Analyse two methods that Samsung might have used to build its brand."
    },
    {
     "q": 9,
     "biz": "Samsung",
     "topic": "Branding",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2020",
     "from": 30,
     "to": 32,
     "ex": [
      30,
      30
     ],
     "th": [
      31,
      31
     ],
     "qt": "Analyse two methods that Samsung might have used to build its brand."
    },
    {
     "q": 10,
     "biz": "Nurus",
     "topic": "Marketing mix and strategy",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2026",
     "from": 33,
     "to": 35,
     "ex": [
      33,
      33
     ],
     "th": [
      34,
      34
     ],
     "qt": "Analyse two possible advantages to Nurus of operating in a niche market."
    },
    {
     "q": 11,
     "biz": "Electronics market",
     "topic": "Pricing strategies",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2025",
     "from": 36,
     "to": 38,
     "ex": [
      36,
      36
     ],
     "th": [
      37,
      37
     ],
     "qt": "Analyse two pricing strategies Sony could use to compete in the electronics market."
    },
    {
     "q": 12,
     "biz": "Meqnes",
     "topic": "Boston Matrix",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2024",
     "from": 39,
     "to": 41,
     "ex": [
      39,
      39
     ],
     "th": [
      40,
      40
     ],
     "qt": "Assess the benefits to a business, such as Meqnes, of using the Boston Matrix to make decisions on its product portfolio."
    },
    {
     "q": 13,
     "biz": "Pukka",
     "topic": "Marketing objectives and strategy",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2023",
     "from": 42,
     "to": 44,
     "ex": [
      42,
      42
     ],
     "th": [
      43,
      43
     ],
     "qt": "Assess the challenges that a business, such as Pukka, may have faced when moving from a niche to a mass marketing strategy."
    },
    {
     "q": 14,
     "biz": "Samsung",
     "topic": "Pricing strategies",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2020",
     "from": 45,
     "to": 47,
     "ex": [
      45,
      45
     ],
     "th": [
      46,
      46
     ],
     "qt": "Assess the advantages for a business, such as Samsung, of using a price skimming strategy for its new products."
    },
    {
     "q": 15,
     "biz": "Aldi",
     "topic": "Promotion",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2022",
     "from": 48,
     "to": 51,
     "ex": [
      48,
      48
     ],
     "th": [
      49,
      50
     ],
     "qt": "Assess the benefits for Aldi of sponsoring the UK Olympic team."
    },
    {
     "q": 16,
     "biz": "Tony's Chocolonely",
     "topic": "Marketing and ethics",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2025",
     "from": 52,
     "to": 55,
     "ex": [
      52,
      52
     ],
     "th": [
      53,
      54
     ],
     "qt": "Assess the extent to which Tony's Chocolonely's ethical sourcing may affect the success of its business."
    },
    {
     "q": 17,
     "biz": "Turkey",
     "topic": "The marketing mix",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2021",
     "from": 56,
     "to": 58,
     "ex": [
      56,
      56
     ],
     "th": [
      57,
      57
     ],
     "qt": "Assess the extent to which product is the most important element of the marketing mix for on-demand delivery businesses in Turkey."
    },
    {
     "q": 18,
     "biz": "",
     "topic": "Pricing strategies",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2022",
     "from": 59,
     "to": 62,
     "ex": [
      59,
      59
     ],
     "th": [
      60,
      61
     ],
     "qt": "Assess the likely impact of price comparison websites on supermarkets in the UK."
    },
    {
     "q": 19,
     "biz": "",
     "topic": "Pricing strategies",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2024",
     "from": 63,
     "to": 66,
     "ex": [
      63,
      64
     ],
     "th": [
      65,
      65
     ],
     "qt": "Assess the likely success of using competitive pricing for a new business entering the fast-food market. Assess the likely success of using competitive pricing for a new business entering the fast-food market."
    },
    {
     "q": 20,
     "biz": "Nurus",
     "topic": "Boston Matrix",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2026",
     "from": 67,
     "to": 69,
     "ex": [
      67,
      67
     ],
     "th": [
      68,
      68
     ],
     "qt": "Assess the usefulness of the Boston Matrix to Nurus when making decisions on its product portfolio."
    },
    {
     "q": 21,
     "biz": "Birkenstock",
     "topic": "Product life cycle",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2022",
     "from": 70,
     "to": 72,
     "ex": [
      70,
      70
     ],
     "th": [
      71,
      71
     ],
     "qt": "Assess the usefulness of the product life cycle to Birkenstock when making decisions about its product portfolio."
    },
    {
     "q": 22,
     "biz": "",
     "topic": "Distribution",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2024",
     "from": 73,
     "to": 76,
     "ex": [
      73,
      74
     ],
     "th": [
      75,
      75
     ],
     "qt": "Using the data in Extract C, calculate to 2 decimal places, the average global revenue for the fast-food market between 2019 and 2022. Using the data in Extract C, calculate to 2 decimal places, the average global revenue for the fast-food market between 2019 and 2022."
    },
    {
     "q": 23,
     "biz": "",
     "topic": "Marketing mix and strategy",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2022",
     "from": 77,
     "to": 80,
     "ex": [
      77,
      77
     ],
     "th": [
      78,
      79
     ],
     "qt": "In January 2019 Aldi's monthly revenue was £1.19bn. In January 2020 the total monthly revenue for UK supermarkets was £16bn. In January 2020 Aldi had a 9% market share of the total monthly revenue for UK supermarkets. Using the data, calculate the increase in"
    },
    {
     "q": 24,
     "biz": "Australia",
     "topic": "Distribution",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2026",
     "from": 81,
     "to": 83,
     "ex": [
      81,
      81
     ],
     "th": [
      82,
      82
     ],
     "qt": "Using Extract C, calculate to two decimal places, the percentage change in pizza revenue in Australia between 2020 and 2024."
    },
    {
     "q": 25,
     "biz": "Skechers",
     "topic": "Distribution",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2020",
     "from": 84,
     "to": 86,
     "ex": [
      84,
      84
     ],
     "th": [
      85,
      85
     ],
     "qt": "Using Extract C, calculate to 2 decimal places, the percentage change in sales revenue for Skechers between 2016 and 2017. You are advised to show your working."
    },
    {
     "q": 26,
     "biz": "JLP",
     "topic": "Marketing mix and strategy",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2025",
     "from": 87,
     "to": 89,
     "ex": [
      87,
      87
     ],
     "th": [
      88,
      88
     ],
     "qt": "In 2022 JLP employed 650 delivery drivers. The average salary of a delivery driver was £42 000. Each employee received 3% of their salary as a profit share payment. Using this data, calculate the total amount of profit share JLP paid to all its delivery driver"
    },
    {
     "q": 27,
     "biz": "Vietnam",
     "topic": "Branding",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2024",
     "from": 90,
     "to": 93,
     "ex": [
      90,
      90
     ],
     "th": [
      91,
      92
     ],
     "qt": "In 2022 there were 18,000 coffee shops in Vietnam. Using this data and Extract B, calculate to two decimal places, the total market share held by the leading three coffee shop brands in Vietnam."
    },
    {
     "q": 28,
     "biz": "Key term",
     "topic": "Branding",
     "marks": 2,
     "cw": "Define",
     "series": "June 2025",
     "from": 94,
     "to": 96,
     "ex": [
      94,
      94
     ],
     "th": [
      95,
      95
     ],
     "qt": "Define the term ‘brand’. (Extract A, line 4)"
    },
    {
     "q": 29,
     "biz": "Key term",
     "topic": "Pricing strategies",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2019",
     "from": 97,
     "to": 99,
     "ex": [
      97,
      97
     ],
     "th": [
      98,
      98
     ],
     "qt": "Define the term 'competitive pricing'. (Extract C, line 4)"
    },
    {
     "q": 30,
     "biz": "Key term",
     "topic": "Marketing mix and strategy",
     "marks": 2,
     "cw": "Define",
     "series": "June 2021",
     "from": 100,
     "to": 102,
     "ex": [
      100,
      100
     ],
     "th": [
      101,
      101
     ],
     "qt": "Define the term 'customer loyalty'. (Extract D, line 8)"
    },
    {
     "q": 31,
     "biz": "Key term",
     "topic": "Distribution",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2019",
     "from": 103,
     "to": 105,
     "ex": [
      103,
      103
     ],
     "th": [
      104,
      104
     ],
     "qt": "Define the term 'distribution channels'. (Extract A, line 8)"
    },
    {
     "q": 32,
     "biz": "Key term",
     "topic": "Distribution",
     "marks": 2,
     "cw": "Define",
     "series": "June 2025",
     "from": 106,
     "to": 108,
     "ex": [
      106,
      106
     ],
     "th": [
      107,
      107
     ],
     "qt": "Define the term ‘distribution channels.’ (Extract D, line 6)"
    },
    {
     "q": 33,
     "biz": "Key term",
     "topic": "Marketing mix and strategy",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2020",
     "from": 109,
     "to": 111,
     "ex": [
      109,
      109
     ],
     "th": [
      110,
      110
     ],
     "qt": "Define the term 'market share'. (Extract A, line 5)"
    },
    {
     "q": 34,
     "biz": "Key term",
     "topic": "Marketing objectives and strategy",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2023",
     "from": 112,
     "to": 114,
     "ex": [
      112,
      112
     ],
     "th": [
      113,
      113
     ],
     "qt": "Define the term 'marketing objective'. (Extract F, line 9)"
    },
    {
     "q": 35,
     "biz": "Key term",
     "topic": "Marketing mix and strategy",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2022",
     "from": 115,
     "to": 117,
     "ex": [
      115,
      115
     ],
     "th": [
      116,
      116
     ],
     "qt": "Define the term 'revenue'. (Extract C, line 14)"
    },
    {
     "q": 36,
     "biz": "Key term",
     "topic": "Promotion",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2021",
     "from": 118,
     "to": 121,
     "ex": [
      118,
      118
     ],
     "th": [
      119,
      120
     ],
     "qt": "Define the term 'social media'. (Extract E, line 5)"
    },
    {
     "q": 37,
     "biz": "",
     "topic": "Unique selling point",
     "marks": 2,
     "cw": "Define",
     "series": "June 2022",
     "from": 122,
     "to": 124,
     "ex": [
      122,
      122
     ],
     "th": [
      123,
      123
     ],
     "qt": "Define the term 'unique selling point' (USP). Define the term 'unique selling point' (USP). (Extract E, line 6)"
    },
    {
     "q": 38,
     "biz": "Key term",
     "topic": "Marketing mix and strategy",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2022",
     "from": 125,
     "to": 128,
     "ex": [
      125,
      125
     ],
     "th": [
      126,
      127
     ],
     "qt": "Define the term 'social trends'. (Extract D, line 2)"
    },
    {
     "q": 39,
     "biz": "",
     "topic": "Branding",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2024",
     "from": 129,
     "to": 132,
     "ex": [
      129,
      130
     ],
     "th": [
      131,
      131
     ],
     "qt": "Discuss the benefits for a fast-food business of using emotional branding to promote its products. Discuss the benefits for a fast-food business of using emotional branding to promote its products."
    },
    {
     "q": 40,
     "biz": "Sony",
     "topic": "Product life cycle",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2025",
     "from": 133,
     "to": 135,
     "ex": [
      133,
      133
     ],
     "th": [
      134,
      134
     ],
     "qt": "Discuss the benefits for Sony of using the product life cycle when making decisions on its product portfolio."
    },
    {
     "q": 41,
     "biz": "",
     "topic": "Marketing objectives and strategy",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2022",
     "from": 136,
     "to": 138,
     "ex": [
      136,
      136
     ],
     "th": [
      137,
      137
     ],
     "qt": "Electric scooter manufacturers sell their products directly to businesses (B2B) and directly to consumers (B2C). Discuss the likely differences in the marketing strategy for B2B and B2C sales of electric scooters."
    },
    {
     "q": 42,
     "biz": "Nintendo",
     "topic": "Boston Matrix",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2021",
     "from": 139,
     "to": 141,
     "ex": [
      139,
      139
     ],
     "th": [
      140,
      140
     ],
     "qt": "Discuss how the Boston Matrix may help companies such as Nintendo develop their product portfolio."
    },
    {
     "q": 43,
     "biz": "Skechers",
     "topic": "Product life cycle",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2020",
     "from": 142,
     "to": 144,
     "ex": [
      142,
      142
     ],
     "th": [
      143,
      143
     ],
     "qt": "Discuss how the product life cycle may help Skechers develop its product portfolio."
    },
    {
     "q": 44,
     "biz": "Deutsche Bank",
     "topic": "Promotion",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2021",
     "from": 145,
     "to": 148,
     "ex": [
      145,
      145
     ],
     "th": [
      146,
      147
     ],
     "qt": "Deutsche Bank launched the Positive Impact marketing campaign to promote its business. Discuss the advantages for Deutsche Bank of using television advertising in its marketing campaign."
    },
    {
     "q": 45,
     "biz": "Nando",
     "topic": "Pricing strategies",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2023",
     "from": 149,
     "to": 152,
     "ex": [
      149,
      149
     ],
     "th": [
      150,
      151
     ],
     "qt": "Nando's uses psychological pricing in its Indian restaurants. Discuss the advantages to a business, such as Nando's, of using psychological pricing."
    },
    {
     "q": 46,
     "biz": "Just Naples",
     "topic": "Pricing strategies",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2026",
     "from": 153,
     "to": 155,
     "ex": [
      153,
      153
     ],
     "th": [
      154,
      154
     ],
     "qt": "Just Naples aims to expand its business to other cities in Australia and is considering its pricing strategy. Discuss the benefits to Just Naples of using penetration pricing when expanding to other cities in Australia."
    },
    {
     "q": 47,
     "biz": "Meqnes",
     "topic": "Product and service design",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2024",
     "from": 156,
     "to": 158,
     "ex": [
      156,
      156
     ],
     "th": [
      157,
      157
     ],
     "qt": "Aesthetics is one element of the design mix. Discuss the importance of aesthetics to Meqnes when designing its products."
    },
    {
     "q": 48,
     "biz": "Lehman",
     "topic": "Product and service design",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2020",
     "from": 159,
     "to": 161,
     "ex": [
      159,
      159
     ],
     "th": [
      160,
      160
     ],
     "qt": "Discuss the importance of function to Lehman's when considering the design mix for new"
    },
    {
     "q": 49,
     "biz": "GoPro",
     "topic": "Marketing and ethics",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2022",
     "from": 162,
     "to": 164,
     "ex": [
      162,
      162
     ],
     "th": [
      163,
      163
     ],
     "qt": "Discuss the positive impact of ethical sourcing on a business such as GoPro. Discuss the positive impact of ethical sourcing on a business such as GoPro."
    },
    {
     "q": 50,
     "biz": "Nike",
     "topic": "Distribution",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2022",
     "from": 165,
     "to": 168,
     "ex": [
      165,
      165
     ],
     "th": [
      166,
      166
     ],
     "qt": "Evaluate the extent to which Nike's distribution strategy is likely to contribute to its future success."
    },
    {
     "q": 51,
     "biz": "Dyson",
     "topic": "The marketing mix",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2025",
     "from": 169,
     "to": 172,
     "ex": [
      169,
      169
     ],
     "th": [
      170,
      170
     ],
     "qt": "Evaluate the extent to which 'Product' is the most important element of the marketing mix for Dyson."
    },
    {
     "q": 52,
     "biz": "Mr Cory's Cookies",
     "topic": "Pricing strategies",
     "marks": 4,
     "cw": "Explain",
     "series": "Jan 2023",
     "from": 173,
     "to": 175,
     "ex": [
      173,
      173
     ],
     "th": [
      174,
      174
     ],
     "qt": "Explain one pricing strategy that Mr Cory's Cookies may have used when the business started."
    },
    {
     "q": 53,
     "biz": "Emirates",
     "topic": "The marketing mix",
     "marks": 4,
     "cw": "Explain",
     "series": "Oct 2019",
     "from": 176,
     "to": 178,
     "ex": [
      176,
      176
     ],
     "th": [
      177,
      177
     ],
     "qt": "Explain one reason why product may be considered the most important element of the marketing mix for Emirates."
    },
    {
     "q": 54,
     "biz": "Nintendo",
     "topic": "Pricing strategies",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2021",
     "from": 179,
     "to": 181,
     "ex": [
      179,
      179
     ],
     "th": [
      180,
      180
     ],
     "qt": "Analyse two different pricing strategies that Nintendo might use to compete in the games console industry."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u1ppl",
   "unit": 1,
   "code": "1.3.4",
   "title": "Managing people",
   "pages": 110,
   "intro": {
    "from": 1,
    "to": 2
   },
   "items": [
    {
     "q": 1,
     "biz": "Lehman",
     "topic": "Approaches to staffing",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2020",
     "from": 4,
     "to": 6,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "Analyse two advantages for Lehman's of providing benefits to its employees."
    },
    {
     "q": 2,
     "biz": "Nando",
     "topic": "Approaches to staffing",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2023",
     "from": 7,
     "to": 10,
     "ex": [
      7,
      7
     ],
     "th": [
      8,
      9
     ],
     "qt": "Analyse two advantages to Nando's of treating its employees as an asset rather than a cost."
    },
    {
     "q": 3,
     "biz": "Birkenstock",
     "topic": "Motivation",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2022",
     "from": 11,
     "to": 13,
     "ex": [
      11,
      11
     ],
     "th": [
      12,
      12
     ],
     "qt": "Analyse two benefits that Birkenstock may gain from consultation with employees before making business decisions."
    },
    {
     "q": 4,
     "biz": "Alibaba",
     "topic": "Leadership",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2021",
     "from": 14,
     "to": 16,
     "ex": [
      14,
      14
     ],
     "th": [
      15,
      15
     ],
     "qt": "Assess the advantages of a paternalistic style of leadership for a business such as the Alibaba Group."
    },
    {
     "q": 5,
     "biz": "Nintendo",
     "topic": "Organisational design",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2021",
     "from": 17,
     "to": 19,
     "ex": [
      17,
      17
     ],
     "th": [
      18,
      18
     ],
     "qt": "Assess the benefits of a matrix organisational structure for a business such as Nintendo."
    },
    {
     "q": 6,
     "biz": "Vietjet Air",
     "topic": "Motivation",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2022",
     "from": 20,
     "to": 23,
     "ex": [
      20,
      20
     ],
     "th": [
      21,
      22
     ],
     "qt": "Assess the benefits to a business, such as Vietjet Air, of offering performance-related pay to its employees."
    },
    {
     "q": 7,
     "biz": "Skechers",
     "topic": "Organisational design",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2020",
     "from": 24,
     "to": 26,
     "ex": [
      24,
      24
     ],
     "th": [
      25,
      25
     ],
     "qt": "Assess the extent to which a centralised organisational structure may benefit Skechers."
    },
    {
     "q": 8,
     "biz": "Deutsche Bank",
     "topic": "Organisational design",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2021",
     "from": 27,
     "to": 30,
     "ex": [
      27,
      27
     ],
     "th": [
      28,
      29
     ],
     "qt": "Assess the impact on Deutsche Bank of the changes made to its organisational structure."
    },
    {
     "q": 9,
     "biz": "PNP",
     "topic": "Motivation",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2024",
     "from": 31,
     "to": 33,
     "ex": [
      31,
      31
     ],
     "th": [
      32,
      32
     ],
     "qt": "PNP is considering paying Dabbawallas on a piecework basis. Assess the likely effects on PNP of changing to a piecework payment method."
    },
    {
     "q": 10,
     "biz": "JLP",
     "topic": "Motivation",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2025",
     "from": 34,
     "to": 36,
     "ex": [
      34,
      34
     ],
     "th": [
      35,
      35
     ],
     "qt": "Assess whether profit share payment is likely to improve employee performance at JLP."
    },
    {
     "q": 11,
     "biz": "Mumzworld",
     "topic": "Flexible working",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2025",
     "from": 37,
     "to": 39,
     "ex": [
      37,
      37
     ],
     "th": [
      38,
      38
     ],
     "qt": "Assess whether the use of flexible working by Mumzworld is likely to increase employee performance."
    },
    {
     "q": 12,
     "biz": "Mars Wrigley",
     "topic": "Managing people",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2025",
     "from": 40,
     "to": 43,
     "ex": [
      40,
      40
     ],
     "th": [
      41,
      42
     ],
     "qt": "In 2022 Mars Wrigley made 280 employees redundant. The average yearly salary for each of these employees was $60 000. Using this data, calculate the total cost of all the redundancy payments made by Mars Wrigley to its 280 employees."
    },
    {
     "q": 13,
     "biz": "Key term",
     "topic": "Motivation",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2025",
     "from": 44,
     "to": 46,
     "ex": [
      44,
      44
     ],
     "th": [
      45,
      45
     ],
     "qt": "Define the term 'empowerment'. (Extract E, line 10)"
    },
    {
     "q": 14,
     "biz": "JLP",
     "topic": "Collective bargaining",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2025",
     "from": 47,
     "to": 49,
     "ex": [
      47,
      47
     ],
     "th": [
      48,
      48
     ],
     "qt": "Discuss the advantages for JLP of using collective bargaining when negotiating with its partners (employees)."
    },
    {
     "q": 15,
     "biz": "The Coffee House",
     "topic": "Managing people",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2024",
     "from": 50,
     "to": 53,
     "ex": [
      50,
      50
     ],
     "th": [
      51,
      52
     ],
     "qt": "The Coffee House aims to provide its employees with an enjoyable workplace. Discuss how using job rotation might help The Coffee House to achieve this aim."
    },
    {
     "q": 16,
     "biz": "Coca-Cola",
     "topic": "Motivation",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2019",
     "from": 54,
     "to": 56,
     "ex": [
      54,
      54
     ],
     "th": [
      55,
      55
     ],
     "qt": "Discuss the benefits for Coca-Cola of providing its workers with financial incentives."
    },
    {
     "q": 17,
     "biz": "Kapgel",
     "topic": "Flexible working",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2021",
     "from": 57,
     "to": 59,
     "ex": [
      57,
      57
     ],
     "th": [
      58,
      58
     ],
     "qt": "Discuss the benefits, for a business such as Kapgel, of using part-time and temporary employees."
    },
    {
     "q": 18,
     "biz": "Ferrero",
     "topic": "Motivation",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2021",
     "from": 60,
     "to": 63,
     "ex": [
      60,
      60
     ],
     "th": [
      61,
      62
     ],
     "qt": "Discuss the benefits to a business such as Ferrero of motivating its employees."
    },
    {
     "q": 19,
     "biz": "Nurus",
     "topic": "Leadership",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2026",
     "from": 64,
     "to": 66,
     "ex": [
      64,
      64
     ],
     "th": [
      65,
      65
     ],
     "qt": "The senior managers at Nurus use a laissez-faire style of leadership in its offices and design studios. Discuss the benefits to Nurus of using this style of leadership."
    },
    {
     "q": 20,
     "biz": "Market Kurly",
     "topic": "Flexible working",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2024",
     "from": 67,
     "to": 69,
     "ex": [
      67,
      67
     ],
     "th": [
      68,
      68
     ],
     "qt": "Market Kurly uses many part-time employees in its business. Discuss the likely impact on a business such as Market Kurly of using part-time employees in its business."
    },
    {
     "q": 21,
     "biz": "Walt Disney",
     "topic": "Recruitment, selection and trainin",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2023",
     "from": 70,
     "to": 73,
     "ex": [
      70,
      70
     ],
     "th": [
      71,
      71
     ],
     "qt": "Evaluate whether on-the-job training is likely to be the most effective type of training used by Walt Disney."
    },
    {
     "q": 22,
     "biz": "Hilton Hotels",
     "topic": "Organisational design",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2022",
     "from": 74,
     "to": 77,
     "ex": [
      74,
      74
     ],
     "th": [
      75,
      75
     ],
     "qt": "Evaluate the extent to which a centralised organisational structure may benefit Hilton Hotels when expanding in the Asia Pacific region."
    },
    {
     "q": 23,
     "biz": "Richard Branson",
     "topic": "Leadership",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2022",
     "from": 78,
     "to": 80,
     "ex": [
      78,
      78
     ],
     "th": [
      79,
      79
     ],
     "qt": "3. Richard Branson is well known for his democratic leadership style."
    },
    {
     "q": 24,
     "biz": "Nestlé",
     "topic": "Flexible working",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2020",
     "from": 81,
     "to": 85,
     "ex": [
      81,
      81
     ],
     "th": [
      82,
      83
     ],
     "qt": "Nestlé provides a flexible working environment. Evaluate the extent to which a flexible workforce may benefit Nestlé."
    },
    {
     "q": 25,
     "biz": "Elon Musk",
     "topic": "Leadership",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2024",
     "from": 86,
     "to": 89,
     "ex": [
      86,
      86
     ],
     "th": [
      87,
      87
     ],
     "qt": "Elon Musk has been described as an autocratic leader. Evaluate the extent to which an autocratic leadership style will benefit the businesses owned or managed by Elon Musk."
    },
    {
     "q": 26,
     "biz": "",
     "topic": "Recruitment, selection and trainin",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2021",
     "from": 90,
     "to": 93,
     "ex": [
      90,
      90
     ],
     "th": [
      91,
      91
     ],
     "qt": "Evaluate the extent to which the recruitment and training methods used by Japanese businesses may help them compete in the global artificial intelligence (AI) industry."
    },
    {
     "q": 27,
     "biz": "Shangri-La Hotels",
     "topic": "Recruitment, selection and trainin",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2020",
     "from": 94,
     "to": 98,
     "ex": [
      94,
      94
     ],
     "th": [
      95,
      96
     ],
     "qt": "Shangri-La Hotels provide both on-the-job and off-the-job training for employees. Evaluate which type of training may be the most effective for Shangri-La Hotels."
    },
    {
     "q": 28,
     "biz": "Deutsche Bank",
     "topic": "Motivation",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2021",
     "from": 99,
     "to": 102,
     "ex": [
      99,
      99
     ],
     "th": [
      100,
      101
     ],
     "qt": "The average yearly salary of the 18,000 Deutsche Bank employees who were made redundant was $80 000. Those made redundant were given three months' pay plus a bonus of $8 000 per employee. Using the above data, calculate the total amount of redundancy payments"
    },
    {
     "q": 29,
     "biz": "Tata Motors",
     "topic": "Organisational design",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2019",
     "from": 103,
     "to": 106,
     "ex": [
      103,
      103
     ],
     "th": [
      104,
      104
     ],
     "qt": "Evaluate whether the change in the organisational structure at Tata Motors is likely to lead to an increase in its efficiency."
    },
    {
     "q": 30,
     "biz": "Deutsche Bank",
     "topic": "Collective bargaining",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2021",
     "from": 107,
     "to": 110,
     "ex": [
      107,
      107
     ],
     "th": [
      108,
      109
     ],
     "qt": "Analyse two possible benefits for Deutsche Bank of using collective bargaining to negotiate redundancy payments with its employees."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u1ent",
   "unit": 1,
   "code": "1.3.5",
   "title": "Entrepreneurs and leaders",
   "pages": 78,
   "intro": {
    "from": 1,
    "to": 2
   },
   "items": [
    {
     "q": 1,
     "biz": "Sophie Kim",
     "topic": "Entrepreneurial characteristics",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2024",
     "from": 4,
     "to": 6,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "Analyse two entrepreneurial characteristics shown by Sophie Kim that may have helped her business to succeed."
    },
    {
     "q": 2,
     "biz": "Nguyen Thi Phuong Thao",
     "topic": "Entrepreneurial motives",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2022",
     "from": 7,
     "to": 10,
     "ex": [
      7,
      7
     ],
     "th": [
      8,
      9
     ],
     "qt": "Analyse two entrepreneurial motives Nguyen Thi Phuong Thao may have had when starting Vietjet Air."
    },
    {
     "q": 3,
     "biz": "Mona Ataya",
     "topic": "Entrepreneurial motives",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2025",
     "from": 11,
     "to": 13,
     "ex": [
      11,
      11
     ],
     "th": [
      12,
      12
     ],
     "qt": "Analyse two possible non-financial entrepreneurial motives that may have encouraged Mona Ataya to start her business."
    },
    {
     "q": 4,
     "biz": "Aldi",
     "topic": "Business objectives",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2022",
     "from": 14,
     "to": 17,
     "ex": [
      14,
      14
     ],
     "th": [
      15,
      16
     ],
     "qt": "Analyse twobenefits for Aldi of having employee welfare as one of its main business objectives."
    },
    {
     "q": 5,
     "biz": "Vaibhav Anant",
     "topic": "Entrepreneurial characteristics",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2022",
     "from": 18,
     "to": 20,
     "ex": [
      18,
      18
     ],
     "th": [
      19,
      19
     ],
     "qt": "Analyse two entrepreneurial characteristics shown by Vaibhav Anant that may have helped Bambrew to succeed."
    },
    {
     "q": 6,
     "biz": "Rossi Mitova",
     "topic": "Entrepreneurial characteristics",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2020",
     "from": 21,
     "to": 24,
     "ex": [
      21,
      21
     ],
     "th": [
      22,
      23
     ],
     "qt": "Analyse two entrepreneurial characteristics that Rossi Mitova has that may have contributed to her success."
    },
    {
     "q": 7,
     "biz": "Tilak Mehta",
     "topic": "Opportunity cost",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2024",
     "from": 25,
     "to": 27,
     "ex": [
      25,
      25
     ],
     "th": [
      26,
      26
     ],
     "qt": "Analyse two possible opportunity costs Tilak Mehta may have experienced when starting his business."
    },
    {
     "q": 8,
     "biz": "Farmhopping",
     "topic": "Business objectives",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2020",
     "from": 28,
     "to": 31,
     "ex": [
      28,
      28
     ],
     "th": [
      29,
      30
     ],
     "qt": "The farmers using the Farmhopping online service to sell produce must share the same social objectives as Farmhopping. Assess if there is a trade-off between social objectives and profit for these farmers."
    },
    {
     "q": 9,
     "biz": "Bambrew",
     "topic": "Ethics",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2022",
     "from": 32,
     "to": 34,
     "ex": [
      32,
      32
     ],
     "th": [
      33,
      33
     ],
     "qt": "Assess if there is likely to be a trade-off between an ethical stance and profit for Bambrew."
    },
    {
     "q": 10,
     "biz": "",
     "topic": "Risk and uncertainty",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2022",
     "from": 35,
     "to": 37,
     "ex": [
      35,
      35
     ],
     "th": [
      36,
      36
     ],
     "qt": "Assess the possible risks to an entrepreneur of starting a business to rent out electric scooters in"
    },
    {
     "q": 11,
     "biz": "Smartphone market",
     "topic": "Business objectives",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2023",
     "from": 38,
     "to": 41,
     "ex": [
      38,
      38
     ],
     "th": [
      39,
      40
     ],
     "qt": "Assess the importance for Realme of increasing its market share in the smartphone market."
    },
    {
     "q": 12,
     "biz": "Key term",
     "topic": "Business objectives",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2026",
     "from": 42,
     "to": 44,
     "ex": [
      42,
      42
     ],
     "th": [
      43,
      43
     ],
     "qt": "Define the term ‘business objective’. (Extract D, lines 9-10)"
    },
    {
     "q": 13,
     "biz": "Key term",
     "topic": "Business objectives",
     "marks": 2,
     "cw": "Define",
     "series": "June 2024",
     "from": 45,
     "to": 48,
     "ex": [
      45,
      45
     ],
     "th": [
      46,
      47
     ],
     "qt": "Define the term 'customer satisfaction'. (Extract A, line 9)"
    },
    {
     "q": 14,
     "biz": "Key term",
     "topic": "Role of an entrepreneur",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2023",
     "from": 49,
     "to": 51,
     "ex": [
      49,
      49
     ],
     "th": [
      50,
      50
     ],
     "qt": "Define the term 'entrepreneur'. (Extract E, line 2)"
    },
    {
     "q": 15,
     "biz": "Key term",
     "topic": "Business objectives",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2024",
     "from": 52,
     "to": 55,
     "ex": [
      52,
      52
     ],
     "th": [
      53,
      54
     ],
     "qt": "Define the term 'social objective'. (Extract B, line 5)"
    },
    {
     "q": 16,
     "biz": "Alibaba",
     "topic": "Business objectives",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2019",
     "from": 56,
     "to": 58,
     "ex": [
      56,
      56
     ],
     "th": [
      57,
      57
     ],
     "qt": "Discuss if profit maximisation is the main business objective of the Alibaba Group."
    },
    {
     "q": 17,
     "biz": "Alibaba",
     "topic": "Business objectives",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2021",
     "from": 59,
     "to": 61,
     "ex": [
      59,
      59
     ],
     "th": [
      60,
      60
     ],
     "qt": "Discuss if profit maximisation is the main business objective of the Alibaba Group."
    },
    {
     "q": 18,
     "biz": "Sebastian",
     "topic": "Barriers to entrepreneurship",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2023",
     "from": 62,
     "to": 64,
     "ex": [
      62,
      62
     ],
     "th": [
      63,
      63
     ],
     "qt": "Discuss the barriers to entrepreneurship Sebastian may have faced when thinking of starting a business."
    },
    {
     "q": 19,
     "biz": "Mars Wrigley",
     "topic": "Business objectives",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2025",
     "from": 65,
     "to": 68,
     "ex": [
      65,
      65
     ],
     "th": [
      66,
      67
     ],
     "qt": "Discuss the importance of increasing market share as an objective, to a business such as Mars Wrigley."
    },
    {
     "q": 20,
     "biz": "PNP",
     "topic": "Business objectives",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2024",
     "from": 69,
     "to": 71,
     "ex": [
      69,
      69
     ],
     "th": [
      70,
      70
     ],
     "qt": "PNP aims to achieve 20% market share of small parcel deliveries in the Mumbai area. Discuss the possible difficulties for PNP of expanding its business."
    },
    {
     "q": 21,
     "biz": "TOMS",
     "topic": "Business objectives",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2021",
     "from": 72,
     "to": 75,
     "ex": [
      72,
      72
     ],
     "th": [
      73,
      73
     ],
     "qt": "Evaluate whether TOMS should focus on cost efficiency or social objectives to survive in the markets in which it operates."
    },
    {
     "q": 22,
     "biz": "Jack Ma",
     "topic": "Risk and uncertainty",
     "marks": 4,
     "cw": "Explain",
     "series": "Jan 2021",
     "from": 76,
     "to": 78,
     "ex": [
      76,
      76
     ],
     "th": [
      77,
      77
     ],
     "qt": "Explain one risk Jack Ma may have taken when setting up the Alibaba Group."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u2plan",
   "unit": 2,
   "code": "2.3.1",
   "title": "Planning a business and raising finance",
   "pages": 122,
   "intro": {
    "from": 1,
    "to": 3
   },
   "items": [
    {
     "q": 1,
     "biz": "Green Tortoise",
     "topic": "Liability",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2024",
     "from": 4,
     "to": 6,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "Analyse two possible advantages for Green Tortoise of having limited liability."
    },
    {
     "q": 2,
     "biz": "Kajak Kanu Klub",
     "topic": "Planning and business plans",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2024",
     "from": 7,
     "to": 9,
     "ex": [
      7,
      7
     ],
     "th": [
      8,
      8
     ],
     "qt": "Analyse two possible advantages for Kajak Kanu Klub of producing a business plan."
    },
    {
     "q": 3,
     "biz": "Sew Sew",
     "topic": "Forms of business",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2021",
     "from": 10,
     "to": 12,
     "ex": [
      10,
      10
     ],
     "th": [
      11,
      11
     ],
     "qt": "Analyse two possible advantages of being a sole trader for a business such as Sew Sew."
    },
    {
     "q": 4,
     "biz": "Mundin",
     "topic": "Internal finance",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2024",
     "from": 13,
     "to": 15,
     "ex": [
      13,
      13
     ],
     "th": [
      14,
      14
     ],
     "qt": "Analyse two possible advantages for the Mundin family of using retained profit to open The Rex Cinema."
    },
    {
     "q": 5,
     "biz": "Wilko",
     "topic": "External finance",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2025",
     "from": 16,
     "to": 18,
     "ex": [
      16,
      16
     ],
     "th": [
      17,
      17
     ],
     "qt": "Analyse two possible reasons why Wilko's suppliers offered trade credit to Wilko."
    },
    {
     "q": 6,
     "biz": "Soul Boul",
     "topic": "Planning and raising finance",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2020",
     "from": 19,
     "to": 21,
     "ex": [
      19,
      19
     ],
     "th": [
      20,
      20
     ],
     "qt": "Analyse two reasons why Soul Boul could be described as a lifestyle business."
    },
    {
     "q": 7,
     "biz": "MV Pride",
     "topic": "Planning and raising finance",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2024",
     "from": 22,
     "to": 24,
     "ex": [
      22,
      22
     ],
     "th": [
      23,
      23
     ],
     "qt": "Analyse two reasons why the MV Pride could be described as a lifestyle business."
    },
    {
     "q": 8,
     "biz": "Dapaah Chocolates",
     "topic": "Planning and business plans",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2022",
     "from": 25,
     "to": 27,
     "ex": [
      25,
      25
     ],
     "th": [
      26,
      26
     ],
     "qt": "Analyse two sections that might be included in a business plan prepared by Dapaah Chocolates."
    },
    {
     "q": 9,
     "biz": "Sew Sew",
     "topic": "Planning and business plans",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2021",
     "from": 28,
     "to": 30,
     "ex": [
      28,
      28
     ],
     "th": [
      29,
      29
     ],
     "qt": "Assess whether financial forecasts are the most important part of a business plan for a business such as Sew Sew."
    },
    {
     "q": 10,
     "biz": "",
     "topic": "Planning and raising finance",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2025",
     "from": 31,
     "to": 33,
     "ex": [
      31,
      31
     ],
     "th": [
      32,
      32
     ],
     "qt": "Assess the benefits for The Range of operating an online business."
    },
    {
     "q": 11,
     "biz": "CoLearn",
     "topic": "External finance",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2023",
     "from": 34,
     "to": 36,
     "ex": [
      34,
      34
     ],
     "th": [
      35,
      35
     ],
     "qt": "Assess the benefits to CoLearn of using venture capital as a source of finance."
    },
    {
     "q": 12,
     "biz": "Etsy",
     "topic": "Planning and raising finance",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2022",
     "from": 37,
     "to": 39,
     "ex": [
      37,
      37
     ],
     "th": [
      38,
      38
     ],
     "qt": "Assess the benefits to Etsyof being an online business."
    },
    {
     "q": 13,
     "biz": "Mario",
     "topic": "External finance",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2024",
     "from": 40,
     "to": 42,
     "ex": [
      40,
      40
     ],
     "th": [
      41,
      41
     ],
     "qt": "In August 2022, the MV Pride needed some repairs to ensure it could continue to run trips between the two islands. Assess the benefits to Mario of using an overdraft as a method of finance for the repairs needed on the MV Pride."
    },
    {
     "q": 14,
     "biz": "ASV",
     "topic": "Forms of business",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2022",
     "from": 43,
     "to": 45,
     "ex": [
      43,
      43
     ],
     "th": [
      44,
      44
     ],
     "qt": "Assess the possible benefits to ASV of becoming a private limited company (Ltd)."
    },
    {
     "q": 15,
     "biz": "Jennifer",
     "topic": "Sources of finance",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2025",
     "from": 46,
     "to": 48,
     "ex": [
      46,
      46
     ],
     "th": [
      47,
      47
     ],
     "qt": "Assess whether Jennifer's mother is a suitable source of finance for her business."
    },
    {
     "q": 16,
     "biz": "Symington",
     "topic": "External finance",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2021",
     "from": 49,
     "to": 51,
     "ex": [
      49,
      49
     ],
     "th": [
      50,
      50
     ],
     "qt": "Symington's is a private limited company that cannot sell shares on the stock market. Assess the extent to which share capital is likely to be the most appropriate method of finance for growth of a private limited company, such as Symington's."
    },
    {
     "q": 17,
     "biz": "Tharindu",
     "topic": "External finance",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2020",
     "from": 52,
     "to": 54,
     "ex": [
      52,
      52
     ],
     "th": [
      53,
      53
     ],
     "qt": "Tharindu is considering using a loan to buy a car for his business. Assess whether this method of finance is the most suitable for Tharindu."
    },
    {
     "q": 18,
     "biz": "CoLearn",
     "topic": "Planning and raising finance",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2023",
     "from": 55,
     "to": 57,
     "ex": [
      55,
      55
     ],
     "th": [
      56,
      56
     ],
     "qt": "Using the data in Extract C, calculate the number of students using CoLearn who improved their grades in 2021. You are advised to show your working."
    },
    {
     "q": 19,
     "biz": "Key term",
     "topic": "External finance",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2021",
     "from": 58,
     "to": 60,
     "ex": [
      58,
      58
     ],
     "th": [
      59,
      59
     ],
     "qt": "Define the term 'bank loan'. (Extract C, line 3)"
    },
    {
     "q": 20,
     "biz": "Key term",
     "topic": "Planning and raising finance",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2023",
     "from": 61,
     "to": 63,
     "ex": [
      61,
      61
     ],
     "th": [
      62,
      62
     ],
     "qt": "Define the term 'brand'. (Extract D, line 4)"
    },
    {
     "q": 21,
     "biz": "Key term",
     "topic": "Planning and business plans",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2020",
     "from": 64,
     "to": 67,
     "ex": [
      64,
      64
     ],
     "th": [
      65,
      66
     ],
     "qt": "Define the term 'business plan'. (Extract B, line 19)"
    },
    {
     "q": 22,
     "biz": "Key term",
     "topic": "Forms of business",
     "marks": 2,
     "cw": "Define",
     "series": "June 2021",
     "from": 68,
     "to": 70,
     "ex": [
      68,
      68
     ],
     "th": [
      69,
      69
     ],
     "qt": "Define the term 'partnership'. (Extract A, line 1)"
    },
    {
     "q": 23,
     "biz": "Key term",
     "topic": "Forms of business",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2024",
     "from": 71,
     "to": 73,
     "ex": [
      71,
      71
     ],
     "th": [
      72,
      72
     ],
     "qt": "Define the term 'partnership'. (Extract B, line 4)"
    },
    {
     "q": 24,
     "biz": "Key term",
     "topic": "Internal finance",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2023",
     "from": 74,
     "to": 76,
     "ex": [
      74,
      74
     ],
     "th": [
      75,
      75
     ],
     "qt": "Define the term 'personal savings'. (Extract A, line 4)"
    },
    {
     "q": 25,
     "biz": "",
     "topic": "Forms of business",
     "marks": 2,
     "cw": "Define",
     "series": "June 2025",
     "from": 77,
     "to": 79,
     "ex": [
      77,
      77
     ],
     "th": [
      78,
      78
     ],
     "qt": "Define the term ‘private limited company (Ltd)’. (Extract C, line 5)"
    },
    {
     "q": 26,
     "biz": "Key term",
     "topic": "Planning and raising finance",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2023",
     "from": 80,
     "to": 82,
     "ex": [
      80,
      80
     ],
     "th": [
      81,
      81
     ],
     "qt": "Define the term 'survey'. (Extract C, line 11)"
    },
    {
     "q": 27,
     "biz": "Key term",
     "topic": "Planning and raising finance",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2022",
     "from": 83,
     "to": 86,
     "ex": [
      83,
      83
     ],
     "th": [
      84,
      85
     ],
     "qt": "Define the term 'social enterprise'. (Extract C, line 2)"
    },
    {
     "q": 28,
     "biz": "",
     "topic": "Planning and raising finance",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2024",
     "from": 87,
     "to": 89,
     "ex": [
      87,
      87
     ],
     "th": [
      88,
      88
     ],
     "qt": "Instead of purchasing the building in which The Rex Cinema is located, the Mundin family lease it. Discuss the advantages to the Mundin family of leasing the building."
    },
    {
     "q": 29,
     "biz": "Grupo Tamazula",
     "topic": "Forms of business",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2023",
     "from": 90,
     "to": 92,
     "ex": [
      90,
      90
     ],
     "th": [
      91,
      91
     ],
     "qt": "Discuss the benefits for Grupo Tamazula of being a public limited company (plc)."
    },
    {
     "q": 30,
     "biz": "Jennifer",
     "topic": "Forms of business",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2025",
     "from": 93,
     "to": 95,
     "ex": [
      93,
      93
     ],
     "th": [
      94,
      94
     ],
     "qt": "Discuss the benefits for Jennifer of being an Adventure Babies' franchisee."
    },
    {
     "q": 31,
     "biz": "DFS",
     "topic": "Sources of finance",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2022",
     "from": 96,
     "to": 99,
     "ex": [
      96,
      96
     ],
     "th": [
      97,
      98
     ],
     "qt": "Darwin Film Society (DFS) is considering applying for a grant to further increase its work in supporting charitable organisations. Discuss whether a grant would be a suitable method of finance for DFS."
    },
    {
     "q": 32,
     "biz": "Hostelworld",
     "topic": "External finance",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2021",
     "from": 100,
     "to": 103,
     "ex": [
      100,
      100
     ],
     "th": [
      101,
      102
     ],
     "qt": "Discuss whether share capital is likely to be a suitable method of finance for a business such as Hostelworld when planning its growth strategy."
    },
    {
     "q": 33,
     "biz": "Soul Boul",
     "topic": "Internal finance",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2020",
     "from": 104,
     "to": 106,
     "ex": [
      104,
      104
     ],
     "th": [
      105,
      105
     ],
     "qt": "Stacey and Alexandra used their personal savings to set up Soul Boul. Discuss whether the use of personal savings is a suitable source of finance for a business such as Soul Boul."
    },
    {
     "q": 34,
     "biz": "Royal Oven",
     "topic": "External finance",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2019",
     "from": 107,
     "to": 110,
     "ex": [
      107,
      107
     ],
     "th": [
      108,
      108
     ],
     "qt": "Evaluate whether a bank loan or peer-to-peer funding would be the more suitable source of finance for Royal Oven's expansion plans."
    },
    {
     "q": 35,
     "biz": "Royal Oven",
     "topic": "External finance",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2022",
     "from": 111,
     "to": 114,
     "ex": [
      111,
      111
     ],
     "th": [
      112,
      112
     ],
     "qt": "Evaluate whether a bank loan or peer-to-peer funding would be the more suitable source of finance for Royal Oven's expansion plans."
    },
    {
     "q": 36,
     "biz": "Solutions Accountancy",
     "topic": "Planning and raising finance",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2020",
     "from": 115,
     "to": 118,
     "ex": [
      115,
      115
     ],
     "th": [
      116,
      116
     ],
     "qt": "Evaluate whether Solutions Accountancy should float its business on the stock market."
    },
    {
     "q": 37,
     "biz": "Bulungula Lodge",
     "topic": "Sources of finance",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2026",
     "from": 119,
     "to": 122,
     "ex": [
      119,
      119
     ],
     "th": [
      120,
      120
     ],
     "qt": "Bulungula Lodge is seeking financial assistance to raise $70 000 for the purchase of an electric-powered, allterrain vehicle. Evaluate whether the use of business angels or crowd funding is the more suitable source of finance for Bulungula Lodge."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u2fp",
   "unit": 2,
   "code": "2.3.2",
   "title": "Financial planning",
   "pages": 146,
   "intro": {
    "from": 1,
    "to": 3
   },
   "items": [
    {
     "q": 1,
     "biz": "Jennifer",
     "topic": "Sales forecasting",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2025",
     "from": 4,
     "to": 6,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "Analyse two economic variables that could lead to a reduction in the sales forecasts of an Adventure Babies' franchisee, such as Jennifer."
    },
    {
     "q": 2,
     "biz": "Pancong Maleleh",
     "topic": "Sales forecasting",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2025",
     "from": 7,
     "to": 9,
     "ex": [
      7,
      7
     ],
     "th": [
      8,
      8
     ],
     "qt": "Analyse two limitations of using a cash-flow forecast for a business such as Pancong Maleleh."
    },
    {
     "q": 3,
     "biz": "",
     "topic": "Sales forecasting",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2022",
     "from": 10,
     "to": 12,
     "ex": [
      10,
      10
     ],
     "th": [
      11,
      11
     ],
     "qt": "Anika and Hans prepared a sales forecast for Cruise & Go. Analyse two possible factors that may affect this sales forecast."
    },
    {
     "q": 4,
     "biz": "Darwin Film Society",
     "topic": "Cash flow forecasts",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2022",
     "from": 13,
     "to": 16,
     "ex": [
      13,
      13
     ],
     "th": [
      14,
      15
     ],
     "qt": "Using the data in Extract D, analyse two possible problems for Darwin Film Society (DFS) from its cash flow forecast from April–July 2021."
    },
    {
     "q": 5,
     "biz": "BHC",
     "topic": "Sales forecasting",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2023",
     "from": 17,
     "to": 19,
     "ex": [
      17,
      17
     ],
     "th": [
      18,
      18
     ],
     "qt": "Analyse two reasons why BHC's actual sales may be higher than the sales forecasts."
    },
    {
     "q": 6,
     "biz": "Kwik Fit",
     "topic": "Sales forecasting",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2026",
     "from": 20,
     "to": 22,
     "ex": [
      20,
      20
     ],
     "th": [
      21,
      21
     ],
     "qt": "Analyse two reasons why sales forecasting may be difficult for Kwik Fit."
    },
    {
     "q": 7,
     "biz": "Zamtel",
     "topic": "Sales forecasting",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2019",
     "from": 23,
     "to": 25,
     "ex": [
      23,
      23
     ],
     "th": [
      24,
      24
     ],
     "qt": "Zamtel conducted sales forecasts before making the decision to invest in its mobile phone network. Analyse two reasons why Zamtel conducted sales forecasts."
    },
    {
     "q": 8,
     "biz": "",
     "topic": "Financial planning",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2024",
     "from": 26,
     "to": 28,
     "ex": [
      26,
      26
     ],
     "th": [
      27,
      27
     ],
     "qt": "Assess Green Tortoise's decision not to increase the price charged for tours following the decrease in capacity."
    },
    {
     "q": 9,
     "biz": "Jetty Service Centre",
     "topic": "Sales forecasting",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2021",
     "from": 29,
     "to": 31,
     "ex": [
      29,
      29
     ],
     "th": [
      30,
      30
     ],
     "qt": "Assess the extent to which a cash-flow forecast will ensure the success of Jetty Service Centre."
    },
    {
     "q": 10,
     "biz": "Arditi Tours",
     "topic": "Sales, revenue and costs",
     "marks": 10,
     "cw": "Analyse",
     "series": "Oct 2023",
     "from": 32,
     "to": 35,
     "ex": [
      32,
      32
     ],
     "th": [
      33,
      34
     ],
     "qt": "Using the data in Extracts A and B, assess whether raising the price of a bus ticket by €1 is likely to be the best way for Arditi Tours to increase sales revenue."
    },
    {
     "q": 11,
     "biz": "",
     "topic": "Financial planning",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2022",
     "from": 36,
     "to": 38,
     "ex": [
      36,
      36
     ],
     "th": [
      37,
      37
     ],
     "qt": "The estimated price elasticity of demand (PED) for the cheapest CCTV system that ASV installs is –0.38. Using the data in Extract A, calculate to two decimal places, the estimated percentage change in demand for this CCTV system if there is an increase in pric"
    },
    {
     "q": 12,
     "biz": "Darwin Film Society",
     "topic": "Sales, revenue and costs",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2022",
     "from": 39,
     "to": 42,
     "ex": [
      39,
      39
     ],
     "th": [
      40,
      41
     ],
     "qt": "Using the data in Extract D, calculate, to two decimal places, fixed costs for Darwin Film Society (DFS) as a percentage of total cash outflow for May 2021. You are advised to show your working."
    },
    {
     "q": 13,
     "biz": "Lava Z91",
     "topic": "Sales, revenue and costs",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2019",
     "from": 43,
     "to": 45,
     "ex": [
      43,
      43
     ],
     "th": [
      44,
      44
     ],
     "qt": "Using the data in Extract C, calculate the monthly sales revenue of the Lava Z91 smartphone. You are advised to show your working."
    },
    {
     "q": 14,
     "biz": "",
     "topic": "Sales, revenue and costs",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2024",
     "from": 46,
     "to": 48,
     "ex": [
      46,
      46
     ],
     "th": [
      47,
      47
     ],
     "qt": "In 2021 the average capacity utilisation for each film shown at The Rex Cinema was 39%. Using the data in Extract A, calculate the average sales revenue per film shown at The Rex Cinema in 2021. You are advised to show your working."
    },
    {
     "q": 15,
     "biz": "Lotus Garments Co",
     "topic": "Sales, revenue and costs",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2020",
     "from": 49,
     "to": 52,
     "ex": [
      49,
      49
     ],
     "th": [
      50,
      51
     ],
     "qt": "Using the data in Extract A, calculate the average total cost of an item of clothing made by Lotus Garments Co. You are advised to show your working."
    },
    {
     "q": 16,
     "biz": "Green Tortoise",
     "topic": "Sales, revenue and costs",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2024",
     "from": 53,
     "to": 55,
     "ex": [
      53,
      53
     ],
     "th": [
      54,
      54
     ],
     "qt": "One of the most popular tours offered by Green Tortoise is the 'Pacific Trek', priced at $999 per passenger. Using the data above, calculate the decrease in revenue earned from a Pacific Trek tour, following Green Tortoise's decision to reduce the maximum numb"
    },
    {
     "q": 17,
     "biz": "Jennifer",
     "topic": "Break-even",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2025",
     "from": 56,
     "to": 58,
     "ex": [
      56,
      56
     ],
     "th": [
      57,
      57
     ],
     "qt": "In September 2023, Adventure Babies' franchisee, Jennifer, had a total of 198 children in her classes. Using the data in Extract B, calculate the margin of safety for Jennifer in September 2023. You are advised to show your working."
    },
    {
     "q": 18,
     "biz": "Sew Sew",
     "topic": "Financial planning",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2021",
     "from": 59,
     "to": 61,
     "ex": [
      59,
      59
     ],
     "th": [
      60,
      60
     ],
     "qt": "Using the data in Extract C, calculate the monthly sales volume for Sew Sew. You are advised to show your working."
    },
    {
     "q": 19,
     "biz": "Mario",
     "topic": "Sales, revenue and costs",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2024",
     "from": 62,
     "to": 64,
     "ex": [
      62,
      62
     ],
     "th": [
      63,
      63
     ],
     "qt": "Using the data in Extract A, calculate the percentage change in revenue per trip, following Mario's decision to use social media to promote the scheduled services of the MV Pride. You are advised to show your working."
    },
    {
     "q": 20,
     "biz": "",
     "topic": "Financial planning",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2021",
     "from": 65,
     "to": 67,
     "ex": [
      65,
      65
     ],
     "th": [
      66,
      66
     ],
     "qt": "Using the data in Extract B, calculate, to two decimal places, the percentage change in the rate of UK unemployment from January 2015 to January 2020. You are advised to show your working."
    },
    {
     "q": 21,
     "biz": "Viatour",
     "topic": "Financial planning",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2025",
     "from": 68,
     "to": 70,
     "ex": [
      68,
      68
     ],
     "th": [
      69,
      69
     ],
     "qt": "In March 2023, Viatour sold 175 bookings for the Belmont Estate tour."
    },
    {
     "q": 22,
     "biz": "Dapaah Chocolates",
     "topic": "Break-even",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2022",
     "from": 71,
     "to": 73,
     "ex": [
      71,
      71
     ],
     "th": [
      72,
      72
     ],
     "qt": "Dapaah Chocolates needs to sell 160 bars of chocolate a month in the UK to break even. The total fixed costs are £680 a month. Using the data in Extract B, calculate the total variable costs per month. You are advised to show your working."
    },
    {
     "q": 23,
     "biz": "",
     "topic": "Sales forecasting",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2025",
     "from": 74,
     "to": 76,
     "ex": [
      74,
      74
     ],
     "th": [
      75,
      75
     ],
     "qt": "Ovan used a simple monthly cash-flow forecast when he opened Pancong Maleleh. In December 2023, total cash inflows were predicted to be exactly half that of November 2023. Using the data above and the table below, construct a simple cash-flow forecast for Panc"
    },
    {
     "q": 24,
     "biz": "Key term",
     "topic": "Break-even",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2020",
     "from": 77,
     "to": 79,
     "ex": [
      77,
      77
     ],
     "th": [
      78,
      78
     ],
     "qt": "Define the term 'break-even'. (Extract C, line 16)"
    },
    {
     "q": 25,
     "biz": "Key term",
     "topic": "Budgets",
     "marks": 2,
     "cw": "Define",
     "series": "June 2022",
     "from": 80,
     "to": 82,
     "ex": [
      80,
      80
     ],
     "th": [
      81,
      81
     ],
     "qt": "Define the term 'budget'. (Extract C, line 5)"
    },
    {
     "q": 26,
     "biz": "Key term",
     "topic": "Financial planning",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2024",
     "from": 83,
     "to": 85,
     "ex": [
      83,
      83
     ],
     "th": [
      84,
      84
     ],
     "qt": "Define the term 'complementary goods'. (Extract C, line 8)"
    },
    {
     "q": 27,
     "biz": "Key term",
     "topic": "Financial planning",
     "marks": 2,
     "cw": "Define",
     "series": "June 2024",
     "from": 86,
     "to": 89,
     "ex": [
      86,
      86
     ],
     "th": [
      87,
      88
     ],
     "qt": "Define the term 'economic variables'. (Extract B, line 11)"
    },
    {
     "q": 28,
     "biz": "Key term",
     "topic": "Sales, revenue and costs",
     "marks": 2,
     "cw": "Define",
     "series": "June 2022",
     "from": 90,
     "to": 92,
     "ex": [
      90,
      90
     ],
     "th": [
      91,
      91
     ],
     "qt": "Define the term 'revenue'. (Extract B)"
    },
    {
     "q": 29,
     "biz": "Key term",
     "topic": "Financial planning",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2022",
     "from": 93,
     "to": 95,
     "ex": [
      93,
      93
     ],
     "th": [
      94,
      94
     ],
     "qt": "Define the term 'supply'. (Extract B, line 8)"
    },
    {
     "q": 30,
     "biz": "Key term",
     "topic": "Sales, revenue and costs",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2025",
     "from": 96,
     "to": 98,
     "ex": [
      96,
      96
     ],
     "th": [
      97,
      97
     ],
     "qt": "Define the term 'total costs'. (Extract B, line 8)"
    },
    {
     "q": 31,
     "biz": "",
     "topic": "Financial planning",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2024",
     "from": 99,
     "to": 101,
     "ex": [
      99,
      99
     ],
     "th": [
      100,
      100
     ],
     "qt": "Define the term 'unique selling point (USP)'. (Extract A, line 3)"
    },
    {
     "q": 32,
     "biz": "Key term",
     "topic": "Financial planning",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2022",
     "from": 102,
     "to": 104,
     "ex": [
      102,
      102
     ],
     "th": [
      103,
      103
     ],
     "qt": "Define the term 'demand'. (Extract A, line 17)"
    },
    {
     "q": 33,
     "biz": "Lava",
     "topic": "Financial planning",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2019",
     "from": 105,
     "to": 107,
     "ex": [
      105,
      105
     ],
     "th": [
      106,
      106
     ],
     "qt": "Discuss how Lava could increase the sales volume of its Z91 smartphone in Zambia."
    },
    {
     "q": 34,
     "biz": "Greggs",
     "topic": "Budgets",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2021",
     "from": 108,
     "to": 110,
     "ex": [
      108,
      108
     ],
     "th": [
      109,
      109
     ],
     "qt": "Discuss how variance analysis could be helpful to Greggs when making future decisions."
    },
    {
     "q": 35,
     "biz": "Symington",
     "topic": "Sales forecasting",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2021",
     "from": 111,
     "to": 113,
     "ex": [
      111,
      111
     ],
     "th": [
      112,
      112
     ],
     "qt": "Discuss the possible effects that a change in the rate of unemployment may have on Symington's sales forecasts."
    },
    {
     "q": 36,
     "biz": "Tharindu",
     "topic": "Sales forecasting",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2020",
     "from": 114,
     "to": 116,
     "ex": [
      114,
      114
     ],
     "th": [
      115,
      115
     ],
     "qt": "Tharindu wants to use sales forecasting before making any decisions about his business. Discuss the extent to which the actions of competitors may affect Tharindu's sales forecasts."
    },
    {
     "q": 37,
     "biz": "Arditi Tours",
     "topic": "Break-even",
     "marks": 8,
     "cw": "Analyse",
     "series": "Oct 2023",
     "from": 117,
     "to": 119,
     "ex": [
      117,
      117
     ],
     "th": [
      118,
      118
     ],
     "qt": "Using the data in Extracts A and B, discuss whether Arditi Tours should have been concerned about its margin of safety in April 2022."
    },
    {
     "q": 38,
     "biz": "Mario",
     "topic": "Budgets",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2024",
     "from": 120,
     "to": 122,
     "ex": [
      120,
      120
     ],
     "th": [
      121,
      121
     ],
     "qt": "The cost of fuel needed to run the MV Pride can vary. A friend of Mario's suggested he uses budgeting. Discuss whether budgeting could be beneficial to Mario when running the MV Pride."
    },
    {
     "q": 39,
     "biz": "Kajak Kanu Klub",
     "topic": "Sales forecasting",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2024",
     "from": 123,
     "to": 125,
     "ex": [
      123,
      123
     ],
     "th": [
      124,
      124
     ],
     "qt": "Discuss whether consumer trends make it difficult to accurately forecast kayak rentals for Kajak Kanu Klub."
    },
    {
     "q": 40,
     "biz": "Dapaah Chocolates",
     "topic": "Sales forecasting",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2022",
     "from": 126,
     "to": 128,
     "ex": [
      126,
      126
     ],
     "th": [
      127,
      127
     ],
     "qt": "Discuss whether Dapaah Chocolates is likely to find it difficult to accurately forecast sales."
    },
    {
     "q": 41,
     "biz": "Kenya Airways",
     "topic": "Budgets",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2020",
     "from": 129,
     "to": 133,
     "ex": [
      129,
      129
     ],
     "th": [
      130,
      131
     ],
     "qt": "Evaluate whether a historical or zero based budget is more likely to help Kenya Airways return to being a profitable company."
    },
    {
     "q": 42,
     "biz": "Kajak Kanu Klub",
     "topic": "Break-even",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2024",
     "from": 134,
     "to": 136,
     "ex": [
      134,
      134
     ],
     "th": [
      135,
      135
     ],
     "qt": "Using the data in Extract C, explain one way the change in the contribution of kayak rentals per hour will affect Kajak Kanu Klub's break-even point."
    },
    {
     "q": 43,
     "biz": "Greggs",
     "topic": "Break-even",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2021",
     "from": 137,
     "to": 139,
     "ex": [
      137,
      137
     ],
     "th": [
      138,
      138
     ],
     "qt": "Using the data in Extract A, explain one way the change in the contribution of a vegan roll may affect Greggs' break-even point."
    },
    {
     "q": 44,
     "biz": "Bee Hive Candles",
     "topic": "Break-even",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2023",
     "from": 140,
     "to": 142,
     "ex": [
      140,
      140
     ],
     "th": [
      141,
      141
     ],
     "qt": "The variable cost of the pillar candle for Bee Hive Candles (BHC) has increased from $4.70 to $5.50. Using the data in Extract A, explain one way the change in the contribution of the pillar candle may affect BHC's break-even point."
    },
    {
     "q": 45,
     "biz": "George's Tavern",
     "topic": "Sales forecasting",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2020",
     "from": 143,
     "to": 146,
     "ex": [
      143,
      143
     ],
     "th": [
      144,
      145
     ],
     "qt": "Damien and Benedict use cash-flow forecasts to help run George's Tavern. Analyse two benefits for a business, such as George's Tavern, of using cash-flow forecasts."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u2mf",
   "unit": 2,
   "code": "2.3.3",
   "title": "Managing finance",
   "pages": 101,
   "intro": {
    "from": 1,
    "to": 2
   },
   "items": [
    {
     "q": 1,
     "biz": "Golcar Fisheries",
     "topic": "Managing finance",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2024",
     "from": 4,
     "to": 6,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "The UK Government required many businesses to close their shops during the global health crisis. Some competitors of Golcar Fisheries did not survive this temporary closure. Analyse two possible reasons why this government legislation resulted in business fail"
    },
    {
     "q": 2,
     "biz": "Damien",
     "topic": "Managing finance",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2020",
     "from": 7,
     "to": 10,
     "ex": [
      7,
      7
     ],
     "th": [
      8,
      9
     ],
     "qt": "Damien and Benedict want to make sure George's Tavern continues to be profitable. Assess how Damien and Benedict might improve profitability."
    },
    {
     "q": 3,
     "biz": "Dapaah Chocolates",
     "topic": "Managing finance",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2022",
     "from": 11,
     "to": 13,
     "ex": [
      11,
      11
     ],
     "th": [
      12,
      12
     ],
     "qt": "Assess how Dapaah Chocolates could increase its profits."
    },
    {
     "q": 4,
     "biz": "R B Rustico",
     "topic": "Profit",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2022",
     "from": 14,
     "to": 16,
     "ex": [
      14,
      14
     ],
     "th": [
      15,
      15
     ],
     "qt": "Assess how raising prices may affect the statement of comprehensive income for R B Rustico."
    },
    {
     "q": 5,
     "biz": "Kwik Fit",
     "topic": "Profit",
     "marks": 10,
     "cw": "Analyse",
     "series": "Jan 2026",
     "from": 17,
     "to": 19,
     "ex": [
      17,
      17
     ],
     "th": [
      18,
      18
     ],
     "qt": "Kwik Fit is considering increasing the price it charges for servicing cars. Using the data in Extract B, assess the extent to which gross profit might be affected if Kwik Fit increases its prices."
    },
    {
     "q": 6,
     "biz": "",
     "topic": "Managing finance",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2024",
     "from": 20,
     "to": 22,
     "ex": [
      20,
      20
     ],
     "th": [
      21,
      21
     ],
     "qt": "Using the data in Extracts A and B, assess whether the causes of the previous cinema closure in"
    },
    {
     "q": 7,
     "biz": "Soul Boul",
     "topic": "Managing finance",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2020",
     "from": 23,
     "to": 25,
     "ex": [
      23,
      23
     ],
     "th": [
      24,
      24
     ],
     "qt": "Before setting up Soul Boul with her co-founder, Stacey considered her experience of working at a hotel that failed. Assess whether the causes of the hotel failing as a business are likely to be avoided by Soul Boul."
    },
    {
     "q": 8,
     "biz": "Gem Spinners India Ltd",
     "topic": "Liquidity",
     "marks": 10,
     "cw": "Analyse",
     "series": "Oct 2019",
     "from": 26,
     "to": 28,
     "ex": [
      26,
      26
     ],
     "th": [
      27,
      27
     ],
     "qt": "Following a review of the 2017 accounts, the financial manager of the jewellery business Gem Spinners India Ltd was worried about liquidity. Using the data in Extract B, assess whether the finance manager of Gem Spinners India Ltd was right to be worried."
    },
    {
     "q": 9,
     "biz": "",
     "topic": "Managing finance",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2022",
     "from": 29,
     "to": 31,
     "ex": [
      29,
      29
     ],
     "th": [
      30,
      30
     ],
     "qt": "Anika and Hans intend to advertise their app on the internet. Assess whether the internet is likely to be the most effective advertising media to use for Cruise & Go to increase sales."
    },
    {
     "q": 10,
     "biz": "KAL",
     "topic": "Profit",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2024",
     "from": 32,
     "to": 35,
     "ex": [
      32,
      32
     ],
     "th": [
      33,
      34
     ],
     "qt": "Using the data in Extract C, calculate to two decimal places, the gross profit margin for KAL in the year ended 31 March 2022. You are advised to show your working."
    },
    {
     "q": 11,
     "biz": "Etsy",
     "topic": "Profit",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2022",
     "from": 36,
     "to": 38,
     "ex": [
      36,
      36
     ],
     "th": [
      37,
      37
     ],
     "qt": "Using the data in Extract B, calculate the operating profit for Etsy in the third quarter of 2020. You are advised to show your working."
    },
    {
     "q": 12,
     "biz": "Soul Boul",
     "topic": "Profit",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2020",
     "from": 39,
     "to": 41,
     "ex": [
      39,
      39
     ],
     "th": [
      40,
      40
     ],
     "qt": "Using the data in Extract C, calculate to two decimal places, the operating profit margin for Soul Boul in 2018. You are advised to show your working."
    },
    {
     "q": 13,
     "biz": "Kwik Fit",
     "topic": "Profit",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2026",
     "from": 42,
     "to": 44,
     "ex": [
      42,
      42
     ],
     "th": [
      43,
      43
     ],
     "qt": "Using the data in Extract B, calculate to two decimal places, the operating profit margin for Kwik Fit in 2024."
    },
    {
     "q": 14,
     "biz": "Hostelworld",
     "topic": "Profit",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2021",
     "from": 45,
     "to": 48,
     "ex": [
      45,
      45
     ],
     "th": [
      46,
      47
     ],
     "qt": "Using the data in Extract C, calculate the profit for the year (net profit) for Hostelworld in 2018. You are advised to show your working."
    },
    {
     "q": 15,
     "biz": "R B Rustico",
     "topic": "Profit",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2022",
     "from": 49,
     "to": 51,
     "ex": [
      49,
      49
     ],
     "th": [
      50,
      50
     ],
     "qt": "Using the data in Extract B, calculate to two decimal places, the profit for the year (net profit) margin for R B Rustico in 2019. You are advised to show your working."
    },
    {
     "q": 16,
     "biz": "Wilko",
     "topic": "Profit",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2025",
     "from": 52,
     "to": 54,
     "ex": [
      52,
      52
     ],
     "th": [
      53,
      53
     ],
     "qt": "Using the data in Extract C, calculate to 1 decimal place, Wilko's percentage decrease in gross profit from 2021 to 2022."
    },
    {
     "q": 17,
     "biz": "Key term",
     "topic": "Managing finance",
     "marks": 2,
     "cw": "Define",
     "series": "June 2021",
     "from": 55,
     "to": 58,
     "ex": [
      55,
      55
     ],
     "th": [
      56,
      57
     ],
     "qt": "Define the term 'market conditions'. (Extract C, line 6)"
    },
    {
     "q": 18,
     "biz": "Key term",
     "topic": "Profit",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2020",
     "from": 59,
     "to": 61,
     "ex": [
      59,
      59
     ],
     "th": [
      60,
      60
     ],
     "qt": "Define the term 'profit'. (Extract A, line 12)"
    },
    {
     "q": 19,
     "biz": "Key term",
     "topic": "Profit",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2021",
     "from": 62,
     "to": 64,
     "ex": [
      62,
      62
     ],
     "th": [
      63,
      63
     ],
     "qt": "Define the term 'statement of comprehensive income'. (Extract A, line 17)"
    },
    {
     "q": 20,
     "biz": "Belmont Estate",
     "topic": "Profit",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2025",
     "from": 65,
     "to": 67,
     "ex": [
      65,
      65
     ],
     "th": [
      66,
      66
     ],
     "qt": "The owners of Belmont Estate are thinking of increasing the price of its chocolate bars. Discuss how increasing the price of Belmont Estate's products may increase its profit."
    },
    {
     "q": 21,
     "biz": "ASV",
     "topic": "Managing finance",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2022",
     "from": 68,
     "to": 70,
     "ex": [
      68,
      68
     ],
     "th": [
      69,
      69
     ],
     "qt": "Discuss the extent to which problems with suppliers may affect ASV."
    },
    {
     "q": 22,
     "biz": "BDVP",
     "topic": "Liquidity",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2021",
     "from": 71,
     "to": 73,
     "ex": [
      71,
      71
     ],
     "th": [
      72,
      72
     ],
     "qt": "BDVP is considering the use of factoring. Discuss whether this is a suitable way to improve liquidity for BDVP."
    },
    {
     "q": 23,
     "biz": "Wilko",
     "topic": "Business failure",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2025",
     "from": 74,
     "to": 76,
     "ex": [
      74,
      74
     ],
     "th": [
      75,
      75
     ],
     "qt": "Discuss whether the causes of Wilko's business failure were likely to have only been external."
    },
    {
     "q": 24,
     "biz": "Anzüge",
     "topic": "Liquidity",
     "marks": 20,
     "cw": "Analyse",
     "series": "Jan 2023",
     "from": 77,
     "to": 80,
     "ex": [
      77,
      77
     ],
     "th": [
      78,
      78
     ],
     "qt": "Using the data in Extract D, evaluate whether Anzüge von Nicolaus (AvN) should be concerned about its liquidity and working capital position in 2021."
    },
    {
     "q": 25,
     "biz": "Amazon",
     "topic": "Business failure",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2023",
     "from": 81,
     "to": 84,
     "ex": [
      81,
      81
     ],
     "th": [
      82,
      82
     ],
     "qt": "Evaluate whether Amazon's decision to stop selling its Kindle in China was due to internal or external causes of business failure."
    },
    {
     "q": 26,
     "biz": "EIZO",
     "topic": "Liquidity",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2024",
     "from": 85,
     "to": 87,
     "ex": [
      85,
      85
     ],
     "th": [
      86,
      86
     ],
     "qt": "EIZO wants to improve its liquidity."
    },
    {
     "q": 27,
     "biz": "GameStop",
     "topic": "Managing finance",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2021",
     "from": 88,
     "to": 91,
     "ex": [
      88,
      88
     ],
     "th": [
      89,
      89
     ],
     "qt": "Evaluate whether market conditions were likely to have been the main cause of the problems for GameStop in 2019."
    },
    {
     "q": 28,
     "biz": "GourmIstra",
     "topic": "Managing finance",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2024",
     "from": 92,
     "to": 95,
     "ex": [
      92,
      92
     ],
     "th": [
      93,
      93
     ],
     "qt": "Evaluate whether spending on advertising or selling to new markets would be more suitable for GourmIstra when trying to increase its profits."
    },
    {
     "q": 29,
     "biz": "Etsy",
     "topic": "Business failure",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2022",
     "from": 96,
     "to": 98,
     "ex": [
      96,
      96
     ],
     "th": [
      97,
      97
     ],
     "qt": "Discuss whether Etsy is likely to be affected by internal causes of business failure."
    },
    {
     "q": 30,
     "biz": "Jetty Service Centre",
     "topic": "Liquidity",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2021",
     "from": 99,
     "to": 101,
     "ex": [
      99,
      99
     ],
     "th": [
      100,
      100
     ],
     "qt": "Using the data in Extract D, calculate, to two decimal places, the acid test ratio for Jetty Service Centre in 2019. You are advised to show your working."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u2res",
   "unit": 2,
   "code": "2.3.4",
   "title": "Resource management",
   "pages": 113,
   "intro": {
    "from": 1,
    "to": 3
   },
   "items": [
    {
     "q": 1,
     "biz": "R B Rustico",
     "topic": "Production, productivity and effic",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2022",
     "from": 4,
     "to": 6,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "Analyse two possible advantages of using cell production for a business such as R B Rustico."
    },
    {
     "q": 2,
     "biz": "Symington",
     "topic": "Resource management",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2021",
     "from": 7,
     "to": 9,
     "ex": [
      7,
      7
     ],
     "th": [
      8,
      8
     ],
     "qt": "Analyse two possible disadvantages for Symington's if there is over-utilisation of capacity."
    },
    {
     "q": 3,
     "biz": "Valdigrano",
     "topic": "Production, productivity and effic",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2026",
     "from": 10,
     "to": 12,
     "ex": [
      10,
      10
     ],
     "th": [
      11,
      11
     ],
     "qt": "Analyse two possible disadvantages of capital-intensive production methods for employees of Valdigrano."
    },
    {
     "q": 4,
     "biz": "ASV",
     "topic": "Production, productivity and effic",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2022",
     "from": 13,
     "to": 15,
     "ex": [
      13,
      13
     ],
     "th": [
      14,
      14
     ],
     "qt": "Analyse two possible disadvantages to ASV of using job production."
    },
    {
     "q": 5,
     "biz": "Lotus Garments Co",
     "topic": "Inventory control",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2020",
     "from": 16,
     "to": 19,
     "ex": [
      16,
      16
     ],
     "th": [
      17,
      18
     ],
     "qt": "Analyse two possible problems for Lotus Garments Co. of using just in time (JIT)."
    },
    {
     "q": 6,
     "biz": "",
     "topic": "Resource management",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2023",
     "from": 20,
     "to": 22,
     "ex": [
      20,
      20
     ],
     "th": [
      21,
      21
     ],
     "qt": "Capacity on bus services from Pristina to Tirana is frequently under-utilised. Analyse two possible reasons why Arditi Tours continues to offer four bus journeys a day in each direction."
    },
    {
     "q": 7,
     "biz": "Belmont Estate",
     "topic": "Production, productivity and effic",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2025",
     "from": 23,
     "to": 25,
     "ex": [
      23,
      23
     ],
     "th": [
      24,
      24
     ],
     "qt": "Analyse two reasons why productivity may have improved at the Belmont Estate."
    },
    {
     "q": 8,
     "biz": "Hostelworld",
     "topic": "Production, productivity and effic",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2021",
     "from": 26,
     "to": 29,
     "ex": [
      26,
      26
     ],
     "th": [
      27,
      28
     ],
     "qt": "Analyse two ways Hostelworld's efficiency might be affected by having an option of how to make a booking."
    },
    {
     "q": 9,
     "biz": "KAL",
     "topic": "Capacity utilisation",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2024",
     "from": 30,
     "to": 33,
     "ex": [
      30,
      30
     ],
     "th": [
      31,
      32
     ],
     "qt": "Some of the peak time fitness classes operated by KAL are often at full capacity, leading to customer complaints. Analyse two ways that KAL could reduce capacity utilisation at these classes."
    },
    {
     "q": 10,
     "biz": "Greggs",
     "topic": "Inventory control",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2021",
     "from": 34,
     "to": 36,
     "ex": [
      34,
      34
     ],
     "th": [
      35,
      35
     ],
     "qt": "Using the data in Extract B, analyse two possible ways the manager of this Greggs' shop could use the inventory control diagram."
    },
    {
     "q": 11,
     "biz": "Belmont Estate",
     "topic": "Production, productivity and effic",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2025",
     "from": 37,
     "to": 39,
     "ex": [
      37,
      37
     ],
     "th": [
      38,
      38
     ],
     "qt": "Assess the likely advantages of using labour-intensive production methods, rather than capital-intensive methods, for a business such as Belmont Estate."
    },
    {
     "q": 12,
     "biz": "BHC",
     "topic": "Production, productivity and effic",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2023",
     "from": 40,
     "to": 42,
     "ex": [
      40,
      40
     ],
     "th": [
      41,
      41
     ],
     "qt": "Assess the possible benefits for BHC of using labour-intensive production methods."
    },
    {
     "q": 13,
     "biz": "Valdigrano",
     "topic": "Production, productivity and effic",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2026",
     "from": 43,
     "to": 45,
     "ex": [
      43,
      43
     ],
     "th": [
      44,
      44
     ],
     "qt": "Assess whether flow production is a suitable method of production for Valdigrano."
    },
    {
     "q": 14,
     "biz": "Grupo Tamazula",
     "topic": "Resource management",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2023",
     "from": 46,
     "to": 48,
     "ex": [
      46,
      46
     ],
     "th": [
      47,
      47
     ],
     "qt": "Assess whether Grupo Tamazula will find it difficult to keep waste to a minimum."
    },
    {
     "q": 15,
     "biz": "BDVP",
     "topic": "Production, productivity and effic",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2021",
     "from": 49,
     "to": 51,
     "ex": [
      49,
      49
     ],
     "th": [
      50,
      50
     ],
     "qt": "Assess whether improving employee motivation is likely to be the most effective way to increase productivity for a business such as BDVP."
    },
    {
     "q": 16,
     "biz": "",
     "topic": "Resource management",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2019",
     "from": 52,
     "to": 54,
     "ex": [
      52,
      52
     ],
     "th": [
      53,
      53
     ],
     "qt": "Assess whether the use of Kaizen is likely to increase the success of Zamtel."
    },
    {
     "q": 17,
     "biz": "Golcar Fisheries",
     "topic": "Resource management",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2024",
     "from": 55,
     "to": 57,
     "ex": [
      55,
      55
     ],
     "th": [
      56,
      56
     ],
     "qt": "Using the data in Extract C, calculate how many 25 kg sacks of potatoes will be ordered each week by Golcar Fisheries."
    },
    {
     "q": 18,
     "biz": "George's Tavern",
     "topic": "Capacity utilisation",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2020",
     "from": 58,
     "to": 61,
     "ex": [
      58,
      58
     ],
     "th": [
      59,
      60
     ],
     "qt": "Using the data in Extract B, calculate the capacity utilisation for George's Tavern at lunchtime in September. You are advised to show your working."
    },
    {
     "q": 19,
     "biz": "Valdigrano",
     "topic": "Capacity utilisation",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2026",
     "from": 62,
     "to": 64,
     "ex": [
      62,
      62
     ],
     "th": [
      63,
      63
     ],
     "qt": "Using the data in Extract C, calculate to two decimal places, the capacity utilisation of Valdigrano's production facilities."
    },
    {
     "q": 20,
     "biz": "",
     "topic": "Capacity utilisation",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2023",
     "from": 65,
     "to": 67,
     "ex": [
      65,
      65
     ],
     "th": [
      66,
      66
     ],
     "qt": "Using the data in Extract B, calculate to two decimal places the average daily capacity utilisation of services from Pristina to Tirana for Arditi Tours in April 2022. You are advised to show your working."
    },
    {
     "q": 21,
     "biz": "Key term",
     "topic": "Production, productivity and effic",
     "marks": 2,
     "cw": "Define",
     "series": "Jan 2025",
     "from": 68,
     "to": 70,
     "ex": [
      68,
      68
     ],
     "th": [
      69,
      69
     ],
     "qt": "Define the term 'batch production'. (Extract C, line 8)"
    },
    {
     "q": 22,
     "biz": "Key term",
     "topic": "Capacity utilisation",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2024",
     "from": 71,
     "to": 73,
     "ex": [
      71,
      71
     ],
     "th": [
      72,
      72
     ],
     "qt": "Define the term 'capacity utilisation'. (Extract A, line 18)"
    },
    {
     "q": 23,
     "biz": "Key term",
     "topic": "Inventory control",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2022",
     "from": 74,
     "to": 76,
     "ex": [
      74,
      74
     ],
     "th": [
      75,
      75
     ],
     "qt": "Define the term 'inventory'. (Extract A, line 15)"
    },
    {
     "q": 24,
     "biz": "Key term",
     "topic": "Production, productivity and effic",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2019",
     "from": 77,
     "to": 79,
     "ex": [
      77,
      77
     ],
     "th": [
      78,
      78
     ],
     "qt": "Define the term 'productivity'. (Extract D, line 9)"
    },
    {
     "q": 25,
     "biz": "Key term",
     "topic": "Quality management",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2023",
     "from": 80,
     "to": 82,
     "ex": [
      80,
      80
     ],
     "th": [
      81,
      81
     ],
     "qt": "Define the term 'quality'. (Extract A, line 10)"
    },
    {
     "q": 26,
     "biz": "Golcar Fisheries",
     "topic": "Resource management",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2024",
     "from": 83,
     "to": 85,
     "ex": [
      83,
      83
     ],
     "th": [
      84,
      84
     ],
     "qt": "Discuss the drawbacks to Golcar Fisheries of holding buffer inventories."
    },
    {
     "q": 27,
     "biz": "Pancong Maleleh",
     "topic": "Production, productivity and effic",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2025",
     "from": 86,
     "to": 88,
     "ex": [
      86,
      86
     ],
     "th": [
      87,
      87
     ],
     "qt": "Discuss the factors that could affect efficiency at Pancong Maleleh."
    },
    {
     "q": 28,
     "biz": "Lotus Garments Co",
     "topic": "Quality management",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2020",
     "from": 89,
     "to": 92,
     "ex": [
      89,
      89
     ],
     "th": [
      90,
      91
     ],
     "qt": "Discuss the importance to Lotus Garments Co. of using total quality management (TQM) to remain competitive."
    },
    {
     "q": 29,
     "biz": "Jetty Service Centre",
     "topic": "Production, productivity and effic",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2021",
     "from": 93,
     "to": 95,
     "ex": [
      93,
      93
     ],
     "th": [
      94,
      94
     ],
     "qt": "Discuss whether an increase in labour productivity will always increase competitiveness for a business such as Jetty Service Centre."
    },
    {
     "q": 30,
     "biz": "R B Rustico",
     "topic": "Quality management",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2022",
     "from": 96,
     "to": 98,
     "ex": [
      96,
      96
     ],
     "th": [
      97,
      97
     ],
     "qt": "Discuss whether quality circles are likely to be beneficial for R B Rustico."
    },
    {
     "q": 31,
     "biz": "Freewing Model Technology",
     "topic": "Quality management",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2024",
     "from": 99,
     "to": 102,
     "ex": [
      99,
      99
     ],
     "th": [
      100,
      100
     ],
     "qt": "Evaluate whether short product lead-in times or quality management is more likely to give Freewing Model Technology Co Ltd a competitive advantage."
    },
    {
     "q": 32,
     "biz": "",
     "topic": "Production, productivity and effic",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2022",
     "from": 103,
     "to": 106,
     "ex": [
      103,
      103
     ],
     "th": [
      104,
      104
     ],
     "qt": "The Royal Bank of Scotland (RBS) is relocating 2,000 employees from Drummond House to its headquarters just outside Edinburgh. Evaluate the extent to which this is likely to increase the efficiency of RBS."
    },
    {
     "q": 33,
     "biz": "",
     "topic": "Quality management",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2021",
     "from": 107,
     "to": 110,
     "ex": [
      107,
      107
     ],
     "th": [
      108,
      108
     ],
     "qt": "Evaluate whether it is always better for a business to use quality assurance rather than quality control."
    },
    {
     "q": 34,
     "biz": "",
     "topic": "Production, productivity and effic",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2019",
     "from": 111,
     "to": 113,
     "ex": [
      111,
      111
     ],
     "th": [
      112,
      112
     ],
     "qt": "Discuss the advantages of using labour-intensive production methods in an industry such as textiles."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u2ext",
   "unit": 2,
   "code": "2.3.5",
   "title": "External influences",
   "pages": 92,
   "intro": {
    "from": 1,
    "to": 2
   },
   "items": [
    {
     "q": 1,
     "biz": "Etsy",
     "topic": "The competitive environment",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2022",
     "from": 4,
     "to": 6,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "Analyse two ways Etsy has reduced the threat of competition in the market."
    },
    {
     "q": 2,
     "biz": "",
     "topic": "The competitive environment",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2023",
     "from": 7,
     "to": 9,
     "ex": [
      7,
      7
     ],
     "th": [
      8,
      8
     ],
     "qt": "A large number of businesses manufacture hot sauce in Mexico. Analyse two ways Grupo Tamazula may remain competitive."
    },
    {
     "q": 3,
     "biz": "BDVP",
     "topic": "Legislation",
     "marks": 6,
     "cw": "Analyse",
     "series": "June 2021",
     "from": 10,
     "to": 12,
     "ex": [
      10,
      10
     ],
     "th": [
      11,
      11
     ],
     "qt": "Analyse two ways that employee protection legislation may affect a business such as BDVP."
    },
    {
     "q": 4,
     "biz": "",
     "topic": "External influences",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2021",
     "from": 13,
     "to": 15,
     "ex": [
      13,
      13
     ],
     "th": [
      14,
      14
     ],
     "qt": "Analyse two ways, other than reducing costs, a motorcycle repair shop on the island of Malé may try to compete with other businesses."
    },
    {
     "q": 5,
     "biz": "",
     "topic": "The competitive environment",
     "marks": 6,
     "cw": "Analyse",
     "series": "Oct 2019",
     "from": 16,
     "to": 18,
     "ex": [
      16,
      16
     ],
     "th": [
      17,
      17
     ],
     "qt": "Analyse two possible ways a small business in India could compete in a competitive export market."
    },
    {
     "q": 6,
     "biz": "Golcar Fisheries",
     "topic": "External influences",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2024",
     "from": 19,
     "to": 21,
     "ex": [
      19,
      19
     ],
     "th": [
      20,
      20
     ],
     "qt": "Assess the likely effectiveness of the ways Golcar Fisheries competes in the market for hot takeaway food."
    },
    {
     "q": 7,
     "biz": "Darwin Film Society",
     "topic": "Legislation",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2022",
     "from": 22,
     "to": 25,
     "ex": [
      22,
      22
     ],
     "th": [
      23,
      24
     ],
     "qt": "Assess the effect of environmental protection legislation on Darwin Film Society (DFS)."
    },
    {
     "q": 8,
     "biz": "Hostelworld",
     "topic": "External influences",
     "marks": 10,
     "cw": "Assess",
     "series": "June 2021",
     "from": 26,
     "to": 29,
     "ex": [
      26,
      26
     ],
     "th": [
      27,
      28
     ],
     "qt": "The Chief Executive of Hostelworld used forecasts about the increase in international tourism when planning the future of the business. Assess the extent to which the business cycle should also be considered by Hostelworld when making decisions."
    },
    {
     "q": 9,
     "biz": "Lotus Garments Co",
     "topic": "Economic influences: interest rate",
     "marks": 10,
     "cw": "Assess",
     "series": "Oct 2020",
     "from": 30,
     "to": 33,
     "ex": [
      30,
      30
     ],
     "th": [
      31,
      32
     ],
     "qt": "Assess the likely impact on Lotus Garments Co. of the recent changes in Egyptian interest rates."
    },
    {
     "q": 10,
     "biz": "Kajak Kanu Klub",
     "topic": "Economic influences: interest rate",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2024",
     "from": 34,
     "to": 36,
     "ex": [
      34,
      34
     ],
     "th": [
      35,
      35
     ],
     "qt": "Assess the likely impact on Kajak Kanu Klub of the changes in the Slovenian interest rate in 2022."
    },
    {
     "q": 11,
     "biz": "",
     "topic": "External influences",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2022",
     "from": 37,
     "to": 39,
     "ex": [
      37,
      37
     ],
     "th": [
      38,
      38
     ],
     "qt": "Using the data in Extract D, calculate the average price in GBP (£) between 2018– 2020 of an activity that costs €79.50. You are advised to show your working."
    },
    {
     "q": 12,
     "biz": "Key term",
     "topic": "The competitive environment",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2021",
     "from": 40,
     "to": 42,
     "ex": [
      40,
      40
     ],
     "th": [
      41,
      41
     ],
     "qt": "Define the term 'competitive market'. (Extract A, line 7)"
    },
    {
     "q": 13,
     "biz": "Key term",
     "topic": "External influences",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2020",
     "from": 43,
     "to": 46,
     "ex": [
      43,
      43
     ],
     "th": [
      44,
      45
     ],
     "qt": "Define the term 'health and safety'. (Extract A, line 11)"
    },
    {
     "q": 14,
     "biz": "Key term",
     "topic": "Economic influences: inflation",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2021",
     "from": 47,
     "to": 49,
     "ex": [
      47,
      47
     ],
     "th": [
      48,
      48
     ],
     "qt": "Define the term 'inflation'. (Extract C, line 7)"
    },
    {
     "q": 15,
     "biz": "Key term",
     "topic": "External influences",
     "marks": 2,
     "cw": "Define",
     "series": "Oct 2019",
     "from": 50,
     "to": 52,
     "ex": [
      50,
      50
     ],
     "th": [
      51,
      51
     ],
     "qt": "Define the term 'taxation'. (Extract A, line 4)"
    },
    {
     "q": 16,
     "biz": "Sew Sew",
     "topic": "Legislation",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2021",
     "from": 53,
     "to": 55,
     "ex": [
      53,
      53
     ],
     "th": [
      54,
      54
     ],
     "qt": "Discuss the extent to which health and safety and consumer protection legislation may affect a business such as Sew Sew."
    },
    {
     "q": 17,
     "biz": "",
     "topic": "Economic influences: inflation",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2020",
     "from": 56,
     "to": 59,
     "ex": [
      56,
      56
     ],
     "th": [
      57,
      58
     ],
     "qt": "The recent rate of inflation in Cyprus began to increase after April 2018. Discuss the extent to which this increase might have an impact on George's Tavern."
    },
    {
     "q": 18,
     "biz": "",
     "topic": "External influences",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2023",
     "from": 60,
     "to": 62,
     "ex": [
      60,
      60
     ],
     "th": [
      61,
      61
     ],
     "qt": "At the end of 2021, the monthly minimum wage in Jakarta, Indonesia was increased by 5.1% to the equivalent of $325. Discuss the likely impact of this increase in the monthly minimum wage on CoLearn."
    },
    {
     "q": 19,
     "biz": "BHC",
     "topic": "External influences",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2023",
     "from": 63,
     "to": 66,
     "ex": [
      63,
      63
     ],
     "th": [
      64,
      65
     ],
     "qt": "Discuss whether BHC can successfully compete with larger candle making businesses."
    },
    {
     "q": 20,
     "biz": "",
     "topic": "External influences",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2022",
     "from": 67,
     "to": 70,
     "ex": [
      67,
      67
     ],
     "th": [
      68,
      69
     ],
     "qt": "Discuss whether copyright is likely to benefit Cruise & Go."
    },
    {
     "q": 21,
     "biz": "KAL",
     "topic": "Legislation",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2024",
     "from": 71,
     "to": 74,
     "ex": [
      71,
      71
     ],
     "th": [
      72,
      73
     ],
     "qt": "UK health and safety legislation affects the running of leisure services, such as public swimming pools, which must be under the constant supervision of trained lifeguards. Discuss whether health and safety legislation is likely to cause difficulties for KAL w"
    },
    {
     "q": 22,
     "biz": "Valdigrano",
     "topic": "External influences",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2026",
     "from": 75,
     "to": 77,
     "ex": [
      75,
      75
     ],
     "th": [
      76,
      76
     ],
     "qt": "Valdigrano uses a registered trademark on its branded pasta. Discuss whether the use of a trademark is likely to benefit Valdigrano."
    },
    {
     "q": 23,
     "biz": "",
     "topic": "Economic influences",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2022",
     "from": 78,
     "to": 82,
     "ex": [
      78,
      78
     ],
     "th": [
      79,
      80
     ],
     "qt": "Evaluate how economic influences in the Philippines may affect Gustavo's decision of which business he chooses to start."
    },
    {
     "q": 24,
     "biz": "Coles",
     "topic": "External influences",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2025",
     "from": 83,
     "to": 86,
     "ex": [
      83,
      83
     ],
     "th": [
      84,
      84
     ],
     "qt": "Evaluate the extent to which the business cycle is likely to affect Coles."
    },
    {
     "q": 25,
     "biz": "Salsa Valentina",
     "topic": "External influences",
     "marks": 4,
     "cw": "Explain",
     "series": "Oct 2023",
     "from": 87,
     "to": 89,
     "ex": [
      87,
      87
     ],
     "th": [
      88,
      88
     ],
     "qt": "The brand name of Salsa Valentina is a registered trademark in every country where it is sold. Explain one reason why Grupo Tamazula has registered a trademark for its brand, Salsa Valentina."
    },
    {
     "q": 26,
     "biz": "CoLearn",
     "topic": "External influences",
     "marks": 6,
     "cw": "Analyse",
     "series": "Jan 2023",
     "from": 90,
     "to": 92,
     "ex": [
      90,
      90
     ],
     "th": [
      91,
      91
     ],
     "qt": "Analyse two reasons why a boom or a peak in the business cycle may be beneficial to CoLearn."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u3obj",
   "code": "3.3.1",
   "title": "Business objectives and strategy",
   "pages": 141,
   "intro": {
    "from": 1,
    "to": 3
   },
   "answers": {
    "from": 141,
    "to": 141
   },
   "items": [
    {
     "q": 1,
     "biz": "Bosch",
     "topic": "SWOT analysis",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2024",
     "from": 4,
     "to": 7,
     "ex": [
      4,
      5
     ],
     "th": [
      6,
      6
     ],
     "qt": "Assess the likely benefits for Bosch of using a SWOT analysis when developing its business strategy."
    },
    {
     "q": 2,
     "biz": "Burberry",
     "topic": "Technological environment",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2020",
     "from": 8,
     "to": 14,
     "ex": [
      8,
      12
     ],
     "th": [
      13,
      13
     ],
     "qt": "Assess the extent to which the external technological environment will help with Burberry's growth in China. (Extract D)"
    },
    {
     "q": 3,
     "biz": "Kellogg's",
     "topic": "Government policy and corporate strategy",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2020",
     "from": 15,
     "to": 21,
     "ex": [
      15,
      19
     ],
     "th": [
      20,
      20
     ],
     "qt": "Assess the likely implications of this policy for Kellogg's corporate strategy."
    },
    {
     "q": 4,
     "biz": "British Airways",
     "topic": "Environmental strategy",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2021",
     "from": 22,
     "to": 26,
     "ex": [
      22,
      24
     ],
     "th": [
      25,
      25
     ],
     "qt": "Assess the likely strategic benefits for BA of reducing its environmental impact."
    },
    {
     "q": 5,
     "biz": "Five Guys",
     "topic": "Ansoff's Matrix: product development",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2023",
     "from": 27,
     "to": 31,
     "ex": [
      27,
      29
     ],
     "th": [
      30,
      30
     ],
     "qt": "Using Ansoff's Matrix, assess the possible benefits to Five Guys from launching its new clothing merchandise."
    },
    {
     "q": 6,
     "biz": "Tesla",
     "topic": "Strategic decisions: workforce reduction",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2025",
     "from": 32,
     "to": 35,
     "ex": [
      32,
      33
     ],
     "th": [
      34,
      34
     ],
     "qt": "Assess the possible strengths and weaknesses for Tesla of its strategic decision to reduce the size of its workforce."
    },
    {
     "q": 7,
     "biz": "Bramwell Brown",
     "topic": "Porter's five forces",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2022",
     "from": 36,
     "to": 40,
     "ex": [
      36,
      38
     ],
     "th": [
      39,
      39
     ],
     "qt": "Assess the usefulness to Bramwell Brown of Porter's five forces model when analysing the market for weather clocks."
    },
    {
     "q": 8,
     "biz": "Mars",
     "topic": "PESTLE: economic factors",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2026",
     "from": 41,
     "to": 44,
     "ex": [
      41,
      42
     ],
     "th": [
      43,
      43
     ],
     "qt": "Using PESTLE analysis, assess whether economic factors are the main influence on Mars' sales revenue."
    },
    {
     "q": 9,
     "biz": "Samsung",
     "topic": "Mission statements and stakeholders",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2024",
     "from": 45,
     "to": 48,
     "ex": [
      45,
      46
     ],
     "th": [
      47,
      47
     ],
     "qt": "Assess whether Samsung's mission statement is likely to affect its stakeholders."
    },
    {
     "q": 10,
     "biz": "Spotify",
     "topic": "Competitive environment",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2025",
     "from": 49,
     "to": 52,
     "ex": [
      49,
      50
     ],
     "th": [
      51,
      51
     ],
     "qt": "Assess whether Spotify will be able to successfully compete against Amazon's Audible in the audiobook market."
    },
    {
     "q": 11,
     "biz": "Gyms (Peloton case)",
     "topic": "Supply and demand diagram",
     "marks": 4,
     "cw": "Construct",
     "series": "June 2022",
     "from": 53,
     "to": 57,
     "ex": [
      53,
      55
     ],
     "th": [
      56,
      56
     ],
     "qt": "Construct a supply and demand diagram for traditional gyms to show the impact of an increase in online fitness workouts."
    },
    {
     "q": 12,
     "biz": "E-bikes (Brompton case)",
     "topic": "Supply and demand diagram",
     "marks": 4,
     "cw": "Construct",
     "series": "Jan 2023",
     "from": 58,
     "to": 61,
     "ex": [
      58,
      59
     ],
     "th": [
      60,
      60
     ],
     "qt": "Construct a supply and demand diagram to show the impact on the market for e-bikes if the UK Government gave a subsidy for ebikes."
    },
    {
     "q": 13,
     "biz": "Lush",
     "topic": "Financial resources and strategy",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2023",
     "from": 62,
     "to": 63,
     "ex": [
      62,
      61
     ],
     "th": [
      62,
      62
     ],
     "qt": "Using Extract C, discuss the effects on Lush's financial resources of its strategic decision not to use social media."
    },
    {
     "q": 14,
     "biz": "McDonald's",
     "topic": "Physical resources",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2021",
     "from": 64,
     "to": 69,
     "ex": [
      64,
      67
     ],
     "th": [
      68,
      68
     ],
     "qt": "Discuss how the physical resources in McDonald's restaurants might be affected by the introduction of plant-based products."
    },
    {
     "q": 15,
     "biz": "Five Guys",
     "topic": "Human resources",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2023",
     "from": 70,
     "to": 74,
     "ex": [
      70,
      72
     ],
     "th": [
      73,
      73
     ],
     "qt": "Discuss the impact of this on its human resources."
    },
    {
     "q": 16,
     "biz": "Peloton",
     "topic": "Mission statements",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2022",
     "from": 75,
     "to": 79,
     "ex": [
      75,
      77
     ],
     "th": [
      78,
      78
     ],
     "qt": "Using Extract C, discuss the possible benefits for Peloton of having a mission statement."
    },
    {
     "q": 17,
     "biz": "Patagonia",
     "topic": "Porter's five forces: new entrants",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2024",
     "from": 80,
     "to": 84,
     "ex": [
      80,
      82
     ],
     "th": [
      83,
      83
     ],
     "qt": "Using Extract C, discuss the threat to Patagonia from new entrants into the outdoor clothing market."
    },
    {
     "q": 18,
     "biz": "Pandora",
     "topic": "Assessing performance and strategy",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2021",
     "from": 85,
     "to": 89,
     "ex": [
      85,
      86
     ],
     "th": [
      87,
      87
     ],
     "qt": "Using the data in Extracts G and H, evaluate Pandora's strategic decision to focus its core business on selling bracelets and charms."
    },
    {
     "q": 19,
     "biz": "Jamie's Italian",
     "topic": "Cash-flow forecasting",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2021",
     "from": 90,
     "to": 92,
     "ex": [
      90,
      90
     ],
     "th": [
      91,
      91
     ],
     "qt": "Evaluate how cash-flow forecasting could have improved the financial position of a business such as Jamie's Italian."
    },
    {
     "q": 20,
     "biz": "Emirates",
     "topic": "Competitive environment",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2024",
     "from": 93,
     "to": 95,
     "ex": [
      93,
      93
     ],
     "th": [
      94,
      94
     ],
     "qt": "Evaluate the extent to which changes in the competitive environment of the Middle Eastern airline market may affect Emirates."
    },
    {
     "q": 21,
     "biz": "Dr Martens",
     "topic": "External economic influences",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2023",
     "from": 96,
     "to": 98,
     "ex": [
      96,
      96
     ],
     "th": [
      97,
      97
     ],
     "qt": "Evaluate the extent to which changes in external economic influences will impact on the growth of Dr Martens in the UK."
    },
    {
     "q": 22,
     "biz": "Coca-Cola",
     "topic": "Strategic decisions: new product",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2025",
     "from": 99,
     "to": 101,
     "ex": [
      99,
      99
     ],
     "th": [
      100,
      100
     ],
     "qt": "Evaluate the possible impact on Coca-Cola from its strategic decision to launch Coca-Cola Spiced."
    },
    {
     "q": 23,
     "biz": "Under Armour",
     "topic": "Porter's Strategic Matrix",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2020",
     "from": 102,
     "to": 105,
     "ex": [
      102,
      103
     ],
     "th": [
      104,
      104
     ],
     "qt": "Using Porter's Strategic Matrix, evaluate the best way Under Armour can compete with other sportswear businesses."
    },
    {
     "q": 24,
     "biz": "Dyson",
     "topic": "PESTLE: legal factors",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2025",
     "from": 106,
     "to": 108,
     "ex": [
      106,
      106
     ],
     "th": [
      107,
      107
     ],
     "qt": "Using PESTLE analysis, evaluate the extent to which legal factors are the most important influence on the success of Dyson."
    },
    {
     "q": 25,
     "biz": "Superdry",
     "topic": "Porter's Strategic Matrix",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2025",
     "from": 109,
     "to": 112,
     "ex": [
      109,
      109
     ],
     "th": [
      110,
      110
     ],
     "qt": "Using Porter's Strategic Matrix, evaluate whether differentiation or cost leadership is the best way for Superdry to gain a competitive advantage over other mass-market clothing brands."
    },
    {
     "q": 26,
     "biz": "Unilever / Graze",
     "topic": "Ansoff's Matrix and takeovers",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2021",
     "from": 113,
     "to": 115,
     "ex": [
      113,
      113
     ],
     "th": [
      114,
      114
     ],
     "qt": "Using Ansoff's Matrix, evaluate whether the takeover of Graze is a good corporate strategy for Unilever."
    },
    {
     "q": 27,
     "biz": "Apple",
     "topic": "Porter's five forces: substitutes",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2023",
     "from": 116,
     "to": 118,
     "ex": [
      116,
      115
     ],
     "th": [
      116,
      116
     ],
     "qt": "Using Porter's five forces and the data in Extracts F and G, evaluate whether the threat of substitutes is the most important external influence on Apple."
    },
    {
     "q": 28,
     "biz": "Kellogg's",
     "topic": "Portfolio analysis",
     "marks": 4,
     "cw": "Explain",
     "series": "Oct 2020",
     "from": 119,
     "to": 125,
     "ex": [
      119,
      123
     ],
     "th": [
      124,
      124
     ],
     "qt": "Explain one aim of portfolio analysis for Kellogg's."
    },
    {
     "q": 29,
     "biz": "Patagonia",
     "topic": "Mission statements",
     "marks": 4,
     "cw": "Explain",
     "series": "Jan 2024",
     "from": 126,
     "to": 130,
     "ex": [
      126,
      128
     ],
     "th": [
      129,
      129
     ],
     "qt": "Explain one benefit to Patagonia of having a mission statement."
    },
    {
     "q": 30,
     "biz": "Brompton Bikes",
     "topic": "Ansoff's Matrix: market development",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2023",
     "from": 131,
     "to": 134,
     "ex": [
      131,
      132
     ],
     "th": [
      133,
      133
     ],
     "qt": "Using Ansoff's Matrix, assess whether Brompton Bikes was right to launch Brompton Bikes Hire to grow the business."
    },
    {
     "q": 31,
     "biz": "McDonald's",
     "topic": "Opportunities and threats",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2021",
     "from": 135,
     "to": 140,
     "ex": [
      135,
      138
     ],
     "th": [
      139,
      139
     ],
     "qt": "Using Extracts A, B and C, assess the opportunities and threats for McDonald's of its strategic decision to develop plant-based fast food products in the US."
    }
   ],
   "unit": 3,
   "label": "3.3.1 Business objectives and strategy",
   "mpm": 1.2
  },
  {
   "id": "u3grow",
   "code": "3.3.2",
   "title": "Business growth",
   "pages": 57,
   "intro": {
    "from": 1,
    "to": 2
   },
   "answers": {
    "from": 57,
    "to": 57
   },
   "items": [
    {
     "q": 1,
     "biz": "Mars",
     "topic": "Conglomerate integration",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2026",
     "from": 3,
     "to": 6,
     "ex": [
      3,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "Assess the possible advantages that Mars gains from operating as a conglomerate."
    },
    {
     "q": 2,
     "biz": "LVMH",
     "topic": "Takeovers and financial risk",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2025",
     "from": 7,
     "to": 12,
     "ex": [
      7,
      10
     ],
     "th": [
      11,
      11
     ],
     "qt": "Assess the possible financial risks to LVMH of purchasing Tiffany & Co in 2021."
    },
    {
     "q": 3,
     "biz": "Kellogg's",
     "topic": "Share of revenue",
     "marks": 4,
     "cw": "Calculate",
     "series": "Oct 2020",
     "from": 13,
     "to": 19,
     "ex": [
      13,
      17
     ],
     "th": [
      18,
      18
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 4,
     "biz": "Bosch",
     "topic": "Internal economies of scale",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2024",
     "from": 20,
     "to": 23,
     "ex": [
      20,
      21
     ],
     "th": [
      22,
      22
     ],
     "qt": "Discuss if this expansion programme is likely to result in internal economies of scale for Bosch."
    },
    {
     "q": 5,
     "biz": "Samsung",
     "topic": "Market share",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2024",
     "from": 24,
     "to": 27,
     "ex": [
      24,
      25
     ],
     "th": [
      26,
      26
     ],
     "qt": "Discuss the benefits to Samsung of increasing the market share of its smartphones."
    },
    {
     "q": 6,
     "biz": "IAG / Air Europa",
     "topic": "Problems of a takeover",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2021",
     "from": 28,
     "to": 32,
     "ex": [
      28,
      30
     ],
     "th": [
      31,
      31
     ],
     "qt": "Discuss the possible problems that might arise from IAG's takeover of Air Europa."
    },
    {
     "q": 7,
     "biz": "Brompton Bikes",
     "topic": "Internal economies of scale",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2023",
     "from": 33,
     "to": 36,
     "ex": [
      33,
      34
     ],
     "th": [
      35,
      35
     ],
     "qt": "Using Extract D, discuss whether the new factory will result in internal economies of scale for Brompton Bikes."
    },
    {
     "q": 8,
     "biz": "Air India / Vistara",
     "topic": "Mergers (horizontal)",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2023",
     "from": 37,
     "to": 39,
     "ex": [
      37,
      37
     ],
     "th": [
      38,
      38
     ],
     "qt": "Evaluate the likely advantages of Air India and Vistara merging."
    },
    {
     "q": 9,
     "biz": "Sosyo (Hajoori)",
     "topic": "Franchising",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2023",
     "from": 40,
     "to": 41,
     "ex": [
      40,
      39
     ],
     "th": [
      40,
      40
     ],
     "qt": "Using the data in Extract H, evaluate whether franchising is the best way to increase Sosyo's market share in India."
    },
    {
     "q": 10,
     "biz": "Netflix",
     "topic": "Financing growth: long-term loans",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2020",
     "from": 42,
     "to": 45,
     "ex": [
      42,
      43
     ],
     "th": [
      44,
      44
     ],
     "qt": "Evaluate whether Netflix should fund its expansion by using long-term loans."
    },
    {
     "q": 11,
     "biz": "Spotify",
     "topic": "Organic vs inorganic growth",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2022",
     "from": 46,
     "to": 48,
     "ex": [
      46,
      46
     ],
     "th": [
      47,
      47
     ],
     "qt": "Evaluate whether organic growth is the best method for Spotify to use when planning for further expansion."
    },
    {
     "q": 12,
     "biz": "Unilever / Graze",
     "topic": "Ansoff's Matrix and takeovers",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2021",
     "from": 49,
     "to": 51,
     "ex": [
      49,
      49
     ],
     "th": [
      50,
      50
     ],
     "qt": "Using Ansoff's Matrix, evaluate whether the takeover of Graze is a good corporate strategy for Unilever."
    },
    {
     "q": 13,
     "biz": "Peloton",
     "topic": "Inorganic growth",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2022",
     "from": 52,
     "to": 56,
     "ex": [
      52,
      54
     ],
     "th": [
      55,
      55
     ],
     "qt": "Using Extract D, assess the advantages of inorganic growth for Peloton."
    }
   ],
   "unit": 3,
   "label": "3.3.2 Business growth",
   "mpm": 1.2
  },
  {
   "id": "u3dmt",
   "code": "3.3.3",
   "title": "Decision-making techniques",
   "pages": 73,
   "intro": {
    "from": 1,
    "to": 2
   },
   "answers": {
    "from": 73,
    "to": 73
   },
   "items": [
    {
     "q": 1,
     "biz": "Pets at Home",
     "topic": "Portfolio analysis (Boston Matrix)",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2022",
     "from": 3,
     "to": 7,
     "ex": [
      3,
      5
     ],
     "th": [
      6,
      6
     ],
     "qt": "Using Extracts A and B, assess how Pets at Home could use portfolio analysis when deciding which products and services to sell."
    },
    {
     "q": 2,
     "biz": "Brompton Bikes",
     "topic": "Investment appraisal: payback",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2023",
     "from": 8,
     "to": 11,
     "ex": [
      8,
      9
     ],
     "th": [
      10,
      10
     ],
     "qt": "Assess the advantages to Brompton Bikes of using the simple payback method of investment appraisal when planning its new factory."
    },
    {
     "q": 3,
     "biz": "Bramwell Brown",
     "topic": "ARR",
     "marks": 4,
     "cw": "Calculate",
     "series": "Jan 2022",
     "from": 12,
     "to": 16,
     "ex": [
      12,
      14
     ],
     "th": [
      15,
      15
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 4,
     "biz": "Mars",
     "topic": "Simple payback",
     "marks": 4,
     "cw": "Calculate",
     "series": "Jan 2026",
     "from": 17,
     "to": 20,
     "ex": [
      17,
      18
     ],
     "th": [
      19,
      19
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 5,
     "biz": "Pets at Home",
     "topic": "Moving average",
     "marks": 4,
     "cw": "Calculate",
     "series": "Oct 2022",
     "from": 21,
     "to": 25,
     "ex": [
      21,
      23
     ],
     "th": [
      24,
      24
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 6,
     "biz": "Lush",
     "topic": "Contribution",
     "marks": 4,
     "cw": "Calculate",
     "series": "June 2023",
     "from": 26,
     "to": 27,
     "ex": [
      26,
      25
     ],
     "th": [
      26,
      26
     ],
     "qt": "Using Extract B, calculate the total monthly contribution if Lush sells 3,300,000 bath soaps per month. You are advised to show your working."
    },
    {
     "q": 7,
     "biz": "Patagonia",
     "topic": "Moving average",
     "marks": 4,
     "cw": "Calculate",
     "series": "Jan 2024",
     "from": 28,
     "to": 32,
     "ex": [
      28,
      30
     ],
     "th": [
      31,
      31
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 8,
     "biz": "Five Guys",
     "topic": "Net present value",
     "marks": 4,
     "cw": "Calculate",
     "series": "Oct 2023",
     "from": 33,
     "to": 37,
     "ex": [
      33,
      35
     ],
     "th": [
      36,
      36
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 9,
     "biz": "Pets at Home",
     "topic": "Quantitative sales forecasting",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2022",
     "from": 38,
     "to": 42,
     "ex": [
      38,
      40
     ],
     "th": [
      41,
      41
     ],
     "qt": "Discuss the possible limitations of quantitative sales forecasting for future sales at Pets at Home."
    },
    {
     "q": 10,
     "biz": "Spotify",
     "topic": "Quantitative sales forecasting",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2025",
     "from": 43,
     "to": 46,
     "ex": [
      43,
      44
     ],
     "th": [
      45,
      45
     ],
     "qt": "Using Extract C, discuss the possible usefulness for Spotify of using quantitative sales forecasting."
    },
    {
     "q": 11,
     "biz": "Coca-Cola",
     "topic": "Critical path analysis",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2022",
     "from": 47,
     "to": 50,
     "ex": [
      47,
      47
     ],
     "th": [
      48,
      48
     ],
     "qt": "Using the data in Extracts F and G, and appropriate critical path analysis (CPA) calculations, evaluate the benefits of CPA to a business such as Coca-Cola."
    },
    {
     "q": 12,
     "biz": "Burger King",
     "topic": "Critical path analysis",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2024",
     "from": 51,
     "to": 54,
     "ex": [
      51,
      51
     ],
     "th": [
      52,
      52
     ],
     "qt": "Using critical path analysis (CPA) calculations and the data in Extracts G and H, evaluate the benefits to Burger King of using CPA for its renovation programme."
    },
    {
     "q": 13,
     "biz": "Center Parcs",
     "topic": "Decision trees",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2024",
     "from": 55,
     "to": 58,
     "ex": [
      55,
      55
     ],
     "th": [
      56,
      56
     ],
     "qt": "Using the data in Extracts E and F, and decision tree analysis (DTA) calculations, evaluate the extent to which DTA will help Center Parcs decide on its growth strategy."
    },
    {
     "q": 14,
     "biz": "Tata Motors",
     "topic": "Decision trees",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2020",
     "from": 59,
     "to": 61,
     "ex": [
      59,
      59
     ],
     "th": [
      60,
      60
     ],
     "qt": "Using the data in Extract F and appropriate calculations, evaluate which is the best option for Tata Motors."
    },
    {
     "q": 15,
     "biz": "British Airways",
     "topic": "Simple payback",
     "marks": 4,
     "cw": "Calculate",
     "series": "Oct 2021",
     "from": 62,
     "to": 66,
     "ex": [
      62,
      64
     ],
     "th": [
      65,
      65
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 16,
     "biz": "McDonald's",
     "topic": "Critical path analysis",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2021",
     "from": 67,
     "to": 72,
     "ex": [
      67,
      70
     ],
     "th": [
      71,
      71
     ],
     "qt": "Assess the likely benefits for McDonald's of using critical path analysis (CPA) to help redesign its drive-throughs."
    }
   ],
   "unit": 3,
   "label": "3.3.3 Decision-making techniques",
   "mpm": 1.2
  },
  {
   "id": "u3inf",
   "code": "3.3.4",
   "title": "Influences on business decisions",
   "pages": 74,
   "intro": {
    "from": 1,
    "to": 2
   },
   "items": [
    {
     "q": 1,
     "biz": "Samsung",
     "topic": "Changing corporate culture",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2024",
     "from": 3,
     "to": 6,
     "ex": [
      3,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "Assess the extent to which Samsung may benefit from this change."
    },
    {
     "q": 2,
     "biz": "Dunelm",
     "topic": "Corporate culture",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2021",
     "from": 7,
     "to": 10,
     "ex": [
      7,
      8
     ],
     "th": [
      9,
      9
     ],
     "qt": "Assess the extent to which Dunelm's corporate culture contributes to its success."
    },
    {
     "q": 3,
     "biz": "Lush",
     "topic": "Stakeholders and decision-making",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2023",
     "from": 11,
     "to": 12,
     "ex": [
      11,
      10
     ],
     "th": [
      11,
      11
     ],
     "qt": "Assess the extent to which Lush considers its stakeholders when making business decisions."
    },
    {
     "q": 4,
     "biz": "Patagonia",
     "topic": "Shareholder vs stakeholder view",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2024",
     "from": 13,
     "to": 17,
     "ex": [
      13,
      15
     ],
     "th": [
      16,
      16
     ],
     "qt": "Assess the impact of Patagonia's commitment to the environment rather than to its shareholders."
    },
    {
     "q": 5,
     "biz": "British Airways",
     "topic": "Environmental strategy",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2021",
     "from": 18,
     "to": 22,
     "ex": [
      18,
      20
     ],
     "th": [
      21,
      21
     ],
     "qt": "Assess the likely strategic benefits for BA of reducing its environmental impact."
    },
    {
     "q": 6,
     "biz": "Peloton",
     "topic": "Internal stakeholders",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2022",
     "from": 23,
     "to": 27,
     "ex": [
      23,
      25
     ],
     "th": [
      26,
      26
     ],
     "qt": "Assess the possible impact on Peloton's internal stakeholders from the recall of its treadmill."
    },
    {
     "q": 7,
     "biz": "Burberry",
     "topic": "Trade-off: profit vs ethics",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2020",
     "from": 28,
     "to": 34,
     "ex": [
      28,
      32
     ],
     "th": [
      33,
      33
     ],
     "qt": "Assess the possible trade-offs between profit and ethics from Burberry's strategic decisions."
    },
    {
     "q": 8,
     "biz": "Bramwell Brown",
     "topic": "Job production",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2022",
     "from": 35,
     "to": 39,
     "ex": [
      35,
      37
     ],
     "th": [
      38,
      38
     ],
     "qt": "Discuss the possible benefits for Bramwell Brown of using job production to manufacture its weather clocks."
    },
    {
     "q": 9,
     "biz": "Heinz · Lidl · TOMS",
     "topic": "Corporate social responsibility",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2025",
     "from": 40,
     "to": 42,
     "ex": [
      40,
      40
     ],
     "th": [
      41,
      41
     ],
     "qt": "Evaluate the likely benefits for a business of having a Corporate Social Responsibility (CSR) strategy."
    },
    {
     "q": 10,
     "biz": "Zappos.com",
     "topic": "Task culture (Handy)",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2022",
     "from": 43,
     "to": 45,
     "ex": [
      43,
      43
     ],
     "th": [
      44,
      44
     ],
     "qt": "Evaluate the benefits of a task culture for a business such as Zappos.com."
    },
    {
     "q": 11,
     "biz": "Volvo Cars",
     "topic": "Business ethics",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2022",
     "from": 46,
     "to": 48,
     "ex": [
      46,
      46
     ],
     "th": [
      47,
      47
     ],
     "qt": "Evaluate the benefits of being ethical for a business such as Volvo Cars."
    },
    {
     "q": 12,
     "biz": "Wells Fargo",
     "topic": "CSR and business success",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2024",
     "from": 49,
     "to": 52,
     "ex": [
      49,
      49
     ],
     "th": [
      50,
      50
     ],
     "qt": "Evaluate the extent to which Wells Fargo's corporate social responsibility (CSR) programme is likely to affect its success as a business."
    },
    {
     "q": 13,
     "biz": "Starbucks",
     "topic": "Stakeholder impact of a strategic decision",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2022",
     "from": 53,
     "to": 55,
     "ex": [
      53,
      53
     ],
     "th": [
      54,
      54
     ],
     "qt": "Evaluate the likely impact on Starbucks' stakeholders from the strategic decision to expand its Starbucks Pickup service."
    },
    {
     "q": 14,
     "biz": "Stellantis",
     "topic": "Shareholder influence and executive pay",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2023",
     "from": 56,
     "to": 58,
     "ex": [
      56,
      56
     ],
     "th": [
      57,
      57
     ],
     "qt": "Using the data in Extracts E and F, evaluate whether the Board of Directors of Stellantis should accept the shareholders' vote."
    },
    {
     "q": 15,
     "biz": "Burberry",
     "topic": "Changing culture and brand identity",
     "marks": 4,
     "cw": "Explain",
     "series": "Jan 2020",
     "from": 59,
     "to": 65,
     "ex": [
      59,
      63
     ],
     "th": [
      64,
      64
     ],
     "qt": "Explain one likely difficulty for Burberry when changing its established culture and brand identity."
    },
    {
     "q": 16,
     "biz": "IAG",
     "topic": "Shareholders",
     "marks": 4,
     "cw": "Explain",
     "series": "Oct 2021",
     "from": 66,
     "to": 70,
     "ex": [
      66,
      68
     ],
     "th": [
      69,
      69
     ],
     "qt": "Explain one way a shareholder of IAG might be affected by the data shown in Extract A."
    },
    {
     "q": 17,
     "biz": "Spotify",
     "topic": "External stakeholders",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2025",
     "from": 71,
     "to": 74,
     "ex": [
      71,
      72
     ],
     "th": [
      73,
      73
     ],
     "qt": "Assess the effect on Spotify's external stakeholders of the decision to increase its subscription prices."
    }
   ],
   "unit": 3,
   "label": "3.3.4 Influences on business decisions",
   "mpm": 1.2
  },
  {
   "id": "u3comp",
   "code": "3.3.5",
   "title": "Assessing competitiveness",
   "pages": 127,
   "intro": {
    "from": 1,
    "to": 2
   },
   "answers": {
    "from": 127,
    "to": 127
   },
   "items": [
    {
     "q": 1,
     "biz": "Dunelm",
     "topic": "Financial and non-financial rewards",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2021",
     "from": 3,
     "to": 6,
     "ex": [
      3,
      4
     ],
     "th": [
      5,
      5
     ],
     "qt": "Assess the likely benefits for Dunelm from offering financial and non-financial rewards to its employees."
    },
    {
     "q": 2,
     "biz": "Five Guys",
     "topic": "Financial rewards and labour turnover",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2023",
     "from": 7,
     "to": 11,
     "ex": [
      7,
      9
     ],
     "th": [
      10,
      10
     ],
     "qt": "Assess the likely effectiveness for Five Guys of using financial rewards to reduce labour turnover."
    },
    {
     "q": 3,
     "biz": "Bramwell Brown",
     "topic": "Protecting intellectual property",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2022",
     "from": 12,
     "to": 16,
     "ex": [
      12,
      14
     ],
     "th": [
      15,
      15
     ],
     "qt": "Assess the potential difficulties for Bramwell Brown of protecting its intellectual property (IP) rights."
    },
    {
     "q": 4,
     "biz": "Lush",
     "topic": "Employee share ownership",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2023",
     "from": 17,
     "to": 18,
     "ex": [
      17,
      16
     ],
     "th": [
      17,
      17
     ],
     "qt": "Assess whether employee share ownership might reduce labour turnover for a business such as Lush."
    },
    {
     "q": 5,
     "biz": "Bramwell Brown",
     "topic": "Current ratio",
     "marks": 4,
     "cw": "Calculate",
     "series": "Jan 2022",
     "from": 19,
     "to": 23,
     "ex": [
      19,
      21
     ],
     "th": [
      22,
      22
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 6,
     "biz": "Samsung",
     "topic": "Current ratio",
     "marks": 4,
     "cw": "Calculate",
     "series": "Oct 2024",
     "from": 24,
     "to": 27,
     "ex": [
      24,
      25
     ],
     "th": [
      26,
      26
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 7,
     "biz": "Pets at Home",
     "topic": "Gearing",
     "marks": 4,
     "cw": "Calculate",
     "series": "Oct 2022",
     "from": 28,
     "to": 32,
     "ex": [
      28,
      30
     ],
     "th": [
      31,
      31
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 8,
     "biz": "Burberry",
     "topic": "Gross profit margin",
     "marks": 4,
     "cw": "Calculate",
     "series": "Jan 2020",
     "from": 33,
     "to": 39,
     "ex": [
      33,
      37
     ],
     "th": [
      38,
      38
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 9,
     "biz": "Tesla",
     "topic": "Labour productivity",
     "marks": 4,
     "cw": "Calculate",
     "series": "Oct 2025",
     "from": 40,
     "to": 43,
     "ex": [
      40,
      41
     ],
     "th": [
      42,
      42
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 10,
     "biz": "Mars",
     "topic": "Labour turnover",
     "marks": 4,
     "cw": "Calculate",
     "series": "Jan 2026",
     "from": 44,
     "to": 47,
     "ex": [
      44,
      45
     ],
     "th": [
      46,
      46
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 11,
     "biz": "Peloton",
     "topic": "Operating profit margin",
     "marks": 4,
     "cw": "Calculate",
     "series": "June 2022",
     "from": 48,
     "to": 52,
     "ex": [
      48,
      50
     ],
     "th": [
      51,
      51
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 12,
     "biz": "Brompton Bikes",
     "topic": "Current ratio",
     "marks": 4,
     "cw": "Calculate",
     "series": "Jan 2023",
     "from": 53,
     "to": 56,
     "ex": [
      53,
      54
     ],
     "th": [
      55,
      55
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 13,
     "biz": "Bosch",
     "topic": "ROCE",
     "marks": 4,
     "cw": "Calculate",
     "series": "June 2024",
     "from": 57,
     "to": 60,
     "ex": [
      57,
      58
     ],
     "th": [
      59,
      59
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 14,
     "biz": "Dunelm",
     "topic": "ROCE",
     "marks": 4,
     "cw": "Calculate",
     "series": "June 2021",
     "from": 61,
     "to": 64,
     "ex": [
      61,
      62
     ],
     "th": [
      63,
      63
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 15,
     "biz": "Five Guys",
     "topic": "ROCE",
     "marks": 4,
     "cw": "Calculate",
     "series": "Oct 2023",
     "from": 65,
     "to": 69,
     "ex": [
      65,
      67
     ],
     "th": [
      68,
      68
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 16,
     "biz": "Spotify",
     "topic": "Gearing",
     "marks": 4,
     "cw": "Calculate",
     "series": "Jan 2025",
     "from": 70,
     "to": 73,
     "ex": [
      70,
      71
     ],
     "th": [
      72,
      72
     ],
     "qt": "You are advised to show your working."
    },
    {
     "q": 17,
     "biz": "Mars",
     "topic": "Labour turnover",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2026",
     "from": 74,
     "to": 77,
     "ex": [
      74,
      75
     ],
     "th": [
      76,
      76
     ],
     "qt": "Discuss how using labour turnover calculations can help with recruitment decisions at Mars."
    },
    {
     "q": 18,
     "biz": "Kellogg's",
     "topic": "Non-financial rewards: flexible working",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2020",
     "from": 78,
     "to": 84,
     "ex": [
      78,
      82
     ],
     "th": [
      83,
      83
     ],
     "qt": "Discuss the possible benefits for Kellogg's of operating the summer hours scheme."
    },
    {
     "q": 19,
     "biz": "Pandora",
     "topic": "Assessing performance and strategy",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2021",
     "from": 85,
     "to": 89,
     "ex": [
      85,
      86
     ],
     "th": [
      87,
      87
     ],
     "qt": "Using the data in Extracts G and H, evaluate Pandora's strategic decision to focus its core business on selling bracelets and charms."
    },
    {
     "q": 20,
     "biz": "ASOS",
     "topic": "Ratio analysis and financial position",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2024",
     "from": 90,
     "to": 92,
     "ex": [
      90,
      90
     ],
     "th": [
      91,
      91
     ],
     "qt": "Using the data in Extracts G and H, evaluate ASOS' survival plan to improve its financial position."
    },
    {
     "q": 21,
     "biz": "Richer Sounds",
     "topic": "Employee share ownership",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2021",
     "from": 93,
     "to": 96,
     "ex": [
      93,
      93
     ],
     "th": [
      94,
      94
     ],
     "qt": "Evaluate the effectiveness of this strategy to increase productivity and employee retention for a business, such as Richer Sounds."
    },
    {
     "q": 22,
     "biz": "John Lewis Partnership",
     "topic": "Financial rewards and retention",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2025",
     "from": 97,
     "to": 99,
     "ex": [
      97,
      97
     ],
     "th": [
      98,
      98
     ],
     "qt": "Evaluate the effect on employee/partner retention if JLP does not pay a bonus to its employees/partners in 2023."
    },
    {
     "q": 23,
     "biz": "Mears Group",
     "topic": "Employee consultation",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2025",
     "from": 100,
     "to": 103,
     "ex": [
      100,
      100
     ],
     "th": [
      101,
      101
     ],
     "qt": "Evaluate the effectiveness of employee consultation strategies to increase productivity for a business such as the Mears Group."
    },
    {
     "q": 24,
     "biz": "Levi's",
     "topic": "Financial rewards: recruitment and retention",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2022",
     "from": 104,
     "to": 106,
     "ex": [
      104,
      104
     ],
     "th": [
      105,
      105
     ],
     "qt": "Evaluate the importance of financial rewards to recruit and retain employees for a business such as Levi's."
    },
    {
     "q": 25,
     "biz": "Microsoft Japan",
     "topic": "Labour productivity and working time",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2021",
     "from": 107,
     "to": 110,
     "ex": [
      107,
      107
     ],
     "th": [
      108,
      108
     ],
     "qt": "Evaluate whether a business such as Microsoft Japan should permanently introduce a four-day working week to increase labour productivity."
    },
    {
     "q": 26,
     "biz": "Netflix",
     "topic": "Financing growth: long-term loans",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2020",
     "from": 111,
     "to": 114,
     "ex": [
      111,
      112
     ],
     "th": [
      113,
      113
     ],
     "qt": "Evaluate whether Netflix should fund its expansion by using long-term loans."
    },
    {
     "q": 27,
     "biz": "Ralph Lauren",
     "topic": "Liquidity ratios and expansion",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2026",
     "from": 115,
     "to": 117,
     "ex": [
      115,
      115
     ],
     "th": [
      116,
      116
     ],
     "qt": "Using liquidity ratios, evaluate whether Ralph Lauren should expand by opening more stores."
    },
    {
     "q": 28,
     "biz": "Lush",
     "topic": "Shareholders and financial statements",
     "marks": 4,
     "cw": "Explain",
     "series": "June 2023",
     "from": 118,
     "to": 119,
     "ex": [
      118,
      117
     ],
     "th": [
      118,
      118
     ],
     "qt": "Explain one reason why shareholders might be interested in the financial statements of Lush."
    },
    {
     "q": 29,
     "biz": "Kellogg's",
     "topic": "Assessing financial performance",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2020",
     "from": 120,
     "to": 126,
     "ex": [
      120,
      124
     ],
     "th": [
      125,
      125
     ],
     "qt": "Using Extract E, assess the financial performance of Kellogg's in 2017."
    }
   ],
   "unit": 3,
   "label": "3.3.5 Assessing competitiveness",
   "mpm": 1.2
  },
  {
   "id": "u3chg",
   "code": "3.3.6",
   "title": "Managing change",
   "pages": 51,
   "intro": {
    "from": 1,
    "to": 2
   },
   "items": [
    {
     "q": 1,
     "biz": "British Airways",
     "topic": "Contingency planning",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2021",
     "from": 3,
     "to": 7,
     "ex": [
      3,
      5
     ],
     "th": [
      6,
      6
     ],
     "qt": "Assess the extent to which contingency planning might have reduced the risk of an IT systems failure for a business such as BA."
    },
    {
     "q": 2,
     "biz": "Tesla",
     "topic": "Risk assessment",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2025",
     "from": 8,
     "to": 11,
     "ex": [
      8,
      9
     ],
     "th": [
      10,
      10
     ],
     "qt": "Assess the extent to which the use of a risk assessment might have avoided the loss of key staff at Tesla."
    },
    {
     "q": 3,
     "biz": "Pets at Home",
     "topic": "Succession planning",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2022",
     "from": 12,
     "to": 16,
     "ex": [
      12,
      14
     ],
     "th": [
      15,
      15
     ],
     "qt": "Assess the importance of succession planning for Pets at Home."
    },
    {
     "q": 4,
     "biz": "Patagonia",
     "topic": "Transformational leadership",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2024",
     "from": 17,
     "to": 21,
     "ex": [
      17,
      19
     ],
     "th": [
      20,
      20
     ],
     "qt": "Assess the importance of transformative leadership to Patagonia's long-term success."
    },
    {
     "q": 5,
     "biz": "Burberry",
     "topic": "Change in senior leadership",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2020",
     "from": 22,
     "to": 28,
     "ex": [
      22,
      26
     ],
     "th": [
      27,
      27
     ],
     "qt": "Using the data in Extracts B and C, discuss the importance of change in the senior leadership for Burberry's success."
    },
    {
     "q": 6,
     "biz": "Tesco",
     "topic": "Transformational leadership and performance",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2021",
     "from": 29,
     "to": 33,
     "ex": [
      29,
      30
     ],
     "th": [
      31,
      31
     ],
     "qt": "Evaluate the extent to which the transformative leadership of Dave Lewis was the main reason for Tesco's improved financial position."
    },
    {
     "q": 7,
     "biz": "Alibaba",
     "topic": "Succession planning and risk",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2020",
     "from": 34,
     "to": 36,
     "ex": [
      34,
      34
     ],
     "th": [
      35,
      35
     ],
     "qt": "Evaluate the extent to which succession planning can reduce risk for a business such as Alibaba."
    },
    {
     "q": 8,
     "biz": "Disney",
     "topic": "Resistance to change",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2023",
     "from": 37,
     "to": 39,
     "ex": [
      37,
      37
     ],
     "th": [
      38,
      38
     ],
     "qt": "Evaluate the extent to which there might be resistance to change at Disney."
    },
    {
     "q": 9,
     "biz": "IKEA",
     "topic": "Contingency planning",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2024",
     "from": 40,
     "to": 42,
     "ex": [
      40,
      40
     ],
     "th": [
      41,
      41
     ],
     "qt": "Evaluate the likely benefits of contingency planning for a business such as IKEA."
    },
    {
     "q": 10,
     "biz": "Asda",
     "topic": "Contingency planning",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2026",
     "from": 43,
     "to": 45,
     "ex": [
      43,
      43
     ],
     "th": [
      44,
      44
     ],
     "qt": "Evaluate the extent to which contingency planning might have reduced the impact of an IT systems failure for Asda."
    },
    {
     "q": 11,
     "biz": "LVMH",
     "topic": "Succession planning",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2025",
     "from": 46,
     "to": 51,
     "ex": [
      46,
      49
     ],
     "th": [
      50,
      50
     ],
     "qt": "Assess the benefits of implementing a succession plan at LVMH."
    }
   ],
   "unit": 3,
   "label": "3.3.6 Managing change",
   "mpm": 1.2
  },
  {
   "id": "u4glob",
   "unit": 4,
   "code": "4.3.1",
   "title": "Globalisation",
   "pages": 165,
   "intro": {
    "from": 1,
    "to": 3
   },
   "items": [
    {
     "q": 1,
     "biz": "",
     "topic": "Globalisation",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2026",
     "from": 4,
     "to": 7,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      6
     ],
     "qt": "Assess the benefits for Australian businesses of membership of ECTA."
    },
    {
     "q": 2,
     "biz": "Valio",
     "topic": "Trading blocs",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2024",
     "from": 8,
     "to": 11,
     "ex": [
      8,
      8
     ],
     "th": [
      9,
      10
     ],
     "qt": "Assess the benefits for Valio of being in the EU trading bloc."
    },
    {
     "q": 3,
     "biz": "Chile",
     "topic": "Trading blocs",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2025",
     "from": 12,
     "to": 15,
     "ex": [
      12,
      12
     ],
     "th": [
      13,
      14
     ],
     "qt": "Chile is a member of several trading blocs and has signed Free Trade Agreements with many countries such as the US. Assess the impact these agreements may have on Chilean businesses."
    },
    {
     "q": 4,
     "biz": "Alaska",
     "topic": "International trade",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2021",
     "from": 16,
     "to": 20,
     "ex": [
      16,
      17
     ],
     "th": [
      18,
      19
     ],
     "qt": "Assess the implications for Alaska of specialising in seafood."
    },
    {
     "q": 5,
     "biz": "Indonesia",
     "topic": "International trade",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2025",
     "from": 21,
     "to": 24,
     "ex": [
      21,
      21
     ],
     "th": [
      22,
      23
     ],
     "qt": "Assess the implications of specialisation for an emerging economy such as Indonesia."
    },
    {
     "q": 6,
     "biz": "",
     "topic": "International trade",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2021",
     "from": 25,
     "to": 29,
     "ex": [
      25,
      26
     ],
     "th": [
      27,
      28
     ],
     "qt": "Assess the importance of increased investment flows (FDI) to increased globalisation."
    },
    {
     "q": 7,
     "biz": "",
     "topic": "International trade",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2021",
     "from": 30,
     "to": 33,
     "ex": [
      30,
      30
     ],
     "th": [
      31,
      32
     ],
     "qt": "Assess the importance of trade liberalisation in increased globalisation."
    },
    {
     "q": 8,
     "biz": "ASEAN",
     "topic": "International trade",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2020",
     "from": 34,
     "to": 38,
     "ex": [
      34,
      35
     ],
     "th": [
      36,
      37
     ],
     "qt": "Assess the likely impact of membership of the ASEAN trade bloc on Vietnamese businesses."
    },
    {
     "q": 9,
     "biz": "Thailand",
     "topic": "Trading blocs",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2022",
     "from": 39,
     "to": 42,
     "ex": [
      39,
      39
     ],
     "th": [
      40,
      41
     ],
     "qt": "Assess the possible impact on businesses in countries such as Thailand and Vietnam from their membership of a trading bloc."
    },
    {
     "q": 10,
     "biz": "",
     "topic": "Globalisation",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2023",
     "from": 43,
     "to": 47,
     "ex": [
      43,
      44
     ],
     "th": [
      45,
      46
     ],
     "qt": "Assess the role of reduced costs of transport and communication in increasing globalisation."
    },
    {
     "q": 11,
     "biz": "World Trade Organisation",
     "topic": "International trade",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2022",
     "from": 48,
     "to": 51,
     "ex": [
      48,
      48
     ],
     "th": [
      49,
      50
     ],
     "qt": "Assess the role of the World Trade Organisation (WTO) in increasing trade liberalisation."
    },
    {
     "q": 12,
     "biz": "WTO",
     "topic": "International trade",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2026",
     "from": 52,
     "to": 55,
     "ex": [
      52,
      52
     ],
     "th": [
      53,
      54
     ],
     "qt": "Assess the role of the WTO in trade liberalisation."
    },
    {
     "q": 13,
     "biz": "Senegal",
     "topic": "Globalisation",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2023",
     "from": 56,
     "to": 59,
     "ex": [
      56,
      56
     ],
     "th": [
      57,
      58
     ],
     "qt": "Using Extract A, calculate to two decimal places the GDP per capita of Senegal in 2021."
    },
    {
     "q": 14,
     "biz": "",
     "topic": "Globalisation",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2025",
     "from": 60,
     "to": 63,
     "ex": [
      60,
      60
     ],
     "th": [
      61,
      62
     ],
     "qt": "Using Extract A, calculate the number of Indonesians under the age of 15 in 2022."
    },
    {
     "q": 15,
     "biz": "",
     "topic": "Globalisation",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2026",
     "from": 64,
     "to": 67,
     "ex": [
      64,
      64
     ],
     "th": [
      65,
      66
     ],
     "qt": "Using Extract A, calculate to two decimal places the percentage increase in GDP between 2024 and 2025. You are advised to show your working."
    },
    {
     "q": 16,
     "biz": "Thailand",
     "topic": "Globalisation",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2022",
     "from": 68,
     "to": 71,
     "ex": [
      68,
      68
     ],
     "th": [
      69,
      70
     ],
     "qt": "Using Extract A, calculate to two decimal places the GDP per capita of Thailand."
    },
    {
     "q": 17,
     "biz": "Chile",
     "topic": "Globalisation",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2023",
     "from": 72,
     "to": 74,
     "ex": [
      72,
      72
     ],
     "th": [
      73,
      73
     ],
     "qt": "Using Extract A, calculate to two decimal places the GDP per capita of Chile."
    },
    {
     "q": 18,
     "biz": "Chile",
     "topic": "Globalisation",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2025",
     "from": 75,
     "to": 78,
     "ex": [
      75,
      75
     ],
     "th": [
      76,
      77
     ],
     "qt": "Using Extract A, calculate to two decimal places the GDP per capita of Chile."
    },
    {
     "q": 19,
     "biz": "Turkey",
     "topic": "Protectionism",
     "marks": 4,
     "cw": "Construct",
     "series": "Oct 2024",
     "from": 79,
     "to": 83,
     "ex": [
      79,
      80
     ],
     "th": [
      81,
      82
     ],
     "qt": "Construct a supply and demand diagram to show the effect on the market for wheat in Turkey following the introduction of the tariff as described in Extract A."
    },
    {
     "q": 20,
     "biz": "",
     "topic": "Protectionism",
     "marks": 4,
     "cw": "Construct",
     "series": "June 2021",
     "from": 84,
     "to": 88,
     "ex": [
      84,
      85
     ],
     "th": [
      86,
      87
     ],
     "qt": "Construct a supply and demand diagram to show the market for Alaskan seafood in China after the 25% tariff was imposed by China."
    },
    {
     "q": 21,
     "biz": "EU",
     "topic": "Protectionism",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2022",
     "from": 89,
     "to": 92,
     "ex": [
      89,
      89
     ],
     "th": [
      90,
      91
     ],
     "qt": "Discuss the benefits for the EU fishing industry from receiving subsidies."
    },
    {
     "q": 22,
     "biz": "Vietnam",
     "topic": "Growing economies",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2022",
     "from": 93,
     "to": 96,
     "ex": [
      93,
      93
     ],
     "th": [
      94,
      95
     ],
     "qt": "Discuss the extent to which economic growth in a country such as Vietnam may have caused its employment patterns to change."
    },
    {
     "q": 23,
     "biz": "",
     "topic": "Foreign direct investment",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2020",
     "from": 97,
     "to": 101,
     "ex": [
      97,
      98
     ],
     "th": [
      99,
      100
     ],
     "qt": "Discuss the importance of foreign direct investment (FDI) to the growth of businesses in ASEAN."
    },
    {
     "q": 24,
     "biz": "",
     "topic": "Growing economies",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2023",
     "from": 102,
     "to": 105,
     "ex": [
      102,
      102
     ],
     "th": [
      103,
      104
     ],
     "qt": "Discuss the usefulness of GDP as an indicator of growth."
    },
    {
     "q": 25,
     "biz": "",
     "topic": "Growing economies",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2024",
     "from": 106,
     "to": 110,
     "ex": [
      106,
      107
     ],
     "th": [
      108,
      109
     ],
     "qt": "Discuss the usefulness of HDI as an indicator of growth."
    },
    {
     "q": 26,
     "biz": "",
     "topic": "Growing economies",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2021",
     "from": 111,
     "to": 115,
     "ex": [
      111,
      112
     ],
     "th": [
      113,
      114
     ],
     "qt": "Discuss the usefulness of the Human Development Index (HDI) as an indicator of a growing economy."
    },
    {
     "q": 27,
     "biz": "",
     "topic": "Globalisation",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2024",
     "from": 116,
     "to": 119,
     "ex": [
      116,
      116
     ],
     "th": [
      117,
      117
     ],
     "qt": "Evaluate the impact on businesses of increased globalisation."
    },
    {
     "q": 28,
     "biz": "",
     "topic": "Protectionism",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2022",
     "from": 120,
     "to": 123,
     "ex": [
      120,
      120
     ],
     "th": [
      121,
      121
     ],
     "qt": "Evaluate the impact on global businesses from increased protectionism."
    },
    {
     "q": 29,
     "biz": "",
     "topic": "Growing economies",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2023",
     "from": 124,
     "to": 127,
     "ex": [
      124,
      124
     ],
     "th": [
      125,
      125
     ],
     "qt": "Evaluate the implications for non-Asian businesses of the growing economic power of Asia."
    },
    {
     "q": 30,
     "biz": "Thailand",
     "topic": "International trade",
     "marks": 4,
     "cw": "Explain",
     "series": "June 2022",
     "from": 128,
     "to": 131,
     "ex": [
      128,
      128
     ],
     "th": [
      129,
      130
     ],
     "qt": "Explain one advantage for Thailand of specialising in the production of rubber."
    },
    {
     "q": 31,
     "biz": "Senegal",
     "topic": "Trading blocs",
     "marks": 4,
     "cw": "Explain",
     "series": "Jan 2023",
     "from": 132,
     "to": 135,
     "ex": [
      132,
      132
     ],
     "th": [
      133,
      134
     ],
     "qt": "Explain one advantage for an African country, such as Senegal, of being a member of the African Continental Free Trade Area (AfCFTA)."
    },
    {
     "q": 32,
     "biz": "Australia",
     "topic": "Globalisation",
     "marks": 4,
     "cw": "Explain",
     "series": "Oct 2021",
     "from": 136,
     "to": 139,
     "ex": [
      136,
      136
     ],
     "th": [
      137,
      138
     ],
     "qt": "Australia is a developed economy. Explain one characteristic of a developed economy."
    },
    {
     "q": 33,
     "biz": "Brazil",
     "topic": "Growing economies",
     "marks": 4,
     "cw": "Explain",
     "series": "Jan 2021",
     "from": 140,
     "to": 144,
     "ex": [
      140,
      141
     ],
     "th": [
      142,
      143
     ],
     "qt": "Explain one characteristic of an emerging economy such as Brazil."
    },
    {
     "q": 34,
     "biz": "Chile",
     "topic": "Growing economies",
     "marks": 4,
     "cw": "Explain",
     "series": "June 2025",
     "from": 145,
     "to": 148,
     "ex": [
      145,
      145
     ],
     "th": [
      146,
      147
     ],
     "qt": "Explain one characteristic of an emerging economy such as Chile."
    },
    {
     "q": 35,
     "biz": "Turkey",
     "topic": "International trade",
     "marks": 4,
     "cw": "Explain",
     "series": "Oct 2022",
     "from": 149,
     "to": 152,
     "ex": [
      149,
      149
     ],
     "th": [
      150,
      151
     ],
     "qt": "Explain one disadvantage for Turkey of specialising in the growing of hazelnuts."
    },
    {
     "q": 36,
     "biz": "",
     "topic": "Globalisation",
     "marks": 4,
     "cw": "Explain",
     "series": "Jan 2026",
     "from": 153,
     "to": 156,
     "ex": [
      153,
      153
     ],
     "th": [
      154,
      155
     ],
     "qt": "Explain one disadvantage of using GDP as a measure of growth."
    },
    {
     "q": 37,
     "biz": "Turkey",
     "topic": "Protectionism",
     "marks": 4,
     "cw": "Explain",
     "series": "Oct 2024",
     "from": 157,
     "to": 161,
     "ex": [
      157,
      158
     ],
     "th": [
      159,
      160
     ],
     "qt": "Explain one possible disadvantage for Turkey of reintroducing the tariff on imported wheat."
    },
    {
     "q": 38,
     "biz": "",
     "topic": "International trade",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2022",
     "from": 162,
     "to": 165,
     "ex": [
      162,
      162
     ],
     "th": [
      163,
      164
     ],
     "qt": "Assess how economic growth in developing economies may affect the trade opportunities for European businesses."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u4exp",
   "unit": 4,
   "code": "4.3.2",
   "title": "Global markets and business expansion",
   "pages": 138,
   "intro": {
    "from": 1,
    "to": 3
   },
   "items": [
    {
     "q": 1,
     "biz": "",
     "topic": "Choosing a production location",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2023",
     "from": 4,
     "to": 7,
     "ex": [
      4,
      4
     ],
     "th": [
      5,
      6
     ],
     "qt": "Assess the importance of the likely return on investment for a business when choosing a production location."
    },
    {
     "q": 2,
     "biz": "Valio",
     "topic": "Global markets and expansion",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2024",
     "from": 8,
     "to": 11,
     "ex": [
      8,
      8
     ],
     "th": [
      9,
      10
     ],
     "qt": "Assess the advantages of inorganic growth for a global business such as Valio."
    },
    {
     "q": 3,
     "biz": "",
     "topic": "Offshoring and outsourcing",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2023",
     "from": 12,
     "to": 15,
     "ex": [
      12,
      12
     ],
     "th": [
      13,
      14
     ],
     "qt": "Assess the advantages of outsourcing for a business wanting to improve cost competitiveness."
    },
    {
     "q": 4,
     "biz": "Turkey",
     "topic": "Exchange rate risk",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2024",
     "from": 16,
     "to": 20,
     "ex": [
      16,
      17
     ],
     "th": [
      18,
      19
     ],
     "qt": "Assess the importance of exchange rates for a global business based in Turkey."
    },
    {
     "q": 5,
     "biz": "",
     "topic": "Choosing a production location",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2021",
     "from": 21,
     "to": 25,
     "ex": [
      21,
      22
     ],
     "th": [
      23,
      24
     ],
     "qt": "Assess the importance of government incentives for an international business when choosing a production location."
    },
    {
     "q": 6,
     "biz": "Alaska",
     "topic": "Choosing a production location",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2021",
     "from": 26,
     "to": 30,
     "ex": [
      26,
      27
     ],
     "th": [
      28,
      29
     ],
     "qt": "Assess the importance of infrastructure, in an area such as Alaska, when a business is choosing a production location."
    },
    {
     "q": 7,
     "biz": "",
     "topic": "Choosing a production location",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2023",
     "from": 31,
     "to": 34,
     "ex": [
      31,
      31
     ],
     "th": [
      32,
      33
     ],
     "qt": "Assess the importance of political stability in a country when choosing a production location."
    },
    {
     "q": 8,
     "biz": "",
     "topic": "Choosing a production location",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2020",
     "from": 35,
     "to": 39,
     "ex": [
      35,
      36
     ],
     "th": [
      37,
      38
     ],
     "qt": "Assess the importance of skills and availability of the labour force for a business when choosing a production location."
    },
    {
     "q": 9,
     "biz": "Vietnam",
     "topic": "Choosing a production location",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2021",
     "from": 40,
     "to": 43,
     "ex": [
      40,
      40
     ],
     "th": [
      41,
      42
     ],
     "qt": "Assess the importance of the ease of doing business in a country, such as Vietnam, when choosing a production location."
    },
    {
     "q": 10,
     "biz": "Krispy Kreme",
     "topic": "Assessing a country as a market",
     "marks": 12,
     "cw": "Assess",
     "series": "June 2025",
     "from": 44,
     "to": 47,
     "ex": [
      44,
      44
     ],
     "th": [
      45,
      46
     ],
     "qt": "Assess the importance of the ease of doing business for a business such as Krispy Kreme when entering a new market."
    },
    {
     "q": 11,
     "biz": "Netflix",
     "topic": "Global markets and expansion",
     "marks": 4,
     "cw": "Analyse",
     "series": "June 2023",
     "from": 48,
     "to": 50,
     "ex": [
      48,
      48
     ],
     "th": [
      49,
      49
     ],
     "qt": "Using Extract A calculate, to two decimal places, the percentage decrease in Netflix subscribers in 2022."
    },
    {
     "q": 12,
     "biz": "Netflix",
     "topic": "Global markets and expansion",
     "marks": 4,
     "cw": "Analyse",
     "series": "Oct 2023",
     "from": 51,
     "to": 54,
     "ex": [
      51,
      51
     ],
     "th": [
      52,
      53
     ],
     "qt": "Using Extract A calculate, to two decimal places, the percentage decrease in Netflix subscribers in 2022."
    },
    {
     "q": 13,
     "biz": "",
     "topic": "Global markets and expansion",
     "marks": 4,
     "cw": "Construct",
     "series": "Oct 2021",
     "from": 55,
     "to": 58,
     "ex": [
      55,
      55
     ],
     "th": [
      56,
      57
     ],
     "qt": "Construct a supply and demand diagram to show the likely impact of increased coal use on the market for Australian coal."
    },
    {
     "q": 14,
     "biz": "",
     "topic": "Global markets and expansion",
     "marks": 4,
     "cw": "Construct",
     "series": "Oct 2022",
     "from": 59,
     "to": 62,
     "ex": [
      59,
      59
     ],
     "th": [
      60,
      61
     ],
     "qt": "Construct a supply and demand diagram to show the impact on the global market for hazelnuts after the events described in Extract A."
    },
    {
     "q": 15,
     "biz": "",
     "topic": "Global markets and expansion",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2024",
     "from": 63,
     "to": 66,
     "ex": [
      63,
      63
     ],
     "th": [
      64,
      65
     ],
     "qt": "Discuss the benefits for a global business that come from extending the product life cycle of its products by entering a new overseas market."
    },
    {
     "q": 16,
     "biz": "HBO",
     "topic": "Global mergers and joint ventures",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2023",
     "from": 67,
     "to": 70,
     "ex": [
      67,
      67
     ],
     "th": [
      68,
      69
     ],
     "qt": "Discuss the benefits of a merger for a business such as HBO in a saturated market."
    },
    {
     "q": 17,
     "biz": "Hyundai",
     "topic": "Global mergers and joint ventures",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2025",
     "from": 71,
     "to": 74,
     "ex": [
      71,
      71
     ],
     "th": [
      72,
      73
     ],
     "qt": "Discuss the benefits of forming a joint venture for a global business such as Hyundai."
    },
    {
     "q": 18,
     "biz": "Nissin Foods",
     "topic": "Global markets and expansion",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2026",
     "from": 75,
     "to": 78,
     "ex": [
      75,
      75
     ],
     "th": [
      76,
      77
     ],
     "qt": "Discuss the likely benefits of inorganic growth for a business such as Nissin Foods wanting to enter the Australian market."
    },
    {
     "q": 19,
     "biz": "Maxion Wheels",
     "topic": "Global mergers and joint ventures",
     "marks": 8,
     "cw": "Discuss",
     "series": "Jan 2022",
     "from": 79,
     "to": 83,
     "ex": [
      79,
      80
     ],
     "th": [
      81,
      82
     ],
     "qt": "Discuss the likely benefits to Maxion Wheels of a joint venture with Dongfeng."
    },
    {
     "q": 20,
     "biz": "",
     "topic": "Global markets and expansion",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2021",
     "from": 84,
     "to": 87,
     "ex": [
      84,
      84
     ],
     "th": [
      85,
      85
     ],
     "qt": "Evaluate whether inorganic growth is always beneficial to a global business such as a car manufacturer."
    },
    {
     "q": 21,
     "biz": "",
     "topic": "Exchange rate risk",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2021",
     "from": 88,
     "to": 92,
     "ex": [
      88,
      88
     ],
     "th": [
      89,
      90
     ],
     "qt": "Evaluate the impact of movements in exchange rates on international businesses."
    },
    {
     "q": 22,
     "biz": "",
     "topic": "Exchange rate risk",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2026",
     "from": 93,
     "to": 96,
     "ex": [
      93,
      93
     ],
     "th": [
      94,
      94
     ],
     "qt": "Evaluate the impact on international businesses of movements in exchange rates."
    },
    {
     "q": 23,
     "biz": "Hungary",
     "topic": "Global competitiveness",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2021",
     "from": 97,
     "to": 100,
     "ex": [
      97,
      97
     ],
     "th": [
      98,
      98
     ],
     "qt": "Evaluate the potential impact of skill shortages on the international competitiveness of businesses in a country such as Hungary."
    },
    {
     "q": 24,
     "biz": "",
     "topic": "Global competitiveness",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2024",
     "from": 101,
     "to": 104,
     "ex": [
      101,
      101
     ],
     "th": [
      102,
      102
     ],
     "qt": "Evaluate whether a skills shortage is the most limiting factor on international competitiveness."
    },
    {
     "q": 25,
     "biz": "",
     "topic": "Global markets and expansion",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2026",
     "from": 105,
     "to": 108,
     "ex": [
      105,
      105
     ],
     "th": [
      106,
      106
     ],
     "qt": "Evaluate whether economies of scale are necessary for an international business to succeed."
    },
    {
     "q": 26,
     "biz": "",
     "topic": "Global markets and expansion",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2025",
     "from": 109,
     "to": 112,
     "ex": [
      109,
      109
     ],
     "th": [
      110,
      110
     ],
     "qt": "Evaluate whether organic or inorganic growth is the best way for a global business to expand."
    },
    {
     "q": 27,
     "biz": "",
     "topic": "Choosing a production location",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2022",
     "from": 113,
     "to": 116,
     "ex": [
      113,
      113
     ],
     "th": [
      114,
      114
     ],
     "qt": "Evaluate whether push or pull factors are more important for an international business when deciding where to locate."
    },
    {
     "q": 28,
     "biz": "Maxion Wheels",
     "topic": "Global markets and expansion",
     "marks": 4,
     "cw": "Explain",
     "series": "Jan 2022",
     "from": 117,
     "to": 121,
     "ex": [
      117,
      118
     ],
     "th": [
      119,
      120
     ],
     "qt": "Explain one advantage of inorganic growth for a global business such as Maxion Wheels."
    },
    {
     "q": 29,
     "biz": "",
     "topic": "Global markets and expansion",
     "marks": 4,
     "cw": "Explain",
     "series": "Oct 2023",
     "from": 122,
     "to": 125,
     "ex": [
      122,
      122
     ],
     "th": [
      123,
      124
     ],
     "qt": "Explain one disadvantage for a business of operating in a saturated market."
    },
    {
     "q": 30,
     "biz": "Valio",
     "topic": "Reasons to trade and expand",
     "marks": 4,
     "cw": "Explain",
     "series": "June 2024",
     "from": 126,
     "to": 129,
     "ex": [
      126,
      126
     ],
     "th": [
      127,
      128
     ],
     "qt": "Explain one push factor that may have caused Valio to expand overseas."
    },
    {
     "q": 31,
     "biz": "",
     "topic": "Global markets and expansion",
     "marks": 4,
     "cw": "Explain",
     "series": "Oct 2020",
     "from": 130,
     "to": 134,
     "ex": [
      130,
      131
     ],
     "th": [
      132,
      133
     ],
     "qt": "Explain one reason why a European business might want to trade with countries in ASEAN."
    },
    {
     "q": 32,
     "biz": "Kenya",
     "topic": "Exchange rate risk",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2024",
     "from": 135,
     "to": 138,
     "ex": [
      135,
      135
     ],
     "th": [
      136,
      137
     ],
     "qt": "Assess the importance of exchange rates for a global business when considering entering a market such as Kenya."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u4mkt",
   "unit": 4,
   "code": "4.3.3",
   "title": "Global marketing",
   "pages": 67,
   "intro": {
    "from": 1,
    "to": 2
   },
   "items": [
    {
     "q": 1,
     "biz": "Maxion Wheels",
     "topic": "Global marketing",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2022",
     "from": 3,
     "to": 7,
     "ex": [
      3,
      4
     ],
     "th": [
      5,
      6
     ],
     "qt": "Using Extract C, calculate to two decimal places the gross profit margin of Maxion Wheels."
    },
    {
     "q": 2,
     "biz": "",
     "topic": "Global niche markets",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2023",
     "from": 8,
     "to": 11,
     "ex": [
      8,
      8
     ],
     "th": [
      9,
      9
     ],
     "qt": "Evaluate the benefits for a business of operating in a global niche market."
    },
    {
     "q": 3,
     "biz": "",
     "topic": "Global niche markets",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2024",
     "from": 12,
     "to": 15,
     "ex": [
      12,
      12
     ],
     "th": [
      13,
      13
     ],
     "qt": "Evaluate the benefits for a business of operating in a global niche market."
    },
    {
     "q": 4,
     "biz": "",
     "topic": "Cultural and social factors",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2022",
     "from": 16,
     "to": 19,
     "ex": [
      16,
      16
     ],
     "th": [
      17,
      17
     ],
     "qt": "Evaluate the extent to which a global business will benefit from adapting to local tastes and preferences."
    },
    {
     "q": 5,
     "biz": "Halo Top",
     "topic": "Global niche markets",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2022",
     "from": 20,
     "to": 23,
     "ex": [
      20,
      20
     ],
     "th": [
      21,
      21
     ],
     "qt": ". Evaluate the extent to which the marketing mix may need to be adapted for a global niche product such as Halo Top."
    },
    {
     "q": 6,
     "biz": "Starbucks",
     "topic": "The marketing mix abroad",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2024",
     "from": 24,
     "to": 27,
     "ex": [
      24,
      24
     ],
     "th": [
      25,
      25
     ],
     "qt": "Evaluate the importance of place in the global marketing strategy of a business such as Starbucks."
    },
    {
     "q": 7,
     "biz": "",
     "topic": "Marketing strategy abroad",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2025",
     "from": 28,
     "to": 31,
     "ex": [
      28,
      28
     ],
     "th": [
      29,
      29
     ],
     "qt": "Evaluate the usefulness of Ansoff's matrix to a global business when making marketing decisions."
    },
    {
     "q": 8,
     "biz": "Harley-Davidson",
     "topic": "Marketing strategy abroad",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2020",
     "from": 32,
     "to": 35,
     "ex": [
      32,
      32
     ],
     "th": [
      33,
      33
     ],
     "qt": "Evaluate the usefulness of Ansoff's matrix for a business such as Harley-Davidson, when developing a global marketing strategy."
    },
    {
     "q": 9,
     "biz": "Glovo",
     "topic": "Global marketing",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2022",
     "from": 36,
     "to": 39,
     "ex": [
      36,
      36
     ],
     "th": [
      37,
      37
     ],
     "qt": "Evaluate the usefulness of Porter's five forces for a global business such as Glovo, when assessing potential markets."
    },
    {
     "q": 10,
     "biz": "",
     "topic": "Global marketing",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2023",
     "from": 40,
     "to": 43,
     "ex": [
      40,
      40
     ],
     "th": [
      41,
      41
     ],
     "qt": "Evaluate the usefulness of Porter's matrix to a business considering entry into the Vietnamese cosmetics market."
    },
    {
     "q": 11,
     "biz": "",
     "topic": "Global marketing approach",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2020",
     "from": 44,
     "to": 47,
     "ex": [
      44,
      44
     ],
     "th": [
      45,
      45
     ],
     "qt": "Evaluate whether adapting to local preferences is the best way to build a global brand."
    },
    {
     "q": 12,
     "biz": "",
     "topic": "Global marketing approach",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2025",
     "from": 48,
     "to": 51,
     "ex": [
      48,
      48
     ],
     "th": [
      49,
      49
     ],
     "qt": "Evaluate whether glocalisation is necessary for a global business to be successful."
    },
    {
     "q": 13,
     "biz": "",
     "topic": "Global niche markets",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2021",
     "from": 52,
     "to": 55,
     "ex": [
      52,
      52
     ],
     "th": [
      53,
      53
     ],
     "qt": "Evaluate whether or not a business benefits by operating in a global niche market."
    },
    {
     "q": 14,
     "biz": "Netflix",
     "topic": "The marketing mix abroad",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2024",
     "from": 56,
     "to": 59,
     "ex": [
      56,
      56
     ],
     "th": [
      57,
      57
     ],
     "qt": "Evaluate whether price or product is the most important component of a global marketing strategy for a business such as Netflix."
    },
    {
     "q": 15,
     "biz": "",
     "topic": "The marketing mix abroad",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2021",
     "from": 60,
     "to": 63,
     "ex": [
      60,
      60
     ],
     "th": [
      61,
      61
     ],
     "qt": "Evaluate whether promotion or product is the most important element in the marketing mix for a global business."
    },
    {
     "q": 16,
     "biz": "",
     "topic": "Cultural and social factors",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2024",
     "from": 64,
     "to": 67,
     "ex": [
      64,
      64
     ],
     "th": [
      65,
      66
     ],
     "qt": "Assess the importance of cultural and social factors in global marketing."
    }
   ],
   "mpm": 1.2
  },
  {
   "id": "u4mnc",
   "unit": 4,
   "code": "4.3.4",
   "title": "Global industries and companies (MNCs)",
   "pages": 61,
   "intro": {
    "from": 1,
    "to": 2
   },
   "items": [
    {
     "q": 1,
     "biz": "Maxion Wheels",
     "topic": "Ethics of MNCs",
     "marks": 12,
     "cw": "Assess",
     "series": "Jan 2022",
     "from": 3,
     "to": 7,
     "ex": [
      3,
      4
     ],
     "th": [
      5,
      6
     ],
     "qt": "Assess the importance of supply chain considerations for a global business such as Maxion Wheels."
    },
    {
     "q": 2,
     "biz": "Epson",
     "topic": "Global industries and MNCs",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2022",
     "from": 8,
     "to": 11,
     "ex": [
      8,
      8
     ],
     "th": [
      9,
      10
     ],
     "qt": "Assess the possible impact of sustainable policies on a global business such as Epson."
    },
    {
     "q": 3,
     "biz": "Limeira",
     "topic": "Global industries and MNCs",
     "marks": 10,
     "cw": "Assess",
     "series": "Jan 2022",
     "from": 12,
     "to": 16,
     "ex": [
      12,
      13
     ],
     "th": [
      14,
      15
     ],
     "qt": "Assess the possible impact on the local economy from Maxion Wheels opening a new plant in a location such as Limeira, Brazil."
    },
    {
     "q": 4,
     "biz": "Reckitt Benckiser",
     "topic": "Global industries and MNCs",
     "marks": 4,
     "cw": "Analyse",
     "series": "Jan 2024",
     "from": 17,
     "to": 20,
     "ex": [
      17,
      17
     ],
     "th": [
      18,
      19
     ],
     "qt": "Using the data in Extract A, calculate the price elasticity of demand (PED) for Reckitt Benckiser's products following the price change in 2022. You are advised to show your working."
    },
    {
     "q": 5,
     "biz": "Valio",
     "topic": "Global industries and MNCs",
     "marks": 8,
     "cw": "Discuss",
     "series": "June 2024",
     "from": 21,
     "to": 24,
     "ex": [
      21,
      21
     ],
     "th": [
      22,
      23
     ],
     "qt": "Discuss the benefits of sustainability for a global business such as Valio."
    },
    {
     "q": 6,
     "biz": "Vietnam",
     "topic": "Impact of MNCs",
     "marks": 8,
     "cw": "Discuss",
     "series": "Oct 2021",
     "from": 25,
     "to": 28,
     "ex": [
      25,
      25
     ],
     "th": [
      26,
      27
     ],
     "qt": "Discuss the possible impact of increased FDI flows on the national economy of a country such as Vietnam."
    },
    {
     "q": 7,
     "biz": "",
     "topic": "Controlling MNCs",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2022",
     "from": 29,
     "to": 32,
     "ex": [
      29,
      29
     ],
     "th": [
      30,
      30
     ],
     "qt": "Evaluate the extent to which the actions of multinational corporations (MNCs) can be controlled."
    },
    {
     "q": 8,
     "biz": "",
     "topic": "Controlling MNCs",
     "marks": 20,
     "cw": "Evaluate",
     "series": "June 2025",
     "from": 33,
     "to": 36,
     "ex": [
      33,
      33
     ],
     "th": [
      34,
      34
     ],
     "qt": "Evaluate whether legal controls are the most effective way to control multinational corporations (MNCs)."
    },
    {
     "q": 9,
     "biz": "",
     "topic": "Global industries and MNCs",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2023",
     "from": 37,
     "to": 40,
     "ex": [
      37,
      37
     ],
     "th": [
      38,
      38
     ],
     "qt": "Evaluate the impact that MNCs might have on the local economy where they operate."
    },
    {
     "q": 10,
     "biz": "",
     "topic": "Global industries and MNCs",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Jan 2024",
     "from": 41,
     "to": 44,
     "ex": [
      41,
      41
     ],
     "th": [
      42,
      42
     ],
     "qt": "Evaluate the impact that MNCs might have on the local economy where they operate."
    },
    {
     "q": 11,
     "biz": "",
     "topic": "Ethics of MNCs",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2023",
     "from": 45,
     "to": 48,
     "ex": [
      45,
      45
     ],
     "th": [
      46,
      46
     ],
     "qt": "Evaluate the importance of business ethics for a global business."
    },
    {
     "q": 12,
     "biz": "IKEA",
     "topic": "Stakeholder conflicts",
     "marks": 20,
     "cw": "Evaluate",
     "series": "Oct 2021",
     "from": 49,
     "to": 52,
     "ex": [
      49,
      49
     ],
     "th": [
      50,
      50
     ],
     "qt": "Evaluate the potential for stakeholder conflict from IKEA's commitment to environmental considerations."
    },
    {
     "q": 13,
     "biz": "",
     "topic": "Global industries and MNCs",
     "marks": 4,
     "cw": "Explain",
     "series": "Jan 2025",
     "from": 53,
     "to": 56,
     "ex": [
      53,
      53
     ],
     "th": [
      54,
      55
     ],
     "qt": "Explain one advantage to the Indonesian economy of Foreign Direct Investment (FDI)."
    },
    {
     "q": 14,
     "biz": "ISKO",
     "topic": "Global industries and MNCs",
     "marks": 12,
     "cw": "Assess",
     "series": "Oct 2024",
     "from": 57,
     "to": 61,
     "ex": [
      57,
      58
     ],
     "th": [
      59,
      60
     ],
     "qt": "Assess the importance of environmental considerations for a global business such as ISKO."
    }
   ],
   "mpm": 1.2
  }
 ]
};
