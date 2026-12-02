// Past exam papers. Validate with: node tools/validate.mjs
const PAST_SETS = [
  {
    id: "aiims_2023",
    year: "AIIMS 2023",
    title: "AIIMS PSM – Nov 2023",
    exam: "AIIMS",
    tags: ["Epidemiology", "Biostatistics", "NHP"],
    questions: [
      {
        q: "In a study, 200 patients were followed for 1 year; 160 for 2 years; 80 for 3 years. The total person-years of observation is:",
        opts: ["560", "660", "760", "860"],
        ans: 2,
        exp: "Person-years = (200×1) + (160×2) + (80×3) = 200 + 320 + 240 = 760. Person-time combines number of subjects × time each was observed."
      },
      {
        q: "Which of the following is NOT a parameter of Swaroop's index (S-index)?",
        opts: ["Deaths above 50 years", "Deaths above 60 years", "Total deaths", "Proportion expressed as percentage"],
        ans: 1,
        exp: "Swaroop's index (Proportional Mortality Ratio for 50+ years) = (Deaths ≥50 years / Total deaths) × 100. It uses 50 years as the cutoff, NOT 60 years. Higher S-index = better health status of community."
      },
      {
        q: "Notifiable disease reporting in India falls under which Act?",
        opts: ["Epidemic Diseases Act 1897", "Indian Medical Council Act 1956", "Prevention of Food Adulteration Act", "Drugs & Cosmetics Act 1940"],
        ans: 0,
        exp: "The Epidemic Diseases Act 1897 (amended 2020) empowers state governments to take special measures for dangerous epidemic diseases and mandates notification. The Public Health (Prevention, Control & Management of Epidemics, Bio-terrorism & Disasters) Bill 2017 is proposed but not yet enacted."
      },
      {
        q: "The standardized mortality ratio (SMR) is used to compare mortality between populations while adjusting for:",
        opts: ["Sex differences only", "Age differences", "Socioeconomic status", "Geographic variation"],
        ans: 1,
        exp: "SMR = (Observed deaths / Expected deaths) × 100. It is used for indirect age standardization — adjusting for age differences when comparing mortality rates between two populations. SMR >100 = higher mortality than standard population."
      },
      {
        q: "In a 2×2 table for a cohort study: a=40, b=60, c=10, d=90. The Relative Risk is:",
        opts: ["2.0", "3.0", "4.0", "6.0"],
        ans: 2,
        exp: "RR = [a/(a+b)] / [c/(c+d)] = [40/100] / [10/100] = 0.40/0.10 = 4.0. Relative risk of 4 means exposed group has 4× the risk of disease compared to unexposed group."
      }
    ]
  },
  {
    id: "pgi_2023",
    year: "PGI 2023",
    title: "PGI Chandigarh – June 2023",
    exam: "PGI",
    tags: ["Nutrition", "MCH", "Environment"],
    questions: [
      {
        q: "Under the Integrated Child Development Scheme (ICDS), supplementary nutrition is provided to children aged:",
        opts: ["0–3 years only", "6 months – 6 years", "1–5 years", "3–6 years only"],
        ans: 1,
        exp: "ICDS supplementary nutrition target group: Children 6 months–6 years, Pregnant women, Lactating mothers. Children <6 months are exclusively breastfed. The 6 months – 6 years group is the key beneficiary for supplementary feeding."
      },
      {
        q: "Expanded Programme on Immunization (EPI) was launched in India in:",
        opts: ["1974", "1978", "1985", "1990"],
        ans: 1,
        exp: "WHO launched EPI globally in 1974. India launched EPI in 1978. It was expanded to Universal Immunization Programme (UIP) in 1985 to cover all districts. EPI initially covered DPT, OPV, BCG, Typhoid-cholera."
      },
      {
        q: "Phenylketonuria (PKU) neonatal screening uses which specimen?",
        opts: ["Urine sample", "Serum", "Dried blood spot (Guthrie card)", "CSF"],
        ans: 2,
        exp: "PKU screening uses the Guthrie test — a dried blood spot collected on filter paper (Guthrie card) by heel prick on day 2–5 of life. Elevated phenylalanine (>2 mg/dL) is positive. Early treatment with phenylalanine-restricted diet prevents intellectual disability."
      },
      {
        q: "The APGAR score is assessed at which time points after birth?",
        opts: ["1 and 3 minutes", "1 and 5 minutes", "2 and 5 minutes", "5 and 10 minutes"],
        ans: 1,
        exp: "APGAR score (Appearance, Pulse, Grimace, Activity, Respiration) is assessed at 1 minute and 5 minutes after birth. Score 7–10 = normal, 4–6 = mild asphyxia, 0–3 = severe asphyxia. If <7 at 5 min, reassess at 10 min."
      },
      {
        q: "Under Pradhan Mantri Surakshit Matritva Abhiyan (PMSMA), free ANC checkup is provided on:",
        opts: ["1st of every month", "9th of every month", "15th of every month", "Every Friday"],
        ans: 1,
        exp: "PMSMA (2016): Free, assured, comprehensive ANC on the 9th of every month to all pregnant women in their 2nd/3rd trimester at government health facilities. Specialist doctors examine and provide iron, calcium, TT, and other services."
      }
    ]
  },
  {
    id: "neet_pg_2023",
    year: "NEET PG 2023",
    title: "NEET PG PSM – 2023",
    exam: "NEET PG",
    tags: ["Biostatistics", "Social Medicine", "Programs"],
    questions: [
      {
        q: "In a normal distribution, what percentage of values fall within ±2 standard deviations of the mean?",
        opts: ["68.3%", "90%", "95.4%", "99.7%"],
        ans: 2,
        exp: "Normal distribution: ±1 SD = 68.27%, ±2 SD = 95.45% (~95%), ±3 SD = 99.73% (~99.7%). This is the empirical rule (68-95-99.7 rule). The ±1.96 SD gives exactly 95% — commonly used for confidence intervals."
      },
      {
        q: "Which non-parametric test is equivalent to the independent samples t-test?",
        opts: ["Wilcoxon signed-rank test", "Mann-Whitney U test", "Kruskal-Wallis test", "Friedman test"],
        ans: 1,
        exp: "Mann-Whitney U test = non-parametric alternative to independent samples t-test. Wilcoxon signed-rank = paired t-test alternative. Kruskal-Wallis = one-way ANOVA alternative. Friedman = repeated measures ANOVA alternative."
      },
      {
        q: "Ayushman Bharat – PM Jan Arogya Yojana (AB-PMJAY) provides health cover of how much per family per year?",
        opts: ["₹1 lakh", "₹3 lakhs", "₹5 lakhs", "₹10 lakhs"],
        ans: 2,
        exp: "AB-PMJAY (2018) provides health insurance cover of ₹5 lakhs per family per year for secondary and tertiary hospitalisation. It covers ~50 crore beneficiaries (bottom 40% of population). Cashless treatment at empanelled public and private hospitals."
      },
      {
        q: "The concept of 'One Health' integrates health of:",
        opts: ["Humans and animals only", "Humans, animals and environment", "Humans and environment only", "Animals and plants only"],
        ans: 1,
        exp: "'One Health' approach recognizes the interconnection between human health, animal health, and environmental/ecosystem health. It is especially relevant for zoonotic diseases, antimicrobial resistance, food safety, and emerging infections like COVID-19, Ebola, H5N1."
      },
      {
        q: "Case fatality rate (CFR) measures:",
        opts: ["Deaths per 1000 population", "Proportion of diagnosed disease cases who die", "Deaths per 1000 live births", "Annual death rate from a disease"],
        ans: 1,
        exp: "CFR = (Deaths from a disease / Cases of that disease) × 100. It measures the SEVERITY/lethality of a disease — the proportion of diagnosed cases that result in death. High CFR = more lethal disease. Different from mortality rate (deaths per population)."
      }
    ]
  },
  {
    id: "aiims_2022",
    year: "AIIMS 2022",
    title: "AIIMS PSM – May 2022",
    exam: "AIIMS",
    tags: ["Epidemiology", "Vaccines", "Water"],
    questions: [
      {
        q: "Which of the following vaccines is contraindicated in HIV-positive patients?",
        opts: ["Hepatitis B vaccine", "Influenza (inactivated)", "BCG vaccine", "Pneumococcal vaccine"],
        ans: 2,
        exp: "BCG (live attenuated) is contraindicated in symptomatic HIV/AIDS because of risk of disseminated BCG disease. Other live vaccines (OPV, MMR, yellow fever) are also generally contraindicated in severe immunodeficiency. Inactivated vaccines (Hep B, flu, pneumococcal) are safe and recommended."
      },
      {
        q: "The 'demographic transition' refers to the shift from:",
        opts: ["High birth rate & low death rate to low birth rate & high death rate", "High birth rate & high death rate to low birth rate & low death rate", "Low fertility to high fertility", "Rural to urban population"],
        ans: 1,
        exp: "Demographic transition theory (Thompson 1929): Stage 1 = High BR + High DR. Stage 2 = High BR + Falling DR (population explosion). Stage 3 = Falling BR + Low DR. Stage 4 = Low BR + Low DR (stable population). India is in Stage 3."
      },
      {
        q: "DALY (Disability-Adjusted Life Year) is the sum of:",
        opts: ["YLL + YLD", "YLL – YLD", "QALY + YLL", "Life expectancy – Healthy life years"],
        ans: 0,
        exp: "DALY = YLL (Years of Life Lost due to premature mortality) + YLD (Years Lived with Disability). One DALY = one year of healthy life lost. Used by WHO/World Bank to measure burden of disease globally. QALY (Quality-Adjusted Life Year) is a separate measure used in health economics."
      },
      {
        q: "Chlorination of water is ineffective against:",
        opts: ["Vibrio cholerae", "Salmonella typhi", "Cryptosporidium parvum oocysts", "Hepatitis A virus"],
        ans: 2,
        exp: "Cryptosporidium parvum oocysts are highly resistant to chlorination at standard doses used in water treatment. They require UV disinfection or filtration. This is a major concern in immunocompromised patients. Regular chlorination effectively kills bacteria and most viruses."
      },
      {
        q: "Bradford Hill's criterion of 'Biological Plausibility' means:",
        opts: ["Association is statistically significant", "The association makes biological sense", "Association is consistent across studies", "Higher exposure leads to higher disease"],
        ans: 1,
        exp: "Bradford Hill (1965) criteria for causation include: Strength, Consistency, Specificity, Temporality, Biological gradient (dose-response), Plausibility (association makes biological sense), Coherence, Experiment, Analogy. Temporality is the ONLY essential criterion."
      }
    ]
  },
  {
    id: "neet_pg_2022",
    year: "NEET PG 2022",
    title: "NEET PG PSM – 2022",
    exam: "NEET PG",
    tags: ["Nutrition", "MCH", "Biostatistics"],
    questions: [
      {
        q: "According to WHO, a child is classified as severely stunted if Height-for-Age Z-score is:",
        opts: ["Below –1 SD", "Below –2 SD", "Below –3 SD", "Below –4 SD"],
        ans: 2,
        exp: "WHO Z-score classification: HAZ < –2 SD = Stunted (moderate+severe). HAZ < –3 SD = Severely stunted. Similarly: WAZ < –3 = Severely underweight. MUAC < 11.5 cm = SAM. Stunting reflects chronic malnutrition; wasting reflects acute malnutrition."
      },
      {
        q: "The P-value in hypothesis testing represents:",
        opts: ["Probability that the null hypothesis is true", "Probability of observed (or more extreme) results if null hypothesis is true", "Type I error rate", "Power of the study"],
        ans: 1,
        exp: "P-value = probability of obtaining results as extreme as (or more extreme than) observed, ASSUMING the null hypothesis is true. P < 0.05 → reject H₀ (statistically significant). P-value is NOT the probability that H₀ is true, nor the probability of Type I error (that's α, which is set before the study)."
      },
      {
        q: "Kangaroo Mother Care (KMC) is recommended for newborns with birth weight:",
        opts: ["< 3000 g", "< 2500 g", "< 2000 g or premature", "< 1500 g only"],
        ans: 2,
        exp: "KMC = continuous skin-to-skin contact between mother and low-birth-weight/premature newborn + exclusive breastfeeding + early discharge. WHO recommends KMC for all newborns <2000 g or premature. Reduces mortality, hypothermia, infections, and improves breastfeeding."
      },
      {
        q: "The Sustainable Development Goal (SDG) target for ending preventable deaths of newborns is NMR below:",
        opts: ["10 per 1000 live births", "12 per 1000 live births", "15 per 1000 live births", "20 per 1000 live births"],
        ans: 1,
        exp: "SDG 3.2 targets by 2030: NMR (Neonatal Mortality Rate) ≤ 12 per 1000 live births, and U5MR ≤ 25 per 1000 live births. India's current NMR ≈ 20 (SRS 2020). The NHP 2017 target is NMR < 16 by 2025."
      },
      {
        q: "Intermittent Preventive Treatment in Pregnancy (IPTp) uses which drug?",
        opts: ["Chloroquine", "Sulfadoxine-pyrimethamine (SP)", "Primaquine", "Artesunate"],
        ans: 1,
        exp: "WHO recommends IPTp with Sulfadoxine-Pyrimethamine (SP/Fansidar) for prevention of malaria in pregnancy in high-transmission areas. Given at each ANC visit (minimum 3 doses) after 1st trimester. Reduces maternal anemia, low birth weight, and placental malaria."
      }
    ]
  },
  {
    id: "pgi_2022",
    year: "PGI 2022",
    title: "PGI Chandigarh – Nov 2022",
    exam: "PGI",
    tags: ["Community Medicine", "Statistics", "Environment"],
    questions: [
      {
        q: "The number needed to treat (NNT) is calculated as:",
        opts: ["1 / Relative Risk", "1 / Absolute Risk Reduction (ARR)", "Relative Risk – 1", "1 / Odds Ratio"],
        ans: 1,
        exp: "NNT = 1 / ARR (Absolute Risk Reduction). ARR = Risk in control – Risk in treatment group. NNT tells you how many patients must be treated to prevent one additional adverse outcome. Lower NNT = more effective treatment. NNT of 1 = every treated patient benefits."
      },
      {
        q: "Hard water causes which of the following problems?",
        opts: ["Fluorosis", "Methemoglobinemia", "Scum formation and increased soap consumption", "Arsenicosis"],
        ans: 2,
        exp: "Hard water contains excess calcium and magnesium salts. Problems: forms scum with soap (calcium/magnesium stearate), increases soap consumption, scale formation in pipes/boilers. Softening methods: boiling, lime-soda process, base-exchange (zeolite). Fluorosis = excess fluoride; methemoglobinemia = excess nitrates."
      },
      {
        q: "Passive surveillance of diseases relies on:",
        opts: ["Active case finding by health workers", "Routine reporting from health facilities", "Community surveys", "Sentinel surveillance sites"],
        ans: 1,
        exp: "Passive surveillance = routine, ongoing reporting from health facilities (hospitals, clinics) without active case searching. Active surveillance = health workers actively search for cases (more complete but expensive). Sentinel surveillance uses selected sites to monitor specific conditions."
      },
      {
        q: "The 'Healthy Worker Effect' is a bias commonly seen in:",
        opts: ["Case-control studies", "Cross-sectional studies", "Occupational cohort studies", "RCTs"],
        ans: 2,
        exp: "Healthy Worker Effect: Workers in occupational studies appear healthier than general population because very sick/disabled people are typically not employed. This leads to underestimation of occupational health risks. It's a form of selection bias common in occupational cohort studies."
      },
      {
        q: "Which organization publishes the International Classification of Diseases (ICD)?",
        opts: ["UNICEF", "World Health Organization (WHO)", "World Bank", "CDC Atlanta"],
        ans: 1,
        exp: "ICD (International Classification of Diseases) is published by WHO. Current version: ICD-11 (2022). Used globally for mortality statistics, morbidity coding, health information systems. ICD-10 is still widely used in many countries including India."
      }
    ]
  }
];
