(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const form = $("scenarioForm");
  const results = $("results");
  let currentSummary = "";

  const profiles = {
    "India": {
      lens: "a large and diverse country balancing fast-growing cities, opportunity, inclusion and climate resilience",
      priorities: ["urban services and housing", "affordable public transport", "reliable clean electricity", "skills and digital access"],
      tensions: ["extreme heat and water stress", "uneven access between regions", "jobs and skills changing with technology"],
      city: "Local outcomes will vary greatly between metros, smaller cities and rural districts."
    },
    "Japan": {
      lens: "an advanced, highly urbanised society responding to demographic change and energy-security needs",
      priorities: ["age-friendly communities", "automation and robotics", "disaster-resilient infrastructure", "low-carbon power and buildings"],
      tensions: ["an ageing population and workforce constraints", "energy imports and system resilience", "earthquake and climate-related risks"],
      city: "Local outcomes will depend on regional population patterns, infrastructure and disaster planning."
    },
    "United States": {
      lens: "a large economy where future pathways may differ substantially across states, cities and communities",
      priorities: ["electricity-grid modernisation", "advanced research and AI adoption", "transport and housing choices", "health and workforce adaptation"],
      tensions: ["regional inequality and affordability", "extreme weather and infrastructure exposure", "technology governance and job transitions"],
      city: "A city-level outcome will depend on local policy, investment, geography and access to services."
    },
    "China": {
      lens: "a major industrial and urban economy navigating technological change, energy transition and demographic shifts",
      priorities: ["advanced manufacturing", "electrified transport", "urban redevelopment", "energy storage and clean power"],
      tensions: ["demographic change", "regional economic differences", "energy-system and environmental pressures"],
      city: "Different regions may follow different paths depending on industry, population and local policy."
    },
    "United Kingdom": {
      lens: "a mature, service-oriented economy facing choices around infrastructure renewal, energy and productivity",
      priorities: ["building efficiency and home upgrades", "clean electricity and storage", "public transport and rail", "digital public services"],
      tensions: ["housing affordability", "ageing infrastructure", "regional productivity gaps and climate adaptation"],
      city: "Local outcomes will depend on transport links, housing supply, regional investment and planning."
    },
    "United Arab Emirates": {
      lens: "a highly urbanised, climate-exposed economy investing in diversification, technology and infrastructure",
      priorities: ["solar power and flexible grids", "water efficiency and desalination", "heat-aware urban design", "digital services and economic diversification"],
      tensions: ["extreme heat and cooling demand", "water and food-system resilience", "economic transition and resource use"],
      city: "Local outcomes will depend on water, energy, heat-management and development choices."
    },
    "Germany": {
      lens: "an industrial economy navigating energy transition, manufacturing change and demographic pressures",
      priorities: ["industrial electrification", "renewable power and grid upgrades", "rail and urban mobility", "technical education and reskilling"],
      tensions: ["industrial competitiveness", "ageing workforce", "energy affordability and infrastructure delivery"],
      city: "Local outcomes will vary with industrial mix, transport and municipal investment."
    },
    "Brazil": {
      lens: "a large and biodiverse country where urban development, land use and clean energy intersect",
      priorities: ["clean electricity and storage", "urban mobility and housing", "forest and ecosystem protection", "climate-smart agriculture"],
      tensions: ["deforestation and ecosystem pressure", "urban inequality", "flood, drought and heat risks"],
      city: "Local outcomes will depend on land use, public services, local economies and climate exposure."
    },
    "Canada": {
      lens: "a geographically vast country balancing resource development, clean energy, housing and climate adaptation",
      priorities: ["clean electricity and transmission", "housing and urban growth", "critical-mineral supply chains", "northern and remote-community connectivity"],
      tensions: ["wildfire and climate risks", "housing affordability", "long-distance infrastructure needs"],
      city: "Local outcomes will depend on regional climate, energy systems, housing and infrastructure."
    },
    "Australia": {
      lens: "a highly urbanised country managing climate exposure, resource transitions and long-distance connectivity",
      priorities: ["renewable power and storage", "water-sensitive city planning", "electric transport", "regional connectivity and skills"],
      tensions: ["heat, drought and bushfire exposure", "housing affordability", "grid reliability and regional distance"],
      city: "Local outcomes will depend on climate exposure, water, housing and local energy infrastructure."
    },
    "France": {
      lens: "a diversified economy weighing low-carbon infrastructure, public services and industrial competitiveness",
      priorities: ["low-carbon electricity and grids", "rail and urban mobility", "building renovation", "research and digital skills"],
      tensions: ["regional inequality", "ageing infrastructure", "climate adaptation and energy affordability"],
      city: "Local outcomes will vary with local transport, housing, energy and regional development choices."
    }
  };

  const sources = [
    { name: "UN — World Population Prospects", topic: "Population and demographic change", url: "https://population.un.org/wpp/" },
    { name: "IEA — World Energy Outlook", topic: "Energy pathways and scenarios", url: "https://www.iea.org/reports/world-energy-outlook-2025" },
    { name: "IPCC — Sixth Assessment Synthesis", topic: "Climate science and risk", url: "https://www.ipcc.ch/report/ar6/syr/" },
    { name: "World Bank — Climate Knowledge Portal", topic: "Country climate data and risks", url: "https://climateknowledgeportal.worldbank.org/" },
    { name: "UNESCO — Futures of Education", topic: "Education systems and change", url: "https://www.unesco.org/en/futures-education" },
    { name: "UN-Habitat — World Cities Report", topic: "Urbanisation and cities", url: "https://unhabitat.org/wcr/" },
    { name: "OECD — AI Policy Observatory", topic: "AI policy and governance", url: "https://oecd.ai/" }
  ];

  const topicBlueprints = [
    { icon: "⌂", title: "Cities & infrastructure", tag: "BUILT ENVIRONMENT", field: "cities", angle: "If planning and investment keep pace, cities may put more emphasis on connected public services, efficient buildings and climate-aware design." },
    { icon: "↗", title: "Transport & mobility", tag: "HOW WE MOVE", field: "transport", angle: "A possible pathway includes more electric mobility, improved public transport and better links between homes, work and services; speed will depend on cost and infrastructure." },
    { icon: "ϟ", title: "Energy transition", tag: "POWERING TOMORROW", field: "energy", angle: "Clean generation, storage, stronger grids and efficiency could become more important. Reliability, affordability and project delivery remain key uncertainties." },
    { icon: "▤", title: "Education & skills", tag: "PEOPLE & LEARNING", field: "education", angle: "Learning may become more flexible and digitally supported, while teachers, practical skills and fair access remain essential." },
    { icon: "✳", title: "AI & technology", tag: "DIGITAL FRONTIER", field: "technology", angle: "AI and automation may reshape some services and jobs. Outcomes will depend on safety, governance, skills and whether benefits are widely shared." },
    { icon: "◌", title: "Climate resilience", tag: "PLANET & ADAPTATION", field: "climate", angle: "Adaptation may become a larger part of planning through heat, flood and water management. Local climate risks need location-specific evidence." }
  ];

  function pickByHorizon(year, near, medium, far, deep) {
    if (year <= 2030) return near;
    if (year <= 2040) return medium;
    if (year <= 2050) return far;
    return deep;
  }

  function topicDescription(topic, profile, year, city) {
    const horizonPhrase = pickByHorizon(year,
      "Early changes may focus on pilots, upgrades and gradual adoption.",
      "Wider adoption is possible, but it will depend on investment and policy choices.",
      "Deeper system changes are possible, though uncertainty is higher over this time span.",
      "Many pathways are possible by this far-off horizon; this is a high-uncertainty thought experiment.");
    const cityPhrase = city ? ` For ${city}, this is a prompt to investigate local plans and conditions, not a claim about a confirmed project.` : "";
    return `${topic.angle} ${horizonPhrase} In this country's context, relevant priorities include ${profile.priorities.join(", ")}.${cityPhrase}`;
  }

  function buildScenario(year, country, city) {
    const profile = profiles[country] || profiles.India;
    const currentYear = 2026;
    const delta = Math.max(0, Number(year) - currentYear);
    const place = city ? `${city}, ${country}` : country;
    const horizon = pickByHorizon(year, "Near-term view", "Mid-term view", "Long-range view", "Deep-future thought experiment");
    const summary = `A possible ${year} pathway for ${place} is one where ${profile.priorities[0]}, ${profile.priorities[1]} and ${profile.priorities[2]} receive sustained attention. Progress is not automatic: choices about investment, governance, affordability and access will shape who benefits. The main pressure points include ${profile.tensions.join(", ")}.`;

    $("resultTitle").textContent = `${place} in ${year}`;
    $("resultSubtitle").textContent = `${horizon} · ${delta} years from 2026`;
    $("overviewText").textContent = `Imagine ${profile.lens}. ${summary} ${profile.city}`;
    $("horizonLabel").textContent = `${delta} years`;

    const grid = $("topicGrid");
    grid.replaceChildren();
    topicBlueprints.forEach((topic, index) => {
      const article = document.createElement("article");
      article.className = "topic-card";
      article.style.setProperty("--glow", index % 2 ? "rgba(86,203,211,.12)" : "rgba(131,115,232,.13)");
      const top = document.createElement("div");
      top.className = "topic-card-top";
      const icon = document.createElement("span"); icon.className = "topic-icon"; icon.textContent = topic.icon;
      const tag = document.createElement("span"); tag.className = "topic-tag"; tag.textContent = topic.tag;
      top.append(icon, tag);
      const heading = document.createElement("h4"); heading.textContent = topic.title;
      const paragraph = document.createElement("p"); paragraph.textContent = topicDescription(topic, profile, Number(year), city);
      const footer = document.createElement("div"); footer.className = "topic-footer";
      const note = document.createElement("span"); note.textContent = "Scenario pathway";
      const status = document.createElement("b"); status.textContent = Number(year) >= 2050 ? "HIGH UNCERTAINTY" : "CONDITIONAL";
      footer.append(note, status);
      article.append(top, heading, paragraph, footer);
      grid.append(article);
    });

    const assumptions = [
      `This pathway assumes that decision-makers continue investing in ${profile.priorities.join(", ")}.`,
      `It assumes that institutions can respond to pressures including ${profile.tensions.join(", ")}.`,
      "It does not assume that every technology becomes cheap, available or widely adopted.",
      "It does not account for every possible conflict, discovery, policy reversal, economic shock or natural event.",
      city ? `The city/region label (${city}) is used as a local lens only; no live municipal data was checked.` : "No city-level or state-level dataset was checked for this result.",
      "The further away the selected year, the wider the range of plausible outcomes."
    ];
    const list = $("assumptionsList"); list.replaceChildren();
    assumptions.forEach((item) => { const li = document.createElement("li"); li.textContent = item; list.append(li); });

    const sourceList = $("sourceList"); sourceList.replaceChildren();
    sources.forEach((source) => {
      const link = document.createElement("a"); link.className = "source-link"; link.href = source.url; link.target = "_blank"; link.rel = "noopener noreferrer";
      const left = document.createElement("span"); left.textContent = `${source.name} — ${source.topic}`;
      const right = document.createElement("span"); right.textContent = "↗";
      link.append(left, right); sourceList.append(link);
    });

    currentSummary = `${place} in ${year}\n${horizon}\n\nPOSSIBLE SCENARIO (NOT A PREDICTION)\n${summary}\n\nKey pressures: ${profile.tensions.join("; ")}\n\nEvidence note: SQOT 2.0 uses a rule-based illustrative template. It does not fetch live data or call an AI model. Check the linked original research sources before treating any claim as evidence.`;
    results.hidden = false;
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const year = Number($("year").value);
    const country = $("country").value;
    const city = $("city").value.trim().replace(/[<>]/g, "");
    if (![2030, 2040, 2050, 2100].includes(year) || !profiles[country]) return;
    buildScenario(year, country, city);
  });

  $("copyBtn").addEventListener("click", async () => {
    if (!currentSummary) return;
    const button = $("copyBtn");
    try {
      await navigator.clipboard.writeText(currentSummary);
      button.innerHTML = "✓ <span>Copied</span>";
      setTimeout(() => { button.innerHTML = "⧉ <span>Copy summary</span>"; }, 1800);
    } catch (error) {
      button.innerHTML = "! <span>Copy unavailable</span>";
      setTimeout(() => { button.innerHTML = "⧉ <span>Copy summary</span>"; }, 2200);
    }
  });

  $("printBtn").addEventListener("click", () => window.print());
})();
