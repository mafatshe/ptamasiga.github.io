/* Site content. Edit this file to update the website; no build step is needed.
   Publications use area keys: energy, trade, food, review. */

window.SITE = {
  // Add profile links here, for example
  // { label: "Google Scholar", url: "https://scholar.google.com/citations?user=..." },
  // { label: "ORCID", url: "https://orcid.org/0000-..." },
  // { label: "LinkedIn", url: "https://www.linkedin.com/in/..." }
  profiles: [
    { label: "Google Scholar", icon: "scholar", url: "https://scholar.google.com/citations?user=peJ2MCEAAAAJ&hl=en" },
    { label: "IDOS profile", url: "https://www.idos-research.de/" },
    { label: "Megatrends Afrika", url: "https://www.megatrends-afrika.de/" }
  ],

  themes: [
    {
      icon: "workers",
      title: "Just transitions in coal economies",
      text: "What leaving coal means for workers, skills, localisation and social protection, with South Africa's Mpumalanga as the main case and an O-ring view of where the transition breaks.",
      tags: ["South Africa JET", "Skills", "Social protection"]
    },
    {
      icon: "finance",
      title: "Climate and transition finance",
      text: "De-risking, concessional and public finance, debt, guarantees and the power-sector financing gap. I track who carries the risk and what it does to tariffs and fiscal space.",
      tags: ["De-risking", "JETPs", "Domestic capital"]
    },
    {
      icon: "model",
      title: "Energy system modelling",
      text: "OSeMOSYS, MUIO, MINFIN and CGE models for Botswana, South Africa, Kenya, Uganda, Ghana and the power pools, with political economy built into the scenarios rather than added afterwards.",
      tags: ["OSeMOSYS", "MUIO", "CGE", "CLEWs"]
    },
    {
      icon: "mineral",
      title: "Critical minerals and value capture",
      text: "Copper, cobalt, lithium and PGMs in Southern and Eastern Africa. Beneficiation, export bans, fiscal benefit-sharing and the strategies of external powers set against African agency.",
      tags: ["Zambia", "Zimbabwe", "DRC Copperbelt"]
    },
    {
      icon: "policy",
      title: "Climate policy and governance",
      text: "NDCs, Long-Term Strategies and Just Transition frameworks, and the gaps between what is pledged and what gets implemented. Includes work on the ICJ advisory opinion and its meaning for African states.",
      tags: ["NDCs", "LTS", "Implementation"]
    },
    {
      icon: "trade",
      title: "Trade, value chains and green industry",
      text: "International trade, FDI and global value chains, from my doctoral work on heterogeneous firms to green industrial policy, carbon transparency and ESG disclosure in supply chains.",
      tags: ["GVCs", "Green industrial policy", "AfCFTA"]
    }
  ],

  career: [
    { when: "Jun 2026 to present", role: "Associate Professor, Critical Minerals and Energy Economics", org: "Botswana University of Agriculture and Natural Resources (BUAN), Gaborone", now: true,
      points: ["Leading the establishment of the Critical Minerals and Energy Economics department, its curriculum and research agenda.", "Teaching and supervising postgraduate research on energy economics, critical minerals and the economics of the transition."] },
    { when: "Jul 2026 to Jun 2029", role: "Senior Research Associate", org: "Department of Electrical and Electronic Engineering Science, University of Johannesburg", now: true,
      points: ["Co-supervising doctoral research on repurposing a coal power plant for a just energy transition."] },
    { when: "Oct 2026 to present", role: "Research Fellow, Finance and Technology Cluster", org: "African Institute for Sustainable Energy and Systems Analysis (AISESA), Dakar", now: true,
      points: ["Leading the work stream on domestic capital mobilisation and guarantees, including a Guarantee and Domestic Capital Observatory that tracks African pension and insurance capital.", "Leading comparative case studies on power-sector financing gaps in Botswana and Ghana, with a replication method for other countries."] },
    { when: "Nov 2023 to present", role: "Senior Researcher, Energy Transition and Sustainable Value Chains", org: "German Institute of Development and Sustainability (IDOS), Bonn", now: true,
      points: ["Research on South Africa's Just Energy Transition, climate finance, green industrial policy and value chains, with country work in South Africa, Botswana, Zambia, Kenya and Uganda.", "Qualitative fieldwork including 13 key-informant interviews in Nairobi on electricity pricing and 17 expert interviews in Lusaka on critical minerals.", "Teaching in the IDOS postgraduate programme."] },
    { when: "Oct 2023 to present", role: "Non-Executive Director, Energy and Trade", org: "CRETEGI, Centre of Research in Energy, Trade and Green Industrialisation, Gaborone", now: true,
      points: ["Strategic oversight of research and advisory work on energy, trade and green industrialisation."] },
    { when: "Oct 2025 to Mar 2026", role: "Strategic and Technical Support Contributor", org: "Climate Compatible Growth (CCG), affiliate country projects",
      points: ["Technical coordination in Botswana, Uganda, Ghana, South Africa and Sierra Leone, and alignment of Long-Term Strategies with NDC processes."] },
    { when: "Jun 2025 to Nov 2025", role: "Just Energy Transition Expert", org: "OECD, Paris",
      points: ["Analysis of financing and capacity barriers facing clean MSMEs in South Africa's renewable energy and e-waste sectors, with policy inputs on de-risking and bankability."] },
    { when: "Sep 2024 to Jan 2025", role: "Just Energy Transition Expert", org: "IDDRI, Paris",
      points: ["Co-authored the IDDRI brief on financing South Africa's energy transition with Youba Sokona and Elisabeth Hege."] },
    { when: "Aug 2024 to Nov 2024", role: "Senior Data Expert, Hydrogen Auction Mechanism", org: "H2Global Foundation, Hamburg",
      points: ["Designed the data strategy and project-tracking dashboards for the hydrogen auction mechanism."] },
    { when: "Jan 2021 to Nov 2023", role: "Manager, Risk and Portfolio Management", org: "Arvato Financial Solutions (Bertelsmann), Verl",
      points: ["Portfolio and credit risk processes, monitoring and performance reporting in a regulated financial services setting."] }
  ],

  careerEarly: [
    { when: "2020", role: "Senior Policy Researcher, Energy and International Trade", org: "Public Policy in Africa Initiative, Yaoundé", points: ["Policy research on trade, food systems and sustainability; taught public policy for the Initiative from 2021 to 2023."] },
    { when: "2019", role: "Senior Associate, Global Transfer Pricing", org: "KPMG, Düsseldorf", points: [] },
    { when: "2017 to 2019", role: "Consultant, Tax and Legal Transfer Pricing", org: "PwC, Frankfurt am Main", points: [] },
    { when: "2017", role: "Postdoctoral Researcher, Climate and Energy Systems", org: "Potsdam Institute for Climate Impact Research (PIK)", points: [] },
    { when: "2013 to 2017", role: "Research and Teaching Assistant, International Trade", org: "Bielefeld University", points: ["Tutorials and seminars, and research on trade, FDI and growth."] },
    { when: "2014", role: "Intern, Empirical Macroeconomics", org: "Botswana Institute for Development Policy Analysis (BIDPA)", points: [] }
  ],

  publications: [
    // Energy transition and climate
    { y: 2027, area: "energy", a: "Tamasiga, P., Wabukala, B. M., Kagiri, C., Gitari, B. M., & Ouassou, E.", t: "Energy losses along the green hydrogen value chain: A systematic review and meta-analysis with implications for hard-to-abate sectors", v: "Applied Energy, 430, 129534" },
    { y: 2026, area: "energy", a: "Tamasiga, P., Wabukala, B. M., Gitari, B. M., Nthubu, B., Kasyoka, K., & Njobvu, C.", t: "From energy model outputs to policy uptake: Political economy-informed energy system modelling in developing countries", v: "Renewable and Sustainable Energy Transition" },
    { y: 2026, area: "energy", a: "Tamasiga, P., Onyeaka, H., Mogomotsi, G., & Mogomotsi, P.", t: "Urbanization and energy transition in developing countries: Examining the interplay of social cohesion and social innovation in facilitating low-carbon energy transitions", v: "Current Opinion in Environmental Sustainability" },
    { y: 2025, area: "energy", a: "Tamasiga, P., Onyeaka, H., Bakwena, M., Kayembe, B., Dzingai, V., Kgengwenyane, N., Babugura, A., & Ouassou, E.", t: "Sustainable futures: Aligning climate actions and socio-economic justice through the just energy transitions", v: "Energy Strategy Reviews" },
    { y: 2025, area: "energy", a: "Tamasiga, P., Onyeaka, H., & Ouassou, E.", t: "Energy transition effects on food security amidst climate change and progress toward sustainable development goals", v: "Energy and Climate Change" },
    { y: 2024, area: "energy", a: "Tamasiga, P., Onyeaka, H., Bakwena, M., & Ouassou, E. H.", t: "Pricing the future: Unveiling the effects of carbon pricing on socio-economic outcomes and energy poverty", v: "International Journal of Sustainable Energy" },
    { y: 2024, area: "energy", a: "Tamasiga, P., Mogomotsi, P. K., Onyeaka, H., & Mogomotsi, G. E. J.", t: "Amplifying climate resilience: Social protection, social cohesion, and social capital impact public support for climate change action", v: "Sustainable Environment" },
    { y: 2024, area: "energy", a: "Tamasiga, P., et al.", t: "Empowering communities beyond wires: Small-scale renewable energy microgrids and the impacts on energy poverty and socio-economic outcomes", v: "Energy Reports" },
    { y: 2024, area: "energy", a: "Onyeaka, H., Nwauzoma, U. M., Akinsemolu, A. A., Tamasiga, P., Duan, K., Al-Sharify, Z. T., & Siyanbola, K. F.", t: "The ripple effects of climate change on agricultural sustainability and food security in Africa", v: "Food and Energy Security" },
    { y: 2024, area: "energy", a: "Akinsemolu, A. A., Onyeaka, H. N., & Tamasiga, P.", t: "Climate-smart agriculture as a possible solution to mitigate climate change impact on food security in sub-Saharan Africa", v: "Food and Energy Security" },
    { y: 2023, area: "energy", a: "Tamasiga, P., Mfuni, H., Onyeaka, H., & Ouassou, E. H.", t: "Green industrial policy as an enabler of the transition to sustainability: Challenges, opportunities and policy implications for developing countries", v: "Environment, Development and Sustainability" },
    { y: 2022, area: "energy", a: "Tamasiga, P., Molala, M., Bakwena, M., Nkoutchou, H., & Onyeaka, H.", t: "Is Africa left behind in the global climate finance architecture? Redefining climate vulnerability and revamping the climate finance landscape, a comprehensive review", v: "Sustainability" },
    { y: 2022, area: "energy", a: "Tamasiga, P., Onyeaka, H., Akinsemolu, A., & Bakwena, M.", t: "The interrelationship between climate change, inequality, poverty and food security in Africa: A bibliometric review and content analysis approach", v: "Sustainability" },
    { y: 2021, area: "energy", a: "Tamasiga, P., Onyeaka, H., & Ouassou, E. H.", t: "Unlocking the green economy in African countries: An integrated framework of fintech as an enabler of the transition to sustainability", v: "Energies" },

    // Trade and value chains
    { y: 2024, area: "trade", a: "Tamasiga, P., et al.", t: "Carbon transparency in global supply chains: The mediating role of institutional and innovative capacity", v: "Energy Strategy Reviews" },
    { y: 2024, area: "trade", a: "Tamasiga, P., Onyeaka, H., Bakwena, M., & Ouassou, E. H.", t: "Beyond compliance: Evaluating the role of environmental, social and governance disclosures in enhancing firm value and performance", v: "SN Business & Economics" },
    { y: 2023, area: "trade", a: "Tamasiga, P., Onyeaka, H., Bakwena, M., Happonen, A., & Molala, M.", t: "Forecasting disruptions in global food value chains to tackle food insecurity: The role of AI and big data analytics, a bibliometric and scientometric analysis", v: "Journal of Agriculture and Food Research" },
    { y: 2019, area: "trade", wp: true, a: "Tamasiga, P., & Guta, A.", t: "A dynamic model of working effort, job separations in search equilibrium: Perspective of international trade with heterogeneous firms and workers", v: "Working paper, Bielefeld University" },
    { y: 2017, area: "trade", wp: true, a: "Tamasiga, P.", t: "Quantifying gains from trade and foreign direct investment with heterogeneous firms", v: "Working paper, Bielefeld University" },
    { y: 2016, area: "trade", wp: true, a: "Tamasiga, P.", t: "Optimal capital taxation of multinational firms in a dynamic model of endogenous productivity growth", v: "Working paper, Bielefeld University" },
    { y: 2014, area: "trade", wp: true, a: "Tamasiga, P., & Bondarev, A.", t: "Impact of exhaustible resources on opening for international trade: Hartwick's rule and taste for foreign goods", v: "Working Paper 2014/14, University of Basel" },

    // Food systems and health
    { y: 2025, area: "food", a: "Onyeaka, H., Akinsemolu, A., Miri, T., Nnaji, N. D., Duan, K., Pang, G., Tamasiga, P., & Chineye, U.", t: "Artificial intelligence in food systems: An innovative approach to minimizing food spoilage and food waste", v: "Journal of Agriculture and Food Research" },
    { y: 2024, area: "food", a: "Onyeaka, H., Siyanbola, K. F., Akinsemolu, A. A., Tamasiga, P., et al.", t: "Promoting equity and justice: Harnessing the right to food for Africa's food security", v: "Agriculture & Food Security" },
    { y: 2024, area: "food", a: "Ejiohuo, O., Onyeaka, H., Akinsemolu, A., Nwabor, O. F., Siyanbola, K. F., Tamasiga, P., & Al-Sharify, Z. T.", t: "Ensuring water purity: Mitigating environmental risks and safeguarding human health", v: "Water Biology and Security" },
    { y: 2024, area: "food", a: "Onyeaka, H., Akinsemolu, A., Miri, T., Tamasiga, P., et al.", t: "Advancing food security: The role of machine learning in pathogen detection", v: "Applied Food Research" },
    { y: 2024, area: "food", a: "Milovanova, N., Chukwugozie, D. C., David, K., Tamasiga, P., et al.", t: "Understanding food safety challenges through a gender and social lens in low- and middle-income countries", v: "JSFA Reports" },
    { y: 2023, area: "food", a: "Onyeaka, H., Tamasiga, P., Nwauzoma, U. M., Miri, T., Akinsemolu, A. A., et al.", t: "Using artificial intelligence to tackle food waste and enhance the circular economy: Maximising resource efficiency and minimising environmental impact", v: "Sustainability" },
    { y: 2023, area: "food", a: "Mazi, I. M., Onyeaka, H., Tamasiga, P., et al.", t: "Street vended foods in Nigeria: An analysis of the current state of affairs and the way forward", v: "Cogent Food and Agriculture" },
    { y: 2022, area: "food", a: "Tamasiga, P., Miri, T., Onyeaka, H., & Hart, A.", t: "Food waste and circular economy: Challenges and opportunities", v: "Sustainability" },
    { y: 2022, area: "food", a: "Tamasiga, P., Guta, A. T., Onyeaka, H., & Kalane, M. S.", t: "The impact of socio-economic indicators on COVID-19: An empirical multivariate analysis of sub-Saharan African countries", v: "Journal of Social and Economic Development" },
    { y: 2022, area: "food", a: "Onyeaka, H., Tamasiga, P., Nkoutchou, H., & Guta, A. T.", t: "Food insecurity and outcomes during COVID-19 pandemic in sub-Saharan Africa (SSA)", v: "Agriculture & Food Security" },

    // Under review or revision
    { y: "In progress", area: "review", a: "Tamasiga, P., Wabukala, B. M., Chapungu, L., et al.", t: "From weak links to binding constraints: Applying Kremer's O-ring theory to workers, skills and social protection in South Africa's Just Energy Transition", v: "Under revision" },
    { y: "In progress", area: "review", a: "Omukuti, J., Somavilla, L., Baker, L., Diemuodeke, O., Isah, A., Prempeh, S., Tamasiga, P., & Tunge, T.", t: "Debt, risk and power: The political economy of climate finance for energy transitions in Africa", v: "Energy and Climate Change, under review" },
    { y: "In progress", area: "review", a: "Tamasiga, P., Kamau, A. W., Gitari, B. M., & Wabukala, B. M.", t: "The ballot and the bill: Electricity pricing and inequality in Kenya from key-informant interviews and Afrobarometer data", v: "Under revision" }
  ],

  areas: {
    all: "All",
    energy: "Energy transition and climate",
    trade: "Trade and value chains",
    food: "Food systems and health",
    review: "Under review"
  },

  briefs: [
    { y: 2025, t: "Skills development and workforce transition in South Africa's just energy transition: An analysis of needs, policy gaps, and socioeconomic implications", s: "Tamasiga. Megatrends Afrika Policy Brief 39" },
    { y: 2025, t: "Financing South Africa's energy transition: Making the just aspects count more", s: "Tamasiga, Sokona and Hege. IDDRI" },
    { y: 2025, t: "Building domestic capacity: Localization strategies for South Africa's renewable energy sector", s: "Tamasiga and Mateane. Megatrends Afrika" },
    { y: 2025, t: "Africa's critical minerals for the energy transition: Strategies of external powers and African agency", s: "Matambo and Tamasiga. Megatrends Afrika" },
    { y: 2025, t: "From principle to obligation: ICJ's opinion on climate change and implications for African countries", s: "Tamasiga and Onyeaka. Megatrends Afrika" },
    { y: 2025, t: "Debating Trump 2.0 and implications for Africa: How the United States could trigger a global shake-up in climate finance", s: "Tamasiga. Megatrends Afrika" },
    { y: 2025, t: "Agricultural import bans in Botswana: Evaluating macroeconomic trade-offs and SACU revenue implications", s: "Tamasiga, Onyeaka, Wambu and Ouassou. Public Policy in Africa Initiative" },
    { y: 2024, t: "Challenges and opportunities for just energy transition partnerships in Africa", s: "Tamasiga. Megatrends Afrika Policy Brief 30" },
    { y: 2024, t: "Leaving no one behind: A policy blueprint for eradicating hunger in sub-Saharan Africa", s: "Onyeaka, Tchonkouang and Tamasiga. Public Policy in Africa Initiative" }
  ],

  engagement: [
    { t: "G20 Social Summit, Johannesburg, 2025", s: "Participant in the track on Inclusive Climate Justice, Just Transition and Energy Democracy, and contributor to negotiating the Summit Declaration." },
    { t: "National Treasury, South Africa, 2026", s: "Invited commentary on the Financial Sector Transition Plan White Paper, assessed against the Presidential Climate Commission's Just Transition Framework." },
    { t: "EADI and APRI virtual dialogue, 2026", s: "Moderated \u201CBridging the Gap: From Net-Zero Commitments to Inclusive Green Livelihoods for Young Africans\u201D." }
  ],

  talks: [
    { t: "Third AISESA Congress, Kampala, 2026", s: "Cluster 4 progress and the Energy Finance Observatory." },
    { t: "Africa in a Multipolar World, SWP Berlin, 2025", s: "Africa's critical minerals for the energy transition." },
    { t: "University of Cape Town, 2024", s: "Social protection, social cohesion and public support for climate action. Also given at the University of Botswana." },
    { t: "Earlier, 2014 to 2017", s: "Trade, FDI and exhaustible resources at Göttingen, Aarhus, Kiel, Amsterdam and the Kiel Institute for the World Economy." }
  ],

  chapters: [
    { t: "Global food value chains demand and supply dynamics and policy implications", s: "Tamasiga and Onyeaka (2026). In Global Food Value Chains, Springer Nature" },
    { t: "Trade agreements and global food value chains: WTO negotiations and mega-FTA impact", s: "Tamasiga, Mogomotsi, Mogomotsi and Ouassou (2026). In Global Food Value Chains, Springer Nature" },
    { t: "Food price shock transmission through SME exporting networks: A Bayesian GVAR approach", s: "Ouassou and Tamasiga (2026). In Global Food Value Chains, Springer Nature" },
    { t: "From extraction to industrial transformation: Africa's energy-mineral integration and international cooperation in a fragmented geoeconomic order", s: "Tamasiga (2025). Chapter 8 in Research Network Sustainable Global Supply Chains Annual Report 2025" }
  ],

  teaching: [
    { title: "Supervision and examination", items: [
      { b: "PhD co-supervisor, University of Johannesburg", s: "Repurposing a coal power plant for a just energy transition, 2025 to present" },
      { b: "PhD co-supervisor, Kabale University", s: "Doctoral candidates in energy and development" },
      { b: "External PhD examiner", s: "University of Johannesburg, including oral defence panels" },
      { b: "PhD proposal reviewer", s: "University of the Witwatersrand, 2026" }
    ]},
    { title: "Teaching", items: [
      { b: "IDOS Postgraduate Programme", s: "Energy transition, 2024 to present" },
      { b: "MSc Environmental Law, University of Vermont", s: "2024 to present" },
      { b: "MSc Mathematical Finance, University of Illinois Urbana-Champaign", s: "2024" },
      { b: "Public Policy in Africa Initiative", s: "Public policy, 2021 to 2023" },
      { b: "Bielefeld University", s: "International trade and international economics, 2013 to 2017" }
    ]},
    { title: "Editorial service", items: [
      { b: "Assistant Editor, Cogent Social Sciences", s: "Taylor and Francis, since August 2023" },
      { b: "Peer reviewer", s: "Energy Research & Social Science, Energy Strategy Reviews, Journal of Environmental Management, Environmental Science and Pollution Research, Sustainable Development, Energy Conversion and Management, Review of World Economics, Journal of Social and Economic Development" }
    ]}
  ],

  tools: [
    { k: "Energy and financial modelling", v: ["OSeMOSYS", "MUIO", "FlexTool", "MINFIN", "FINCORE", "FINTRACK", "CGE"] },
    { k: "Statistics and econometrics", v: ["R", "Stata", "EViews", "Python"] },
    { k: "Literature and text analysis", v: ["Biblioshiny", "VOSviewer"] },
    { k: "Data and databases", v: ["SQL", "Power BI", "Orbis", "Thomson Reuters", "RiskCalc"] },
    { k: "Writing and computation", v: ["LaTeX", "Mathematica"] }
  ],

  training: [
    { d: "Jul 2026", t: "Energy Modelling Platform (Global), ICTP Trieste" },
    { d: "Feb 2026", t: "Energy Modelling Platform for Africa, OSeMOSYS, University of Cape Town" },
    { d: "Oct 2025", t: "Financial modelling with MINFIN, FINTRACK and FINCORE, Climate Compatible Growth" },
    { d: "Oct 2025", t: "Energy and flexibility modelling (OSeMOSYS, FlexTool), Climate Compatible Growth" },
    { d: "Sep 2025", t: "Modelling, policy and political economy, Climate Compatible Growth" },
    { d: "Dec 2021", t: "Machine learning on TensorFlow, Bertelsmann Technology Scholarship" }
  ],

  education: [
    { when: "2013 to 2017", deg: "PhD in Economics", inst: "Bielefeld University, Germany", note: "Essays in International Trade, Multinational Firm Production and Economic Growth", g: "Magna cum laude" },
    { when: "2011 to 2013", deg: "MSc Mathematical Economics", inst: "Bielefeld University and Université Paris 1 Panthéon-Sorbonne", note: "Erasmus Mundus programme in Models and Methods of Quantitative Economics. Thesis on gains from trade in new trade models", g: "Grade 1.9" },
    { when: "2008 to 2011", deg: "BSc (Hons) Real Estate Management", inst: "Oxford Brookes University, United Kingdom", note: "Dissertation on mergers and acquisitions in the UK construction sector", g: "First Class Honours" },
    { when: "2006 to 2008", deg: "BSc Part I, Mathematics, Economics and Physics", inst: "University of Botswana", note: "", g: "4.8 out of 5.0" }
  ],

  awards: [
    { t: "Funded PhD position, Chair of International Trade", s: "Bielefeld University, 2013 to 2016" },
    { t: "Quantitative Economics Consortium Scholarship", s: "Paris 1 Panthéon-Sorbonne and Bielefeld, 2011 to 2013" },
    { t: "Overall Best Student, School of Built Environment", s: "Oxford Brookes University, 2008 to 2009" },
    { t: "Botswana Ministry of Education Scholarship", s: "Oxford Brookes University, 2008 to 2011" }
  ]
};
