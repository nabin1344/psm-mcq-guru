// Unit-wise question bank. Validate with: node tools/validate.mjs
const UNITS = [
  {
    id: 1,
    name: "History of Medicine",
    emoji: "📜",
    color: "amber",
    questions: [
      {
        q: "Samuel Hahneman is referred to as Founding Father of:",
        opts: ["Ayurveda", "Allopathy", "Homeopathy", "Yoga"],
        ans: 2,
        exp: "Samuel Hahnemann (from Germany) is the founding father of Homeopathy. The system is based on the principle 'similia similibus curenter', meaning symptoms are treated with small amounts of a drug that produces similar symptoms in healthy people."
      },
      {
        q: "Match the following authors and their books: A. Sushruta, B. Avicenna, C. Hippocrates; I-Airs, Water and Places, II-Sushruta Samhita, III-Canon of Medicine",
        opts: ["A-III, B-I, C-II", "A-III, B-II, C-I", "A-II, B-I, C-III", "A-II, B-III, C-I"],
        ans: 3,
        exp: "Sushruta wrote 'Sushruta Samhita'. Avicenna wrote 'The Canon of Medicine' and 'The Book on Healing'. Hippocrates wrote 'Air, Water and Places'."
      },
      {
        q: "Who is known as ‘First True Epidemiologist’ in history of medicine?",
        opts: ["John Snow", "Hippocrates", "James Lind", "Joseph Lister"],
        ans: 1,
        exp: "Hippocrates is regarded as the Father of Medicine and the First True Epidemiologist. He wrote the seminal book 'Air, Water and Places' and was the first to reject supernatural causes for illness."
      },
      {
        q: "Match the following: A. Sushruta, B. Dhanvantari, C. Hippocrates, D. Cholera; I-Hindu God of Medicine, II-Father of Public Health, III-Father of Medicine, IV-Father of Indian Surgery",
        opts: ["A-III, B-IV, C-II, D-I", "A-IV, B-III, C-II, D-I", "A-IV, B-I, C-III, D-II", "A-I, B-IV, C-II, D-III"],
        ans: 2,
        exp: "Sushruta is the Father of Indian Surgery. Dhanvantari is the Hindu God of Medicine. Hippocrates is the Father of Medicine. Uniquely, the 'Father of Public Health' is the disease Cholera."
      },
      {
        q: "Sushruta Samhita was translated by:",
        opts: ["Galen", "Celsus", "Harnel", "Charak", "Hessler"],
        ans: 4,
        exp: "The 'Sushruta Samhita' was translated by Hessler."
      },
      {
        q: "Father of Indian Surgery is:",
        opts: ["Dhanvantari", "Charaka", "Susruta", "Atreya"],
        ans: 2,
        exp: "Sushruta (Susruta) is regarded as the Father of Indian Surgery and also the Father of Plastic and Cosmetic Surgery."
      },
      {
        q: "Cradle of civilization is:",
        opts: ["Mesopotamia", "Haddapa", "Mohenjodaro", "Sindhu ghati"],
        ans: 0,
        exp: "Mesopotamia is historically referred to as the cradle of civilization."
      },
      {
        q: "Match the following: A. Pattenkoffer, B. Louis Pasteur, C. Aristotle; I-Spontaneous Generation Theory, II-Germ Theory of Disease, III-Multifactorial Causation of Disease",
        opts: ["A-III, B-I, C-II", "A-III, B-II, C-I", "A-II, B-I, C-III", "A-II, B-III, C-I"],
        ans: 1,
        exp: "Louis Pasteur proposed the Germ Theory of Disease. Pattenkoffer proposed the Multifactorial Causation of Disease. Aristotle is associated with the Spontaneous Generation Theory."
      },
      {
        q: "Match the following Pioneers of Preventive Medicine and their achievements: A. Edward Jenner, B. James Lind, C. Walter Reed; I-Transmission of Yellow Fever, II-Vaccination against Smallpox, III-Prevention of Scurvy",
        opts: ["A-III, B-I, C-II", "A-III, B-II, C-I", "A-II, B-I, C-III", "A-II, B-III, C-I"],
        ans: 3,
        exp: "Edward Jenner discovered the smallpox vaccine. James Lind discovered that citrus fruits prevent scurvy. Walter Reed is known for his work on the transmission of yellow fever."
      },
      {
        q: "Which of the following is known as “Father of Public Health”?",
        opts: ["Tuberculosis", "Cholera", "John Snow", "Louis Pasteur"],
        ans: 1,
        exp: "The 'Father of Public Health' is uniquely considered to be the disease Cholera, rather than a person. This is due to the historical impact of cholera in initiating international health cooperation."
      },
      {
        q: "Smallpox vaccine was introduced by:",
        opts: ["Paul Ehrlich", "Robert Koch", "Louis Pasteur", "Edward Jenner"],
        ans: 3,
        exp: "Smallpox vaccine was discovered by Edward Jenner in 1796. It was the first vaccine discovered and Smallpox remains the only human disease to be officially eradicated."
      },
      {
        q: "Malarial parasite was discovered by:",
        opts: ["Robert Koch", "Louis Pasteur", "Charles Alphonse Laveran", "Ronald Ross"],
        ans: 2,
        exp: "Charles Alphonse Laveran is credited with the discovery of the malarial parasite in 1880. Sir Ronald Ross is credited with discovering its life cycle in the Anopheles mosquito."
      },
      {
        q: "Smallpox vaccine was invented by:",
        opts: ["Louis Pasteur", "Edward Jenner", "Paul Eugene", "John Snow"],
        ans: 1,
        exp: "Edward Jenner invented the Smallpox vaccine in 1796."
      },
      {
        q: "James Lind is related to the discovery of:",
        opts: ["Prevention of scurvy", "Cause of scurvy", "Pathogenesis of scurvy", "All"],
        ans: 0,
        exp: "James Lind discovered that citrus fruits can prevent and cure scurvy, which was later found to be due to Vitamin C deficiency."
      },
      {
        q: "Theory of web of causation was given by:",
        opts: ["McMohan and Pugh", "Pettenkoffer", "John snow", "Louis Pasteur"],
        ans: 0,
        exp: "The 'Web of Causation' model, emphasizing the multi-causal nature of disease, was proposed by McMohan and Pugh."
      },
      {
        q: "Who discovered the transmission of malaria by Anopheline mosquitoes?",
        opts: ["Ronald Ross", "Laveran", "Muller", "Pampana"],
        ans: 0,
        exp: "Sir Ronald Ross is credited with discovering the life cycle of Plasmodium and its transmission by the Anopheline mosquito."
      },
      {
        q: "Smallpox vaccine was invented by:",
        opts: ["Edward Jenner", "Ronald Ross", "Luis Pasteur", "Cross over study"],
        ans: 0,
        exp: "The Smallpox vaccine was invented by Edward Jenner."
      },
      {
        q: "Elimination of following diseases in India is on the anvil except:",
        opts: ["Yaws", "Leprosy", "Malaria", "Kala Azar"],
        ans: 2,
        exp: "India has eliminated Guinea Worm (2000), Leprosy (2005), and Yaws (2006). Malaria remains a major public health challenge with significant annual cases."
      },
      {
        q: "Yoga is considered a part of Modern medicine. It will be a part of:",
        opts: ["Physiotherapy", "Preventive medicine", "Therapeutic medicine", "Caloric upsurper"],
        ans: 1,
        exp: "Yoga, as part of the AYUSH system, is integrated into modern medicine primarily as a tool for preventive medicine."
      },
      {
        q: "The lawyer who designed the Public Health Act 1848 was:",
        opts: ["John Snow", "Edwin Chadwick", "Joseph Lister", "William Farr"],
        ans: 1,
        exp: "Edwin Chadwick, a lawyer, was the key figure behind the Public Health Act of 1848 in Great Britain."
      },
      {
        q: "James Lind is known for:",
        opts: ["Germ theory of disease", "Multifactorial causation of disease", "Prevention of scurvy by citrus fruits", "Web of causation"],
        ans: 2,
        exp: "James Lind is famous for demonstrating the prevention of scurvy using citrus fruits."
      },
      {
        q: "Edward Jenner died in:",
        opts: ["1749", "1775", "1823", "1920"],
        ans: 2,
        exp: "Edward Jenner, the discoverer of the Smallpox vaccine, died in 1823."
      },
      {
        q: "Socialized medicine is:",
        opts: ["Health care at people’s expense", "Charitable care at government expense", "Free medical care at government expense, regulated by professional groups", "Integration of social medicine with health care"],
        ans: 2,
        exp: "Socialized medicine involves medical services and professional education provided by the State but operated/regulated by professional groups rather than the government directly."
      },
      {
        q: "All of the following are true about Socialized medicine except:",
        opts: ["Ensures social equity - universal coverage", "Reduces competition among practitioners", "Use state funds for free medicine", "Increase utilization of health facilities"],
        ans: 3,
        exp: "While socialized medicine promotes equity and reduces competition, it cannot guarantee increased utilization alone; this requires community participation and other factors."
      },
      {
        q: "‘Secret of national health lies in the homes of people’ statement by:",
        opts: ["Indira Gandhi", "Abraham Lincoln", "Joseph Bhore", "Florence Nightingale"],
        ans: 3,
        exp: "This famous statement is attributed to Florence Nightingale."
      },
      {
        q: "First bacterium discovered as cause of a disease was:",
        opts: ["TB bacillus", "Leprosy bacillus", "Anthrax bacillus", "Plague bacillus"],
        ans: 2,
        exp: "The Anthrax bacillus was the first bacterium definitively linked as the cause of a specific disease."
      },
      {
        q: "Quarantine was first applied for:",
        opts: ["HIV/AIDS", "Tuberculosis", "Leprosy", "Plague"],
        ans: 3,
        exp: "Quarantine was originally introduced in the 14th century as a measure to prevent the spread of the Plague."
      },
      {
        q: "Match the following: A. Edward Jenner, B. Louis Pasteur, C. Albert Calmette and Camille Guérin, D. Pierre Lépine; I- Rabies and Anthrax, II- Small pox, III- Poliomyelitis, IV- Tuberculosis",
        opts: ["A-II, B-I, C-IV, D-III", "A-II, B-III, C-IV, D-I", "A-IV, B-I, C-III, D-II", "A-I, B-IV, C-II, D-III"],
        ans: 0,
        exp: "Edward Jenner (Smallpox), Louis Pasteur (Rabies/Anthrax), Calmette/Guérin (BCG for TB), and Pierre Lépine (Polio) are matched pioneers."
      },
      {
        q: "WHO declared that smallpox has been eradicated in:",
        opts: ["May 1978", "September 1984", "May 1980", "July 1987"],
        ans: 2,
        exp: "WHO officially declared the global eradication of Smallpox on May 8, 1980."
      },
      {
        q: "Which of the following diseases is known as “Barometer of Social Welfare”?",
        opts: ["Tuberculosis", "Cholera", "Leprosy", "Malaria"],
        ans: 0,
        exp: "Tuberculosis is often called the 'Barometer of Social Welfare' because its prevalence reflects the socio-economic conditions and living standards of a population."
      },
      {
        q: "Breast Feeding Week is celebrated on:",
        opts: ["1st week of March", "1st week of July", "1st week of August", "1st December"],
        ans: 2,
        exp: "World Breast Feeding Week is celebrated annually during the first week of August."
      },
      {
        q: "Black death is:",
        opts: ["Plague", "Dengue", "Tuberculosis", "Cholera"],
        ans: 0,
        exp: "Plague is historically referred to as the 'Black Death'."
      },
      {
        q: "World Health Day is celebrated on:",
        opts: ["1st December", "31st May", "7th April", "8th May"],
        ans: 2,
        exp: "World Health Day is celebrated on April 7th every year, commemorating the date the WHO constitution came into force in 1948."
      },
      {
        q: "Who is regarded as Father of Public Health?",
        opts: ["Louis Pasteur", "Cholera", "John snow", "Robert Koch"],
        ans: 1,
        exp: "The 'Father of Public Health' is uniquely the disease Cholera."
      },
      {
        q: "3 day disease is:",
        opts: ["Rubella", "Rubeola", "Roseola infantum", "Measles"],
        ans: 0,
        exp: "Rubella (German Measles) is sometimes referred to as the '3-day disease' because of the typical duration of its rash."
      },
      {
        q: "Origin of SPM dates back to:",
        opts: ["17th Century", "18th Century", "19th Century", "20th Century"],
        ans: 1,
        exp: "The origins of Social and Preventive Medicine are generally traced back to the 18th Century."
      },
      {
        q: "Socialization of medicine means:",
        opts: [
          "Study of man as a social being in his total environment",
          "Provision of medical services and professional education by the state but operated and regulated by the government",
          "Provision of medical services and professional education by the state but operated and regulated by professional groups rather than by the government",
          "Study of man as a social being in his whole life"
        ],
        ans: 2,
        exp: "Socialization of medicine is defined as medical services and professional education provided by the State but operated and regulated by professional groups rather than the government directly."
      },
      {
        q: "Benefit of socialization of medicine are all except:",
        opts: [
          "It eliminate competition among physicians in search of clients",
          "It ensures social equity and universal coverage",
          "Medical care becomes free for the patients, which is supported by the state",
          "Patients can get good quality of treatment without cost"
        ],
        ans: 3,
        exp: "While socialization offers free care and equity, 'good quality' is not a guaranteed benefit inherent to the system of socialization itself; it depends on other healthcare delivery factors."
      }
    ]
  },
  { //------------------------------------------UNIT 2-----------------------------------------------//
    id: 2,
    name: "Concepts of Health and Disease",
    emoji: "🩺",
    color: "teal",
    questions: [
      {
        q: "Definition of health given by WHO includes which of the following dimensions?",
        opts: [
          "Physical, Mental, and Social well-being",
          "Emotional and Financial stability only",
          "Physical fitness and Longevity only",
          "Absence of disease or infirmity only"
        ],
        ans: 0,
        exp: "WHO (1948) defined health as a state of complete physical, mental, and social well-being and not merely the absence of disease or infirmity."
      },
      {
        q: "Standard of Living (WHO) includes all except:",
        opts: [
          "Income",
          "Sanitation and nutrition",
          "Level of provision of health",
          "Human rights"
        ],
        ans: 3,
        exp: "WHO defines Standard of Living as including income, occupation, standards of housing, sanitation, nutrition, and level of provision of health and educational services. Human rights is not listed as a component."
      },
      {
        q: "Living standard of people is best assessed by:",
        opts: [
          "Infant mortality rate",
          "Maternal mortality",
          "Physical quality of life index",
          "Death rate"
        ],
        ans: 2,
        exp: "Physical Quality of Life Index (PQLI) integrates IMR, Life Expectancy at age 1, and Literacy rate, making it a comprehensive measure of living standards and quality of life."
      },
      {
        q: "Human living standards can be compared in different countries by:",
        opts: [
          "HDI",
          "PQLI",
          "HPI",
          "DALY"
        ],
        ans: 1,
        exp: "PQLI (Physical Quality of Life Index) is specifically designed to measure and compare the quality of life and living standards of people across different countries."
      },
      {
        q: "Human Development Index (HDI) does not include:",
        opts: [
          "Mean years of schooling",
          "Life expectancy at age 1",
          "Real GDP per capita",
          "Adult literacy rate"
        ],
        ans: 1,
        exp: "HDI incorporates Life Expectancy at Birth. Life Expectancy at Age 1 is a component of PQLI, not HDI."
      },
      {
        q: "All of the following indicators are included in Physical Quality of Life Index (PQLI) except:",
        opts: [
          "Infant mortality rate",
          "Life expectancy at age one",
          "Literacy rate",
          "Per capita income"
        ],
        ans: 3,
        exp: "PQLI components are IMR, Life Expectancy at age 1, and Basic Literacy Rate. Per capita income is not included in PQLI (it is part of HDI)."
      },
      {
        q: "The Physical Quality of the Life Index considers: I. Expectancy of life at birth, II. Expectancy of life at age one, III. Infant mortality rate, IV. Literacy rate. Of these components:",
        opts: [
          "I alone is correct",
          "I, III and IV are correct",
          "I, II and III are correct",
          "II, III and IV are correct"
        ],
        ans: 3,
        exp: "PQLI includes Expectancy of life at age one (II), Infant mortality rate (III), and Literacy rate (IV). Expectancy of life at birth (I) belongs to HDI."
      },
      {
        q: "Minimum and Maximum Values established for calculation of Life Expectancy index in HDI are:",
        opts: [
          "0 years and 65 years",
          "0 years and 85 years",
          "25 years and 85 years",
          "0 years and 100 years"
        ],
        ans: 1,
        exp: "For calculating the Life Expectancy Index in HDI globally, the fixed minimum and maximum limits are 0 years (or 20 years in updated metrics) and 85 years."
      },
      {
        q: "Human Development Index (HDI) values range between:",
        opts: [
          "–1 to +1",
          "0 to 1",
          "0 to 3",
          "1 to 3"
        ],
        ans: 1,
        exp: "The Human Development Index (HDI) is measured on a normalized scale ranging from 0 to 1 (0 < HDI < 1)."
      },
      {
        q: "PQLI stands for:",
        opts: [
          "Physical quality of life index",
          "Physical quantity of life index",
          "Physiological quality of life index",
          "Psychological quality of life index"
        ],
        ans: 0,
        exp: "PQLI stands for Physical Quality of Life Index."
      },
      {
        q: "All of the following are determinants for the essential components to calculate Physical Quality of Index (PQLI) except:",
        opts: [
          "Infant mortality rate",
          "Life expectancy at age one year",
          "Basic literacy rate in population",
          "Life expectancy at birth"
        ],
        ans: 3,
        exp: "PQLI uses Life Expectancy at Age 1 Year, not Life Expectancy at Birth."
      },
      {
        q: "Human Development index includes:",
        opts: [
          "Infant mortality rate",
          "Life expectancy at birth",
          "Net reproduction rate",
          "No. of years of disability"
        ],
        ans: 1,
        exp: "Life expectancy at birth is the longevity dimension of the Human Development Index (HDI)."
      },
      {
        q: "PQLI components include:",
        opts: [
          "Literacy and Infant mortality rate",
          "Per capita income and GDP",
          "Life expectancy at birth and MMR",
          "Net reproduction rate and Disability rate"
        ],
        ans: 0,
        exp: "PQLI comprises three components: Basic Literacy Rate, Infant Mortality Rate (IMR), and Life Expectancy at Age 1."
      },
      {
        q: "Human Development Index (HDI) includes:",
        opts: [
          "Life expectancy at birth, Adult literacy rate, and GDP",
          "Infant mortality rate and Life expectancy at 1 yr",
          "Life expectancy at 1 yr and Maternal mortality ratio",
          "Infant mortality rate and Net reproduction rate"
        ],
        ans: 0,
        exp: "HDI combines three basic dimensions: Longevity (Life Expectancy at Birth), Knowledge (Adult Literacy and Schooling), and Income (Real GDP / GNI per capita)."
      },
      {
        q: "PQLI includes which of the following?",
        opts: [
          "Maternal Mortality Ratio (MMR)",
          "Infant Mortality Rate (IMR)",
          "Life Expectancy at Birth",
          "Per Capita Gross National Product"
        ],
        ans: 1,
        exp: "Among the listed options, Infant Mortality Rate (IMR) is a core component of PQLI along with Literacy and Life Expectancy at Age 1."
      },
      {
        q: "All of the following are included in Human development index (HDI) except:",
        opts: [
          "Life expectancy at birth",
          "Life expectancy at 1 year age",
          "Education",
          "Gross domestic product (GDP)"
        ],
        ans: 1,
        exp: "Life expectancy at 1 year age is a component of PQLI. HDI uses Life Expectancy at Birth."
      },
      {
        q: "Not included in the human poverty index (HPI) is:",
        opts: [
          "% of population not surviving up to 40 yrs age",
          "Underweight for age in children",
          "Occupation",
          "% population not using safe water supply"
        ],
        ans: 2,
        exp: "Human Poverty Index (HPI-1) measures deprivation in longevity (% not surviving to age 40), knowledge (adult illiteracy), and standard of living (% without safe water + % underweight children). Occupation is not included."
      },
      {
        q: "Age limit for HDI calculation in India is:",
        opts: [
          "25 to 85 yrs",
          "25 to 50 yrs",
          "15 to 45 yrs",
          "50 to 75 yrs"
        ],
        ans: 0,
        exp: "In the Indian context, the minimum and maximum age limits for calculating the life expectancy index in HDI are set between 25 and 85 years."
      },
      {
        q: "The value of Human Development Index in India as per historical reference data in textbook is:",
        opts: [
          "0.500",
          "0.545",
          "0.505",
          "0.540"
        ],
        ans: 1,
        exp: "In the reference data presented in the text, India's HDI score is noted as 0.545."
      },
      {
        q: "Poverty index does not include deprivation of:",
        opts: [
          "Long life",
          "Knowledge",
          "Standard of living",
          "Income"
        ],
        ans: 3,
        exp: "The Human Poverty Index (HPI) focuses on human deprivation in three dimensions: long life, knowledge, and standard of living. Income per se is not directly a component indicator of HPI."
      },
      {
        q: "In construction of Education Index in HDI, which statement is NOT true?",
        opts: [
          "2/3 weightage given to adult literacy",
          "1/3 weightage given to gross enrolment ratio",
          "Gross enrolment of secondary education is considered alone",
          "Minimum and maximum values are used based on global data"
        ],
        ans: 2,
        exp: "The gross enrolment ratio includes combined primary, secondary, and tertiary enrolment, not secondary education alone."
      },
      {
        q: "PQLI lies between:",
        opts: [
          "0 and 1",
          "0 and 10",
          "0 and 100",
          "1 and 10"
        ],
        ans: 2,
        exp: "Physical Quality of Life Index (PQLI) is indexed on a scale from 0 to 100."
      },
      {
        q: "P.Q.L.I. components are:",
        opts: [
          "IMR, Life expectancy at 1 year of age, Literacy",
          "MMR, Life expectancy, Literacy",
          "MMR, IMR, Life expectancy",
          "IMR, Life expectancy at 1 year of age, Socioeconomic status"
        ],
        ans: 0,
        exp: "The three components of PQLI are Infant Mortality Rate (IMR), Life Expectancy at Age 1, and Basic Literacy Rate."
      },
      {
        q: "Human development index includes all of the following except:",
        opts: [
          "Adult literacy rate",
          "Life expectancy at birth",
          "Income",
          "Infant Mortality Rate"
        ],
        ans: 3,
        exp: "Infant Mortality Rate is part of PQLI, whereas HDI uses Life Expectancy at Birth, Literacy/Education, and Per Capita Income."
      },
      {
        q: "PQLI includes all of the following except:",
        opts: [
          "IMR",
          "MMR",
          "Literacy",
          "Life expectancy at age one"
        ],
        ans: 1,
        exp: "PQLI includes IMR, Literacy, and Life Expectancy at Age 1. Maternal Mortality Ratio (MMR) is excluded."
      },
      {
        q:"Physical quality of life index” includes all EXCEPT:",
        opts: [
          "Infant mortality",
          "Life expectancy at age one",
          "Literacy",
          "GDP per capita"
        ],
        ans: 3,
        exp: "PQLI consists of Infant Mortality Rate (IMR), Life Expectancy at age 1, and Basic Literacy Rate. GDP per capita is an income indicator included in HDI, not PQLI."
      },
      {
        q: "Human Development Index (HDI) comprises:",
        opts: [
          "Education, occupation and income",
          "Education, employment, food and health",
          "Infant mortality rate, longevity, literacy",
          "Longevity, income and literacy"
        ],
        ans: 3,
        exp: "HDI incorporates three key dimensions: Longevity (Life Expectancy at Birth), Knowledge (Literacy/Schooling), and Income (Real GDP/GNI per capita)."
      },
      {
        q: "Human development index includes all EXCEPT:",
        opts: [
          "GDP",
          "Sex ratio",
          "Knowledge",
          "Longevity"
        ],
        ans: 1,
        exp: "HDI measures Longevity, Knowledge, and GDP per capita. Sex ratio is not a component of HDI."
      },
      {
        q: "HDI includes:",
        opts: [
          "Infant mortality, Life expectancy and Literacy",
          "Maternal mortality, Life expectancy and Literacy",
          "Disability rate, Pregnancy rate and GNP",
          "Longevity, Knowledge and Income"
        ],
        ans: 3,
        exp: "The three basic dimensions of HDI are Longevity, Knowledge, and Income."
      },
      {
        q: "Which of the following is a Mortality Indicator?",
        opts: [
          "Life Expectancy",
          "Notification Rate",
          "DALY",
          "Bed turn-over ratio"
        ],
        ans: 0,
        exp: "Life Expectancy at birth is a positive mortality indicator. Notification rate is a morbidity indicator, DALY is a disability indicator, and Bed turnover ratio is a health utilization indicator."
      },
      {
        q: "Modified Kuppuswamy scale includes all criteria for socioeconomic status EXCEPT:",
        opts: [
          "Income per capita",
          "Education of head of family",
          "Occupation of head of family",
          "Income of Head individually"
        ],
        ans: 3,
        exp: "Modified Kuppuswamy scale utilizes Education of Head, Occupation of Head, and Total Monthly Family Income. Individual income of the head alone is excluded."
      },
      {
        q: "Expectation of life, free of disability is known as:",
        opts: [
          "Park’s index",
          "Smith’s index",
          "Sullivan’s index",
          "Life index"
        ],
        ans: 2,
        exp: "Sullivan's Index measures Disability-Free Life Expectancy (DFLE), defined as life expectancy minus the duration of bed disability and inability to perform major activities."
      },
      {
        q: "Which is the best index for burden of disease?",
        opts: [
          "Case fatality rate",
          "Disability adjusted life years (DALY)",
          "Dependency ratio",
          "Morbidity data"
        ],
        ans: 1,
        exp: "Disability Adjusted Life Years (DALY) is the primary index for measuring the burden of disease in a population because it combines premature mortality (YLL) and disability (YLD)."
      },
      {
        q: "Which of the following is a measure of the burden of disease in a defined population and effectiveness of interventions?",
        opts: [
          "Park’s index",
          "Disability adjusted life year",
          "Bed disability days",
          "Activities of daily living index"
        ],
        ans: 1,
        exp: "DALY measures both disease burden in a population and the impact/effectiveness of health interventions."
      },
      {
        q: "Which one of the following is NOT a socio-economic indicator?",
        opts: [
          "Literacy rate",
          "Family size",
          "Housing",
          "Life expectancy at birth"
        ],
        ans: 3,
        exp: "Literacy, family size, and housing are socio-economic indicators. Life expectancy at birth is a Mortality / Health Status indicator."
      },
      {
        q: "Most universally accepted indicator of health status of whole population and their socio-economic conditions among the following is:",
        opts: [
          "Maternal Mortality Ratio (MMR)",
          "Infant Mortality Rate (IMR)",
          "Life expectancy",
          "Disease notification rates"
        ],
        ans: 1,
        exp: "Infant Mortality Rate (IMR) is considered the single most sensitive and universally accepted indicator of overall health status and socio-economic development."
      },
      {
        q: "Sullivan index indicates:",
        opts: [
          "Life free of disability",
          "Hookworm eggs/gm of stool",
          "Standard of living",
          "Pregnancy rate per HWY"
        ],
        ans: 0,
        exp: "Sullivan's index indicates Disability-Free Life Expectancy (DFLE)."
      },
      {
        q: "Virulence of a disease is indicated by:",
        opts: [
          "Proportional mortality rate",
          "Specific mortality rate",
          "Case fatality rate",
          "Amount of GDP spent on control of disease"
        ],
        ans: 2,
        exp: "Case Fatality Rate (CFR) reflects the virulence, severity, or killing power of a disease agent."
      },
      {
        q: "All the following indicators are used to measure disability rates in a community EXCEPT:",
        opts: [
          "Sullivan’s Index",
          "Human Poverty Index",
          "Health Adjusted Life Expectancy",
          "Disability Adjusted Life Year"
        ],
        ans: 1,
        exp: "Sullivan's Index, HALE, and DALY evaluate disability/health status. Human Poverty Index (HPI) measures socio-economic deprivation, not disability."
      },
      {
        q: "Which of the following is true about DALYs?",
        opts: [
          "Life is adjusted for disease",
          "Premature death is adjusted for disability",
          "Life expectancy free of disability",
          "Years lost to premature death and years lived with disability adjusted for severity of disability"
        ],
        ans: 3,
        exp: "One DALY combines Years of Life Lost due to premature death (YLL) plus Years Lived with Disability (YLD) weighted for disability severity."
      },
      {
        q: "Burden of disease in a community is primarily given by:",
        opts: [
          "Incidence",
          "Crude death rate",
          "Cause specific death rate",
          "Proportional mortality rate"
        ],
        ans: 0,
        exp: "Incidence measures the occurrence of new cases and represents the rate of disease occurrence / burden in morbidity terms."
      },
      {
        q: "In a village with population of 5000, 50 people have a disease and 10 of them died. What is case fatality rate?",
        opts: [
          "1%",
          "2%",
          "0.5%",
          "20%"
        ],
        ans: 3,
        exp: "Case Fatality Rate = (Deaths from disease / Total cases) × 100 = (10 / 50) × 100 = 20%."
      },
      {
        q: "Best indicator of availability, utilization & effectiveness of health services is:",
        opts: [
          "Infant Mortality Rate (IMR)",
          "Maternal Mortality Ratio (MMR)",
          "Hospital bed occupancy rate",
          "Disability Adjusted Life Year (DALY)"
        ],
        ans: 0,
        exp: "Infant Mortality Rate (IMR) serves as the classic overarching indicator of availability, utilization, and effectiveness of general health services."
      },
      {
        q: "One DALY signifies:",
        opts: [
          "1 year of disease free life",
          "1 lost year of healthy life",
          "1 month of bedridden life",
          "None of these"
        ],
        ans: 1,
        exp: "One DALY represents one lost year of healthy life."
      },
      {
        q: "DALE has been replaced by WHO with:",
        opts: [
          "DALY",
          "QALY",
          "HALE",
          "DFLE"
        ],
        ans: 2,
        exp: "Disability-Adjusted Life Expectancy (DALE) was replaced by WHO with Health-Adjusted Life Expectancy (HALE)."
      },
      {
        q: "50 people are suffering from cholera in a population of 5000. Out of 50, 10 died. But the total deaths from all causes are 50. What is the crude death rate?",
        opts: [
          "1 per 1000",
          "5 per 1000",
          "10 per 1000",
          "20 per 1000"
        ],
        ans: 2,
        exp: "Crude Death Rate = (Total deaths from all causes / Mid-year population) × 1000 = (50 / 5000) × 1000 = 10 per 1000."
      },
      {
        q: "Communicability of a disease is best assessed by:",
        opts: [
          "Secondary attack rate",
          "Generation time",
          "Serial interval",
          "Incubation period"
        ],
        ans: 0,
        exp: "Secondary Attack Rate (SAR) measures the rate of spread among exposed contacts and assesses communicability."
      },
      {
        q: "Sullivan index is defined as:",
        opts: [
          "Measures disability rate alone",
          "Measures life years adjusted with disability",
          "Measures life expectancy adjusted without disability or free of disability",
          "Measures gross life expectancy"
        ],
        ans: 2,
        exp: "Sullivan index calculates disability-free life expectancy."
      },
      {
        q: "For optimum utilization of health services in a hospital, Bed turnover interval should always be:",
        opts: [
          "Slightly positive",
          "Largely positive",
          "Slightly negative",
          "Largely negative"
        ],
        ans: 0,
        exp: "A slightly positive bed turnover interval reflects optimum hospital bed utilization."
      },
      {
        q: "Health indicators are primarily used for assessing:",
        opts: [
          "Health status of community",
          "Requirement of health needs",
          "Assess rate of infection",
          "To meet basic needs"
        ],
        ans: 0,
        exp: "Health indicators quantify and evaluate the health status of a community."
      },
      {
        q: "The expectation of life free of disability is known as:",
        opts: [
          "Sullivan’s index",
          "DALE",
          "DALY",
          "PQLI"
        ],
        ans: 0,
        exp: "Sullivan's index measures disability-free life expectancy."
      },
      {
        q: "DALY stands for:",
        opts: [
          "Disease – Adjusted Life year",
          "Disability Adjusted Life year",
          "Disease Associated Life year",
          "Disability Associated Life year"
        ],
        ans: 1,
        exp: "DALY stands for Disability Adjusted Life Year."
      },
      {
        q: "Which of the following is best to compare the vital statistics of different countries?",
        opts: [
          "Crude death and birth rates",
          "Age standardized death rate",
          "Age specific death rate",
          "Proportional mortality rate"
        ],
        ans: 1,
        exp: "Age-standardized death rate eliminates age distribution confounding and is best for cross-country mortality comparisons."
      },
      {
        q: "Most important health status indicator of a country is:",
        opts: [
          "Life expectancy at birth",
          "Maternal mortality rate",
          "Total fertility rate",
          "Infant mortality rate"
        ],
        ans: 3,
        exp: "Infant Mortality Rate (IMR) is recognized as the most sensitive single indicator of a nation's health status."
      },
      {
        q: "Disability Adjusted Life Year (DALY) expresses:",
        opts: [
          "Extent of disability in the population",
          "Expectation of life free of disability",
          "Years of life lost to premature death alone",
          "Lost years of healthy life due to premature death and disability"
        ],
        ans: 3,
        exp: "DALY expresses lost healthy life years due to both premature mortality (YLL) and disability (YLD)."
      },
      {
        q: "‘Silent epidemic’ of the century is:",
        opts: [
          "Coronary artery disease",
          "Chronic liver disease",
          "Chronic obstructive lung disease",
          "Alzheimer’s disease"
        ],
        ans: 3,
        exp: "Alzheimer’s disease is known as the 'Silent epidemic' of the century."
      },
      {
        q: "Which one of the following does NOT represent the submerged portion of the iceberg?",
        opts: [
          "Diagnosed cases under treatment",
          "Undiagnosed cases",
          "Pre-symptomatic cases",
          "Carriers and subclinical cases"
        ],
        ans: 0,
        exp: "Diagnosed cases under treatment form part of the visible tip of the iceberg."
      },
      {
        q: "In the 'Iceberg Phenomenon', the submerged portion does NOT consist of:",
        opts: [
          "Latent period",
          "Carriers",
          "Undiagnosed cases",
          "Healthy population"
        ],
        ans: 3,
        exp: "The submerged portion contains subclinical cases, carriers, and undiagnosed cases. The surrounding water represents the healthy population."
      },
      {
        q: "Which of the following is NOT true regarding pathogenesis of a disease?",
        opts: [
          "Screening is of no use in changing course of disease",
          "Tertiary prevention is possible",
          "Entry of organism occurs",
          "Includes subclinical cases"
        ],
        ans: 0,
        exp: "Screening detects subclinical disease during pathogenesis, allowing early intervention (Secondary Prevention) to alter the disease course."
      },
      {
        q: "Regarding the Web of Causation model of disease, which statement is most appropriate?",
        opts: [
          "Mostly applicable for common infectious diseases",
          "Requires complete understanding of all factors associated with causation",
          "Epidemiological ratio",
          "Helps to suggest ways to interrupt the risk of disease transmission"
        ],
        ans: 3,
        exp: "The Web of Causation helps identify multiple interconnected risk factors and points where disease transmission can be interrupted."
      },
      {
        q: "Transition from increased prevalence of infectious pandemic diseases to man-made and chronic degenerative diseases is known as:",
        opts: [
          "Paradoxical transition",
          "Reversal of transition",
          "Epidemiological transition",
          "Demographic transition"
        ],
        ans: 2,
        exp: "Epidemiological transition describes the long-term shift from infectious pandemics to chronic, degenerative, and lifestyle diseases."
      },
      {
        q: "The BEINGS Model of disease causation does NOT include:",
        opts: [
          "Spiritual factors",
          "Social factors",
          "Behavioral factors",
          "Environmental factors"
        ],
        ans: 0,
        exp: "BEINGS Model stands for Behavioral/Biological, Environmental, Immunological, Nutritional, Genetic, and Social factors. Spiritual factors are excluded."
      },
      {
        q: "Secular trend is best demonstrated graphically by a:",
        opts: [
          "Line diagram",
          "Bar graph",
          "Stem-leaf plot",
          "Box and whisker plot"
        ],
        ans: 0,
        exp: "Line diagrams are the preferred graphical method to illustrate secular (long-term) trends over time."
      },
      {
        q: "Components of the Epidemiological Triad include all EXCEPT:",
        opts: [
          "Host",
          "Environmental factors",
          "Agent",
          "Investigator"
        ],
        ans: 3,
        exp: "The epidemiological triad consists of Agent, Host, and Environment. Investigator is not part of the triad."
      },
      {
        q: "When a child has lost his hands and is unable to perform routine daily works, it is termed:",
        opts: [
          "Handicap",
          "Disability",
          "Impairment",
          "Battered baby syndrome"
        ],
        ans: 1,
        exp: "Inability to perform routine daily activities due to an impairment is defined as a Disability."
      },
      {
        q: "The natural history of a disease is best studied by a:",
        opts: [
          "Cross-sectional study",
          "Randomized Controlled Trial (RCT)",
          "Case-control study",
          "Cohort study"
        ],
        ans: 3,
        exp: "A prospective Cohort study is the best observational study design to follow the complete natural history of disease."
      },
      {
        q: "The period preliminary to the onset of disease in man, when the agent has not entered man but environmental factors favor interaction, is known as:",
        opts: [
          "Incubation period",
          "Pre-pathogenesis period",
          "Pathogenesis period",
          "Pre-symptomatic period"
        ],
        ans: 1,
        exp: "Pre-pathogenesis is the phase before the disease agent enters the human host."
      },
      {
        q: "Epidemiological triad contains all EXCEPT:",
        opts: [
          "Agent",
          "Manpower",
          "Host",
          "Environment"
        ],
        ans: 1,
        exp: "Manpower is not a component of the epidemiological triad."
      },
      {
        q: "Measures involved in sentinel surveillance include all of the following EXCEPT:",
        opts: [
          "Identifying missing cases in notification of diseases",
          "Identifying new cases of infection",
          "Identifying old and new cases",
          "Identifying cases free of disability"
        ],
        ans: 3,
        exp: "Sentinel surveillance aims to identify missing cases and supplement routine notification, not identify individuals free of disability."
      },
      {
        q: "The term ‘disease control’ describes ongoing operations aimed at reducing: 1. Incidence, 2. Financial burden, 3. Effects/complications, 4. Duration and transmission.",
        opts: [
          "1, 2 and 3 are correct",
          "1, 3 and 4 are correct",
          "1, 2 and 4 are correct",
          "1, 2, 3 and 4 are correct"
        ],
        ans: 3,
        exp: "Disease control operations encompass reducing incidence, duration, financial burden, and complications/effects of infection."
      },
      {
        q: "All of the following statements about an eradication programme are true EXCEPT:",
        opts: [
          "There is complete interruption of disease transmission in the entire area",
          "Eradication programme is over once the disease has been certified as eradicated",
          "Case finding is of secondary importance",
          "The objective is to eliminate the disease so that no new case occurs in future"
        ],
        ans: 2,
        exp: "In disease eradication programmes, active case finding is of primary/paramount importance to guarantee zero cases."
      },
      {
        q: "Continuous scrutiny of factors that determine the occurrence and distribution of disease is the definition of:",
        opts: [
          "Monitoring",
          "Surveillance",
          "Disease control",
          "System analysis"
        ],
        ans: 1,
        exp: "This is the classic definition of Epidemiological Surveillance."
      },
      {
        q: "Decrease in the incidence of a disease to a level where it ceases to be a major public health problem is termed:",
        opts: [
          "Control",
          "Elimination",
          "Eradication",
          "Surveillance"
        ],
        ans: 0,
        exp: "Disease control aims to reduce disease occurrence to a level where it is no longer a public health problem."
      },
      {
        q: "Diseases officially eliminated from India include:",
        opts: [
          "Guinea worm disease and Yaws",
          "Tuberculosis and Malaria",
          "Dengue and Chikungunya",
          "Cholera and Typhoid"
        ],
        ans: 0,
        exp: "India has achieved elimination of Guinea worm (2000), Leprosy (2005 as public health problem), and Yaws (2006)."
      },
      {
        q: "Candidates for global eradication by WHO include:",
        opts: [
          "Dracunculiasis (Guinea worm) and Polio",
          "Tuberculosis and Dengue",
          "Rabies and Tetanus",
          "Cholera and Typhoid"
        ],
        ans: 0,
        exp: "Dracunculiasis (Guinea worm) and Poliomyelitis are targeted by WHO for global eradication."
      },
      {
        q: "Disease eradicated from the world is:",
        opts: [
          "Smallpox",
          "Guineaworm",
          "Polio",
          "Diphtheria"
        ],
        ans: 0,
        exp: "Smallpox is the only human disease certified as globally eradicated by WHO (1980)."
      },
      {
        q: "Condition where causative agent is present in an area but there is no transmission is known as:",
        opts: [
          "Elimination",
          "Control",
          "Eradication",
          "Holoendemic"
        ],
        ans: 0,
        exp: "Elimination refers to regional interruption of disease transmission."
      },
      {
        q: "Regional disease elimination is helped by:",
        opts: [
          "High herd immunity",
          "Isolation",
          "Quarantine",
          "None of these"
        ],
        ans: 0,
        exp: "High community herd immunity halts transmission and facilitates regional disease elimination."
      },
      {
        q: "Zero incidence of a disease in a specified geographical area is termed:",
        opts: [
          "Elimination of disease",
          "Eradication of disease",
          "Elimination of infection",
          "Eradication of infection"
        ],
        ans: 0,
        exp: "Elimination of disease refers to reducing the incidence of a specific disease to zero in a defined geographical area."
      },
      {
        q: "Analysis of routine measurements aimed at detecting changes in environment or health status is:",
        opts: [
          "Monitoring",
          "Surveillance",
          "Isolation",
          "Evaluation"
        ],
        ans: 0,
        exp: "Monitoring refers to performance and analysis of routine measurements."
      },
      {
        q: "All of the following are eradicable diseases EXCEPT:",
        opts: [
          "Tuberculosis",
          "Guineaworm",
          "Poliomyelitis",
          "Measles"
        ],
        ans: 0,
        exp: "Tuberculosis cannot be eradicated easily with current tools due to vast subclinical reservoirs and persistent infection."
      },
      {
        q: "Missing cases in routine disease notification are primarily detected by:",
        opts: [
          "Active surveillance",
          "Passive surveillance",
          "Sentinel surveillance",
          "Monitoring"
        ],
        ans: 2,
        exp: "Sentinel surveillance is explicitly designed to detect missing cases and under-reporting."
      },
      {
        q: "Sentinel surveillance is primarily performed for:",
        opts: [
          "Border district screening",
          "Malaria mosquito counts",
          "Effective sanitary surveillance",
          "Supplementary data to routine notification"
        ],
        ans: 3,
        exp: "Sentinel surveillance provides supplementary data to routine notification."
      },
      {
        q: "Disease control operations imply all EXCEPT:",
        opts: [
          "Reducing effects of infection including complications",
          "Reducing financial burden to community",
          "Reducing duration of disease and risk of transmission",
          "Reducing virulence of causative organism"
        ],
        ans: 3,
        exp: "Disease control does not alter the organism's inherent biological virulence."
      },
      {
        q: "To eradicate measles, the percentage of population that needs to be vaccinated is at least:",
        opts: [
          "70%",
          "80%",
          "85%",
          "95%"
        ],
        ans: 3,
        exp: "Measles requires at least 95% vaccination coverage (herd immunity threshold) to halt transmission."
      },
      {
        q: "Leprosy is considered a public health problem if the prevalence of leprosy is more than:",
        opts: [
          "1 per 10,000",
          "2 per 10,000",
          "5 per 10,000",
          "10 per 10,000"
        ],
        ans: 0,
        exp: "Elimination of leprosy as a public health problem is defined as reaching a prevalence of < 1 case per 10,000 population."
      },
      {
        q: "Disease elimination means:",
        opts: [
          "Cure of the disease in all patients",
          "Preventing the transmission totally in a defined area",
          "Eradication of the disease vector globally",
          "Complete global extinction of the infective organism"
        ],
        ans: 1,
        exp: "Disease elimination means total prevention of disease transmission in a defined geographical region."
      },
      {
        q: "Regarding disease elimination, which statement is TRUE?",
        opts: [
          "Prevention of chain of transmission in a region",
          "Extermination of disease agent globally",
          "There is no disease anywhere on the planet",
          "Reducing disease to a level where it is not a major public health problem"
        ],
        ans: 0,
        exp: "Elimination refers to stopping the chain of transmission in a specific country or region."
      },
      {
        q: "What occurs during disease elimination?",
        opts: [
          "Incidence is reduced by 10%",
          "Prevalence is reduced by 10%",
          "Global eradication of disease agent",
          "Interruption of disease transmission from large geographical areas"
        ],
        ans: 3,
        exp: "Disease elimination involves the interruption of disease transmission in large geographical areas."
      },
      {
        q: "Disease elimination refers to:",
        opts: [
          "Extinction of disease agent",
          "Termination of all disease worldwide",
          "Global removal of disease agent",
          "Regional removal of disease agent"
        ],
        ans: 3,
        exp: "Disease elimination refers to regional removal/interruption of a disease agent."
      },
      {
        q: "In India, which disease is eliminated / targeted for elimination?",
        opts: [
          "Poliomyelitis and Neonatal Tetanus",
          "Rabies",
          "Dengue",
          "Mumps"
        ],
        ans: 0,
        exp: "Poliomyelitis, Neonatal Tetanus, Yaws, and Guinea worm have been successfully eliminated from India."
      },
      {
        q: "All of the following represent Specific protection mode of Disease prevention EXCEPT:",
        opts: [
          "Chemoprophylaxis for meningococcal meningitis",
          "Personal hygiene and Environmental sanitation",
          "Usage of condoms for STI prevention",
          "Iodisation of salt for goiter control"
        ],
        ans: 1,
        exp: "Personal hygiene and Environmental sanitation are measures of Health Promotion. Chemoprophylaxis, condoms, and iodized salt represent Specific Protection."
      },
      {
        q: "Secondary level of prevention includes all of the following EXCEPT:",
        opts: [
          "Health screening for Diabetes Mellitus",
          "Case finding for Falciparum Malaria",
          "Contact tracing for STIs",
          "Reconstructive Surgery in Leprosy"
        ],
        ans: 3,
        exp: "Reconstructive Surgery in Leprosy belongs to Tertiary Prevention (Rehabilitation/Disability Limitation)."
      },
      {
        q: "In a population to prevent coronary artery disease, changing harmful lifestyles by health education is referred to as:",
        opts: [
          "High risk strategy",
          "Primary prevention",
          "Secondary prevention",
          "Tertiary prevention"
        ],
        ans: 1,
        exp: "Health education for lifestyle modification before CAD onset is Primary Prevention (Health Promotion)."
      },
      {
        q: "In an area with fluoride-rich water, defluoridation of water is which level of prevention?",
        opts: [
          "Primary prevention",
          "Secondary prevention",
          "Tertiary prevention",
          "Primordial prevention"
        ],
        ans: 0,
        exp: "Defluoridation removes an environmental hazard before disease occurs (Specific Protection / Primary Prevention)."
      },
      {
        q: "Which of the following is an example of Disability limitation in poliomyelitis?",
        opts: [
          "Reducing occurrence of polio by immunization",
          "Arranging schooling for a child with polio",
          "Resting affected limbs in neutral position during acute phase",
          "Providing calipers for walking"
        ],
        ans: 2,
        exp: "Resting affected limbs in neutral position prevents deformities (Disability Limitation)."
      },
      {
        q: "Which of the following defines Primordial Prevention?",
        opts: [
          "Action taken prior to the onset of disease",
          "Prevention of the emergence or development of risk factors",
          "Action taken to remove the possibility that a disease will ever occur",
          "Action that halts the progress of a disease"
        ],
        ans: 1,
        exp: "Primordial prevention is defined as preventing the emergence or development of risk factors in population groups."
      },
      {
        q: "Disability Limitation is a mode of intervention for:",
        opts: [
          "Primordial Prevention",
          "Primary Prevention",
          "Secondary Prevention",
          "Tertiary Prevention"
        ],
        ans: 3,
        exp: "Disability Limitation and Rehabilitation are the two modes of intervention under Tertiary Prevention."
      },
      {
        q: "Which of the following represents the most logical sequence according to WHO?",
        opts: [
          "Impairment → Disease → Disability → Handicap",
          "Disease → Impairment → Disability → Handicap",
          "Disease → Impairment → Handicap → Disability",
          "Disease → Handicap → Impairment → Disability"
        ],
        ans: 1,
        exp: "The correct logical sequence is Disease → Impairment → Disability → Handicap."
      },
      {
        q: "Pap smear test for detection of carcinoma of cervix is which level of prevention?",
        opts: ["Primordial", "Primary", "Secondary", "Tertiary"],
        ans: 2,
        exp: "Pap smear is a screening test aimed at early diagnosis of cervical carcinoma before overt clinical disease develops (Secondary prevention)."
      },
      {
        q: "A person who has lost his foot in an accident and is not able to walk is an example of:",
        opts: ["Disease", "Disability", "Impairment", "Handicap"],
        ans: 1,
        exp: "Inability to walk (restriction of activity) is classified as a Disability. Loss of the foot itself is an Impairment."
      },
      {
        q: "Primary prevention of obesity includes:",
        opts: ["Low fiber diet", "High fiber diet", "High cholesterol diet", "High intake of protein"],
        ans: 1,
        exp: "Promoting a high fiber diet and physical activity promotes health and prevents obesity (Primary prevention)."
      },
      {
        q: "Primordial prevention in coronary heart disease includes:",
        opts: ["Exercise in high risk area", "BP monitoring", "Salt restriction", "Statins"],
        ans: 2,
        exp: "Population-wide dietary salt restriction before hypertension or risk factors emerge represents Primordial prevention."
      },
      {
        q: "Primary prevention of dental caries includes:",
        opts: ["Fluoridation", "Dental health education", "Mass screening", "Dental fitting, teeth extraction"],
        ans: 0,
        exp: "Fluoridation of water supplies or topical application of fluoride provides specific protection against dental caries (Primary prevention)."
      },
      {
        q: "Primary prevention of dental caries are:",
        opts: ["Dental screening", "Health education", "Defluoridation of water", "Dental filling"],
        ans: 1,
        exp: "Health education promotes general oral hygiene and dietary awareness (Health Promotion / Primary prevention)."
      },
      {
        q: "Which of the following is primordial prevention for NCD (non communicable disease)?",
        opts: [
          "Salt restriction in high NCD area",
          "Smoking cessation in high NCD area",
          "Preservation of traditional diet in low NCD area",
          "Early diagnosis and treatment"
        ],
        ans: 2,
        exp: "Preserving traditional healthy dietary habits in a low NCD population prevents the emergence of risk factors (Primordial prevention)."
      },
      {
        q: "Which of the following represents Primary prevention?",
        opts: ["Marriage counseling", "Early diagnosis and treatment", "Pap smear", "Self breast examination"],
        ans: 0,
        exp: "Marriage counseling promotes family mental and social health (Health Promotion under Primary Prevention)."
      },
      {
        q: "Vitamin A prophylaxis to a child is:",
        opts: ["Health promotion", "Specific protection", "Primordial prevention", "Secondary prevention"],
        ans: 1,
        exp: "Prophylactic administration of Vitamin A specifically protects against nutritional blindness/xerophthalmia (Specific Protection / Primary Prevention)."
      },
      {
        q: "Screening of diseases is which type of prevention?",
        opts: ["Primordial", "Primary", "Secondary", "Tertiary"],
        ans: 2,
        exp: "Screening tests aim at early diagnosis of unrecognized disease in subclinical stages (Secondary prevention)."
      },
      {
        q: "Which of the following is NOT a primary prevention strategy?",
        opts: ["Breast self examination", "Control of tobacco", "Radiation protection", "Cancer education"],
        ans: 0,
        exp: "Breast self-examination aims to detect existing tumors early (Secondary prevention). Tobacco control, radiation protection, and cancer education are Primary prevention."
      },
      {
        q: "CAD primordial prevention is achieved by:",
        opts: ["Lifestyle change", "Coronary bypass", "Treatment of CAD", "None"],
        ans: 0,
        exp: "Promoting healthy lifestyle changes in youth before risk factors develop is Primordial prevention."
      },
      {
        q: "Quarantine period for yellow fever in India is:",
        opts: ["6 days", "1 week", "10 days", "2 weeks"],
        ans: 0,
        exp: "The maximum incubation period and mandatory quarantine requirement for yellow fever is 6 days."
      },
      {
        q: "Prevention of the emergence of risk factors is:",
        opts: ["Primordial prevention", "Primary prevention", "Secondary prevention", "Tertiary prevention"],
        ans: 0,
        exp: "This is the precise definition of Primordial Prevention."
      },
      {
        q: "Immunization is classified under:",
        opts: ["Primary prevention", "Secondary prevention", "Tertiary prevention", "Disability limitation"],
        ans: 0,
        exp: "Immunization is a classic mode of Specific Protection under Primary Prevention."
      },
      {
        q: "Iodized salt in iodine deficiency control programme is:",
        opts: ["Primary prevention", "Secondary prevention", "Tertiary prevention", "Primordial prevention"],
        ans: 0,
        exp: "Iodized salt supplementation provides specific protection against goiter and cretinism (Primary prevention)."
      },
      {
        q: "Target group in Secondary prevention consists of:",
        opts: ["Healthy individuals", "Patients", "Animals", "Children"],
        ans: 1,
        exp: "Secondary prevention targets patients or infected individuals in early stages of disease to arrest progression."
      },
      {
        q: "School health checkup comes under which level of prevention?",
        opts: ["Primordial", "Primary", "Secondary", "Tertiary"],
        ans: 2,
        exp: "School health checkups screen for early detection of health defects, dental caries, or infections (Secondary prevention)."
      },
      {
        q: "Desks provided with inclined table tops to prevent neck problems is an example of:",
        opts: ["Primordial prevention", "Primary prevention", "Specific protection", "Disability limitation"],
        ans: 2,
        exp: "Ergonomic furniture protects against specific occupational/postural physical hazards (Specific Protection under Primary Prevention)."
      },
      {
        q: "Childhood obesity prevention by encouraging active habits in early childhood is a type of:",
        opts: ["Primordial prevention", "Primary prevention", "Secondary prevention", "Tertiary prevention"],
        ans: 0,
        exp: "Establishing healthy habits in children before obesity risk factors emerge is Primordial prevention."
      },
      {
        q: "Monitoring of blood pressure is which type of prevention?",
        opts: ["Primordial", "Primary", "Secondary", "Tertiary"],
        ans: 2,
        exp: "Monitoring BP screens for unrecognized hypertension (Early Diagnosis = Secondary prevention)."
      },
      {
        q: "All of the following come under primary prevention EXCEPT:",
        opts: ["Pap smear", "Helmets", "Contraception", "Vaccines"],
        ans: 0,
        exp: "Pap smear is a screening test (Secondary prevention). Helmets, contraception, and vaccines are Primary prevention."
      },
      {
        q: "Desk provided with table top to prevent neck problems is an example of:",
        opts: ["Primordial prevention", "Primary protection", "Specific protection", "Disability limitation"],
        ans: 2,
        exp: "Ergonomic modifications provide specific protection against musculoskeletal strain."
      },
      {
        q: "When a patient is on psychotherapy for early neurotic symptoms, what is the level of prevention?",
        opts: ["Primordial", "Primary", "Secondary", "Tertiary"],
        ans: 2,
        exp: "Psychotherapy for established early psychiatric symptoms halts progression and prevents complications (Secondary prevention)."
      },
      {
        q: "Which one of the following is primary prevention?",
        opts: ["Active treatment", "Vaccination", "Screening", "Rehabilitation"],
        ans: 1,
        exp: "Vaccination is Specific Protection under Primary Prevention."
      },
      {
        q: "Prevention of the emergence of risk factor is:",
        opts: ["Primordial prevention", "Primary prevention", "Secondary prevention", "Tertiary prevention"],
        ans: 0,
        exp: "Definition of Primordial Prevention."
      },
      {
        q: "Iodine salt supplementation is:",
        opts: ["Specific protection", "Primordial prevention", "Decrease the deformity", "Secondary prevention"],
        ans: 0,
        exp: "Nutritional supplementation of iodine represents Specific Protection against goiter."
      },
      {
        q: "All are health promotion strategies EXCEPT:",
        opts: ["Insecticides spray", "Potable safe water supply", "Life style modification", "Chemoprophylaxis"],
        ans: 3,
        exp: "Chemoprophylaxis is a mode of Specific Protection, not general Health Promotion."
      },
      {
        q: "Which of the following is an example of Tertiary prevention?",
        opts: ["Vaccination", "Immediate diagnosis and treatment", "Rehabilitation", "Health education"],
        ans: 2,
        exp: "Rehabilitation (medical, vocational, social) is the cornerstone of Tertiary Prevention."
      },
      {
        q: "Which one of the following is NOT a water-borne disease?",
        opts: ["Giardiasis", "Amoebiasis", "Strongyloidosis", "Taeniasis"],
        ans: 2,
        exp: "Strongyloidiasis is a soil-transmitted helminthic infection (larval skin penetration), not a water-borne disease."
      },
      {
        q: "Action which halts the progress of a disease at its incipient stage and prevents complications is:",
        opts: ["Primary prevention", "Primordial prevention", "Secondary prevention", "Tertiary prevention"],
        ans: 2,
        exp: "Secondary prevention halts disease progression at an early stage and prevents complications."
      },
      {
        q: "The following does NOT determine specific protection:",
        opts: [
          "Pap smear for early detection of carcinoma cervix in community",
          "Wearing of goggles by welders",
          "Wearing of seat belts by car drivers",
          "Vitamin A for children prophylaxis"
        ],
        ans: 0,
        exp: "Pap smear is Secondary Prevention (Early Diagnosis). Goggles, seat belts, and Vitamin A prophylaxis represent Specific Protection."
      },
      {
        q: "Which is NOT included in primary prevention?",
        opts: ["Health education", "Life-style modification", "Immunization", "Early diagnosis and treatment"],
        ans: 3,
        exp: "Early diagnosis and treatment belongs to Secondary Prevention."
      },
      {
        q: "Health promotion includes all EXCEPT:",
        opts: ["Specific protection", "Health education", "Food fortification", "Environment modification"],
        ans: 0,
        exp: "Specific Protection is a distinct mode of intervention alongside Health Promotion under Primary Prevention."
      },
      {
        q: "Primary prevention among the following is:",
        opts: ["Disability limitation", "Early diagnosis", "Treatment", "Immunization"],
        ans: 3,
        exp: "Immunization is Primary Prevention."
      },
      {
        q: "Which of the following is a primary prevention in polio?",
        opts: [
          "Good sanitary measures",
          "Rehabilitation",
          "Provision of 3 doses of OPV in early infancy",
          "Collection of stool sample for diagnosis"
        ],
        ans: 2,
        exp: "OPV vaccination provides specific protection against Poliomyelitis."
      },
      {
        q: "When you immunize a child for measles, what type of prevention are you doing?",
        opts: ["Primordial prevention", "Health promotion", "Specific protection", "Secondary Prevention"],
        ans: 2,
        exp: "Vaccination is Specific Protection under Primary Prevention."
      },
      {
        q: "Which comes FIRST in sequence of natural history of disease continuum?",
        opts: ["Impairment", "Disease", "Disability", "Rehabilitation"],
        ans: 1,
        exp: "The logical sequence is Disease → Impairment → Disability → Handicap."
      },
      {
        q: "All are primary levels of prevention EXCEPT:",
        opts: ["Health promotion", "Specific protection", "Early diagnosis and treatment", "Immunization"],
        ans: 2,
        exp: "Early diagnosis and treatment is Secondary Prevention."
      },
      {
        q: "Not allowing the emergence or development of the risk factor itself is which level of prevention?",
        opts: ["Primordial", "Primary", "Secondary", "Tertiary"],
        ans: 0,
        exp: "This is Primordial Prevention."
      },
      {
        q: "Level of prevention that includes Specific protection is:",
        opts: ["Primordial", "Primary", "Secondary", "Tertiary"],
        ans: 1,
        exp: "Primary Prevention includes Health Promotion and Specific Protection."
      },
      {
        q: "Chemoprophylaxis belongs to which type of prevention?",
        opts: ["Primary", "Secondary", "Tertiary", "Quarternary"],
        ans: 0,
        exp: "Chemoprophylaxis provides specific protection against infection (Primary Prevention)."
      },
      {
        q: "Chemoprophylaxis of Malaria is an example of:",
        opts: ["Primordial prevention", "Primary prevention", "Secondary prevention", "Tertiary prevention"],
        ans: 1,
        exp: "Malaria chemoprophylaxis is Specific Protection under Primary Prevention."
      },
      {
        q: "ICD-10 stands for:",
        opts: [
          "International Classification of Drugs, 10th revision",
          "International Classification of Disabilities, 10th revision",
          "International Classification of Diseases, 10th revision",
          "International Classification of Disasters, 10th revision"
        ],
        ans: 2,
        exp: "ICD-10 stands for International Statistical Classification of Diseases and Related Health Problems, 10th revision."
      },
      {
        q: "Which of the following is TRUE regarding ICD-10?",
        opts: [
          "Revised every 5 years",
          "Consists of 10 chapters",
          "Arranged in 3 volumes",
          "Was produced by UNICEF"
        ],
        ans: 2,
        exp: "ICD-10 consists of 21 chapters published across 3 volumes (Tabular list, Instruction manual, Alphabetical index) and produced by WHO."
      },
      {
        q: "ICD-10 has how many major chapters?",
        opts: ["5", "12", "21", "32"],
        ans: 2,
        exp: "ICD-10 contains 21 major chapters."
      },
      {
        q: "Vital ICD classification is reviewed once in every:",
        opts: ["2 years", "5 years", "8 years", "10 years"],
        ans: 3,
        exp: "The International Classification of Diseases (ICD) is conventionally revised every 10 years."
      },
      {
        q: "In ICD-10 Classification of diseases, how many major chapters are there?",
        opts: ["15", "17", "21", "18"],
        ans: 2,
        exp: "ICD-10 comprises 21 major chapters."
      },
      {
        q: "Regarding International Classification of Disease, which statement is UNTRUE?",
        opts: [
          "Revised every 10 years",
          "10th revision has 15 major chapters",
          "Is base for use in other health fields",
          "Coding system in 10th revision is alphanumerical"
        ],
        ans: 1,
        exp: "ICD-10 has 21 major chapters, not 15."
      },
      {
        q: "Iceberg phenomenon differentiates between:",
        opts: ["Apparent and Inapparent", "Symptomatic and Asymptomatic", "Cases and Carriers", "Diagnosed and Undiagnosed"],
        ans: 0,
        exp: "The iceberg phenomenon differentiates between clinical (apparent) cases and subclinical/latent (inapparent) cases."
      },
      {
        q: "Maximum power of destruction of a disease is measured by:",
        opts: ["Survival rate", "Case fatality rate", "Specific death rate", "Proportional mortality rate"],
        ans: 1,
        exp: "Case Fatality Rate (CFR) reflects the virulence, severity, or killing power of a disease."
      },
      {
        q: "Seasonal trend in disease occurrence is due to:",
        opts: ["Vector variation", "Environmental factors", "Change in herd immunity", "All of the above"],
        ans: 3,
        exp: "Seasonal trends are driven by vector population changes, environmental/weather factors, and seasonal shifts in host immunity."
      },
      {
        q: "Intraspecies competition is competition among:",
        opts: ["Species", "Individuals of a population", "Individuals of a community", "Populations and their regulatory factors"],
        ans: 1,
        exp: "Intraspecies competition occurs among individuals belonging to the same species/population."
      },
      {
        q: "All of the statements about quarantine are true EXCEPT:",
        opts: [
          "It is synonymous with isolation",
          "Absolute quarantine is restriction during the incubation period",
          "Exclusion of children from schools is an example of modified quarantine",
          "Quarantine should not be longer than the longest incubation period"
        ],
        ans: 0,
        exp: "Quarantine applies to healthy contacts during incubation period; Isolation applies to infected cases during communicable period. They are not synonymous."
      },
      {
        q: "According to a joint study by CII and McKinsey in 2002, India’s existing bed population ratio was:",
        opts: ["2:1000", "1.5:1000", "9:1000", "2.5:1000"],
        ans: 1,
        exp: "The bed-population ratio reported for India in 2002 was approximately 1.5 beds per 1000 population."
      },
      {
        q: "Which of the following is characteristic of a single exposure common vehicle outbreak?",
        opts: [
          "Frequent secondary cases",
          "Severity increases with increasing age",
          "Explosive onset of cases",
          "Cases occur continuously beyond the longest incubation period"
        ],
        ans: 2,
        exp: "Point source (single exposure) common vehicle outbreaks are characterized by an explosive onset of cases within one incubation period."
      },
      {
        q: "Which of the following was NOT targeted under Millennium Development Goals (MDGs)?",
        opts: [
          "Eradicating extreme poverty",
          "Fostering global partnership for development",
          "Reducing child mortality",
          "Improving health care delivery"
        ],
        ans: 3,
        exp: "MDGs targeted 8 specific outcome goals. Improving healthcare delivery was a system process rather than a named goal."
      },
      {
        q: "Global eradication of smallpox was declared on:",
        opts: ["26th Oct 1977", "8th May 1980", "17th March 1980", "17th April 1977"],
        ans: 1,
        exp: "WHO officially declared global eradication of smallpox on May 8, 1980."
      },
      {
        q: "Direct standardization is used to compare mortality data of two countries. This is done because of differences in:",
        opts: ["Causes of deaths", "Numerators", "Denominators", "Age distribution"],
        ans: 3,
        exp: "Direct standardization adjusts for differences in the age distribution of the two populations being compared."
      },
      {
        q: "Which of the following was NOT explicitly targeted under Millennium Development Goals?",
        opts: [
          "Reduction of cardiovascular health hazards",
          "Eradication of extreme poverty",
          "Global partnership for development",
          "Sustainability of the environment"
        ],
        ans: 0,
        exp: "Non-communicable diseases like cardiovascular hazards were not explicitly listed among the 8 MDGs."
      },
      {
        q: "Which statement is TRUE about a point source epidemic?",
        opts: [
          "Occurs in more than 1 incubation period",
          "Occurs in one incubation period",
          "The exposure is continuous over months",
          "Epidemic curve falls very slowly"
        ],
        ans: 1,
        exp: "In point source (single exposure) epidemics, all cases cluster within a single incubation period of the disease."
      },
      {
        q: "Bhopal Gas Tragedy is a classic example of:",
        opts: ["Point source epidemic", "Continuous epidemic", "Propagated epidemic", "Slow epidemic"],
        ans: 0,
        exp: "Chemical toxic leaks like the Bhopal Gas Tragedy represent point source (single exposure) epidemics."
      },
      {
        q: "Under Millennium Development Goal 4, the target was to reduce under-five mortality by:",
        opts: ["2/3rd", "1/2", "3/4th", "1/4th"],
        ans: 0,
        exp: "MDG 4 specifically targeted a two-thirds (2/3) reduction in under-five child mortality between 1990 and 2015."
      },
      {
        q: "Millennium Development Goals aimed to reduce MMR by:",
        opts: ["3/4", "2/3", "1/4", "1/2"],
        ans: 0,
        exp: "MDG 5 targeted a three-quarters (3/4) reduction in the Maternal Mortality Ratio."
      },
      {
        q: "Long-term progressive fluctuations in disease frequency over decades are termed:",
        opts: ["Cyclic trends", "Epidemics", "Secular trends", "Seasonal trends"],
        ans: 2,
        exp: "Secular trends refer to progressive, long-term changes in disease occurrence over decades or centuries."
      },
      {
        q: "True statement regarding continuous common source epidemics is:",
        opts: [
          "High secondary attack rate",
          "Duration extends beyond one incubation period",
          "Rapid rise and fall of epidemic curve",
          "Brief and simultaneous exposure"
        ],
        ans: 1,
        exp: "In continuous common source epidemics, exposure is prolonged and cases occur over a duration greater than one incubation period."
      },
      {
        q: "Cyclic trend in disease occurrence is primarily due to:",
        opts: ["Variations in herd immunity", "Environmental changes", "Nutritional shifts", "Short-term weather"],
        ans: 0,
        exp: "Cyclic trends occur over periodic intervals (years) driven by natural variations in population herd immunity."
      },
      {
        q: "An epidemic of Hepatitis A due to a single contaminated water source is an example of:",
        opts: [
          "Common source, single exposure epidemic",
          "Common source, continuous exposure epidemic",
          "Propagated epidemic",
          "Slow epidemic"
        ],
        ans: 0,
        exp: "A point-source contamination leads to a common source, single exposure epidemic."
      },
      {
        q: "Epidemiological surveillance is defined as:",
        opts: ["Scrutiny of factors", "Treatment of contacts", "Prevention of disease", "Chemoprophylaxis of disease"],
        ans: 0,
        exp: "Surveillance is the continuous scrutiny of all factors determining the occurrence and distribution of disease."
      },
      {
        q: "True morbidity in a community is best measured by:",
        opts: ["Active surveillance", "Passive surveillance", "Sentinel surveillance", "Continuous surveillance"],
        ans: 2,
        exp: "Sentinel surveillance provides the best estimate of true morbidity by detecting under-reported and hidden cases."
      },
      {
        q: "Tip of the iceberg phenomenon is most appropriately represented by:",
        opts: ["Malaria", "Measles", "Protein Energy Malnutrition (PEM)", "Rabies"],
        ans: 2,
        exp: "PEM, Poliomyelitis, Hepatitis A, and Hypertension present a massive submerged mass of hidden/subclinical cases."
      },
      {
        q: "Quarantine is the isolation or restriction of healthy individuals:",
        opts: [
          "For the longest incubation period of disease",
          "For the shortest incubation period of disease",
          "For twice the incubation period of disease",
          "For the generation time"
        ],
        ans: 0,
        exp: "Quarantine applies to healthy contacts for a duration equal to the maximum (longest) incubation period of the disease."
      },
      {
        q: "Part I of the Medical Certificate of Cause of Death deals with:",
        opts: [
          "Immediate cause, and the direct underlying cause which started the whole trend of events leading to death",
          "Any significant associated disease that contributed to death but did not directly lead to it",
          "Approximate interval between onset and cause of death",
          "The mode of death"
        ],
        ans: 0,
        exp: "Part I of the death certificate records the sequence of events leading directly to death, ending with the underlying cause."
      },
      {
        q: "Under the Registration of Births and Deaths Act in India, mandatory time limit for registration of birth is:",
        opts: ["7 days", "14 days", "21 days", "Any of the above"],
        ans: 2,
        exp: "The statutory limit for registering births in India is 21 days."
      },
      {
        q: "In India, death has to be registered within:",
        opts: ["3 days", "7 days", "14 days", "21 days"],
        ans: 3,
        exp: "The statutory limit for registering deaths in India is 21 days."
      },
      {
        q: "The duration of quarantine for a quarantinable disease is equal to its:",
        opts: ["Longest incubation period", "Shortest incubation period", "Infective period", "None of the above"],
        ans: 0,
        exp: "Quarantine duration equals the longest incubation period of the infectious disease."
      },
      {
        q: "Carriers are NOT found in which of the following diseases?",
        opts: ["Typhoid", "Diphtheria", "Whooping cough", "Hepatitis B"],
        ans: 2,
        exp: "Whooping cough (Bordetella pertussis) has no carrier state; infection is always clinical. Typhoid, Diphtheria, and Hepatitis B have well-documented carrier states."
      }
    ]
  },
      //------------------------------------------UNIT 3-----------------------------------------------//
  {
    id: 3,
    name: "Epidemiology and Vaccine",
    emoji: "🦠",
    color: "blue",
    questions: [
      {
        q: "Residents of three villages with three different types of water supply were asked to participate in a study to identify cholera carriers. The proportion of residents in each village who were carriers was computed and compared. This study is a:",
        opts: [
          "Cross-sectional study",
          "Case-control study",
          "Concurrent cohort study",
          "Non-concurrent cohort study"
        ],
        ans: 0,
        exp: "In a cross-sectional study (prevalence study), exposure and disease status are assessed simultaneously in a population at a single point in time."
      },
      {
        q: "The analytical study where population is the unit of study is:",
        opts: [
          "Cross sectional study",
          "Ecological study",
          "Case-control study",
          "Cohort study"
        ],
        ans: 1,
        exp: "In ecological (correlational) studies, populations or groups of people rather than individuals are the units of study."
      },
      {
        q: "All of the following are true about ‘Evidence-based medicine’ EXCEPT:",
        opts: [
          "Aims to apply best available evidence gained from scientific method to clinical decision making",
          "Research paper is investigated by the tools quoted in research paper itself to check validity",
          "Opinions of medical professionals and researchers have been given least importance",
          "Evidence is generated from weak and poor studies"
        ],
        ans: 3,
        exp: "Evidence-based medicine relies on strong, rigorous evidence (e.g., systematic reviews, RCTs) rather than weak or poor studies."
      },
      {
        q: "Natural history of disease is best studied with:",
        opts: [
          "Longitudinal studies",
          "Cross-sectional studies",
          "Trials",
          "None of the above"
        ],
        ans: 0,
        exp: "Longitudinal (cohort) studies follow subjects over a period of time and are the ideal design to observe the natural history of a disease."
      },
      {
        q: "Cause to effect progression is seen in all EXCEPT:",
        opts: [
          "Case control study",
          "Ecological study",
          "Cohort study",
          "Randomized control trial"
        ],
        ans: 0,
        exp: "In a case-control study, the direction of inquiry goes from effect (disease) to cause (exposure/risk factor), i.e., backward in time."
      },
      {
        q: "Who is known as the Father of Evidence Based Medicine?",
        opts: [
          "Sackett",
          "Da vinci",
          "Hippocrates",
          "Tolstoy"
        ],
        ans: 0,
        exp: "David Sackett is widely recognized as the Father of Evidence-Based Medicine (EBM)."
      },
      {
        q: "A hypothesis is defined as a:",
        opts: [
          "Axiom",
          "Verified variable",
          "Established document",
          "Variable to be tested"
        ],
        ans: 3,
        exp: "A hypothesis is a supposition or proposed explanation made on the basis of limited evidence as a starting point for further investigation (a proposition to be tested)."
      },
      {
        q: "Studying the distribution of disease or health-related characteristics in a human population and identifying associated characteristics is:",
        opts: [
          "Descriptive epidemiology",
          "Experimental epidemiology",
          "Analytical epidemiology",
          "Ecological epidemiology"
        ],
        ans: 0,
        exp: "Descriptive epidemiology addresses the distribution of disease in terms of time, place, and person."
      },
      {
        q: "Best study of first choice for assessment of an UNKNOWN or new disease with no etiological hypothesis is:",
        opts: [
          "Cohort study",
          "Case control study",
          "Cross-sectional study",
          "Descriptive epidemiology"
        ],
        ans: 3,
        exp: "When little is known about a new or emerging disease, descriptive epidemiology is the essential first step to formulate etiological hypotheses."
      },
      {
        q: "Which of the following is true regarding prevalence and incidence?",
        opts: [
          "Both are rates",
          "Prevalence is a rate but incidence is not",
          "Incidence is a rate but prevalence is not",
          "Both are not rates"
        ],
        ans: 2,
        exp: "Incidence is a true rate (includes time factor and measures new cases), whereas prevalence is a proportion or ratio measuring total existing cases."
      },
      {
        q: "Prevalence is fundamentally a:",
        opts: [
          "Rate",
          "Ratio",
          "Proportion",
          "Mean"
        ],
        ans: 2,
        exp: "Prevalence is a proportion (number of existing cases divided by total population at a given time)."
      },
      {
        q: "Incidence of a disease in a population of 30,000 with 300 new cases occurring over a period of time is:",
        opts: [
          "0.1 per 1000",
          "10 per 1000",
          "100 per 1000",
          "1 per 1000"
        ],
        ans: 1,
        exp: "Incidence = (300 / 30,000) × 1,000 = 10 per 1,000 population."
      },
      {
        q: "For the calculation of incidence, the denominator is taken as:",
        opts: [
          "Mid year population",
          "Population at risk",
          "Total number of cases",
          "Total number of deaths"
        ],
        ans: 1,
        exp: "The denominator for calculating incidence rate is the population at risk during the specified time period."
      },
      {
        q: "All of the following are true regarding a Ratio EXCEPT:",
        opts: [
          "Numerator is a component of denominator",
          "Numerator is not a component of denominator",
          "Numerator and denominator are independent values",
          "It is expressed as a number"
        ],
        ans: 0,
        exp: "In a ratio, the numerator is NOT a part of the denominator. When the numerator is part of the denominator, it is a proportion."
      },
      {
        q: "Which statement is true regarding prevalence?",
        opts: [
          "It is a rate",
          "Prevalence is the ideal measure for studying disease causation",
          "Increases with increase in duration of disease",
          "Decreases with decrease in case fatality"
        ],
        ans: 2,
        exp: "Prevalence (P) = Incidence (I) × Duration (D). Therefore, longer duration of a disease increases its prevalence."
      },
      {
        q: "In the WHO recommended Death Certificate, the Main Underlying Cause of Death is recorded on:",
        opts: [
          "Line Ia",
          "Line Ib",
          "Line Ic",
          "Line II"
        ],
        ans: 2,
        exp: "In the WHO medical certificate of cause of death, Line Ic is designated for the underlying cause of death."
      },
      {
        q: "All are true for Standardized Mortality Ratio (SMR) EXCEPT:",
        opts: [
          "Is a form of direct standardization",
          "Is calculated as (Observed deaths / Expected deaths) × 100",
          "Permits adjustment for age",
          "Can be used for disease as an event of occurrence"
        ],
        ans: 0,
        exp: "Standardized Mortality Ratio (SMR) is the classic method of Indirect Standardization, not direct standardization."
      },
      {
        q: "Which parameter can be used as a yardstick for the assessment of standards of therapy?",
        opts: [
          "Specific death rate",
          "Case fatality rate",
          "Proportional mortality rate",
          "Survival rate"
        ],
        ans: 3,
        exp: "Survival rate (e.g., 5-year survival rate) is widely used as a yardstick for evaluating the standards and efficacy of therapy, particularly in cancer."
      },
      {
        q: "About direct standardization, all of the following are true EXCEPT:",
        opts: [
          "Age specific death rate of study population is not needed",
          "A standard population is needed",
          "Populations should be comparable",
          "Two populations are compared"
        ],
        ans: 0,
        exp: "Direct standardization requires the age-specific death rates of the study population to be applied to a standard population."
      },
      {
        q: "The mortality rate adjusted to allow for differences in the age distribution of populations is:",
        opts: [
          "Perinatal mortality rate",
          "Crude mortality rate",
          "Fertility rate",
          "Age-standardized mortality rate"
        ],
        ans: 3,
        exp: "Age-standardized mortality rate eliminates age distribution confounding when comparing mortality between different populations."
      },
      {
        q: "All of the following statements are true about childhood mortality rates in India EXCEPT:",
        opts: [
          "Almost 2/3rd of infant mortality rate (IMR) occurs in neonatal period",
          "Almost 2/3rd of under-five mortality occurs in the first year of life",
          "About one in ten children die before they reach five years",
          "Neonatal mortality is higher among female children as compared to males"
        ],
        ans: 3,
        exp: "Neonatal mortality is biologically higher in males than females worldwide."
      },
      {
        q: "Which indicator is best to make a valid comparison of mortality between two populations?",
        opts: [
          "Standardized mortality rate",
          "Disease specific death rate",
          "Proportional mortality rate",
          "Age specific death rate"
        ],
        ans: 0,
        exp: "Standardized mortality rate (age-adjusted death rate) is the best summary index for comparing overall mortality between two populations."
      },
      {
        q: "At what point in time is the population assessed for calculation of the crude death rate?",
        opts: [
          "1st Jan",
          "1st May",
          "1st July",
          "31st Dec"
        ],
        ans: 2,
        exp: "The mid-year population on July 1st of the given year is taken as the denominator for calculating crude death rate."
      },
      {
        q: "All are indicators of mortality EXCEPT:",
        opts: [
          "Case fatality rate",
          "Life expectancy",
          "Duration of sickness",
          "Standardised death rate"
        ],
        ans: 2,
        exp: "Duration of sickness is a morbidity parameter, whereas CFR, life expectancy, and standardized death rate are mortality indicators."
      },
      {
        q: "In an outbreak of cholera in a village of 2,000 population, 20 cases occurred and 5 died. The Case Fatality Rate (CFR) is:",
        opts: [
          "1%",
          "0.25%",
          "5%",
          "25%"
        ],
        ans: 3,
        exp: "CFR = (Total deaths from cholera / Total cholera cases) × 100 = (5 / 20) × 100 = 25%."
      },
      {
        q: "All of the following statements are true about standardization EXCEPT:",
        opts: [
          "Standardization allows comparison to be made between two different populations",
          "The national population is always taken as the standard population",
          "For direct standardization, age-specific rates of study population are applied to the standard population",
          "For indirect standardization, age-specific rates of standard population are applied to the study population"
        ],
        ans: 1,
        exp: "Any standard population (such as Segi's world standard population or a reference population) can be used, not exclusively the national population."
      },
      {
        q: "Direct standardization is used to compare mortality rates between two countries primarily because of differences in:",
        opts: [
          "Causes of death",
          "Numerators",
          "Age distributions",
          "Denominators"
        ],
        ans: 2,
        exp: "Standardization removes the confounding effect caused by differences in age composition/distributions between populations."
      },
      {
        q: "Which one of the following is a better indicator of the severity of an acute disease?",
        opts: [
          "Cause specific death rate",
          "Case fatality rate",
          "Standardized mortality ratio",
          "Five year survival rate"
        ],
        ans: 1,
        exp: "Case Fatality Rate (CFR) measures the killing power or virulence of a disease and is the best indicator of severity in acute illnesses."
      },
      {
        q: "Maximum power of destruction of a disease is measured by:",
        opts: [
          "Survival rate",
          "Case fatality rate",
          "Specific death rate",
          "Proportional mortality rate"
        ],
        ans: 1,
        exp: "Case fatality rate measures the severity, virulence, and killing power/destructiveness of a disease agent."
      },
      {
        q: "Estimating the burden of a particular disease in a community in terms of deaths is measured by:",
        opts: [
          "Proportional mortality rate",
          "Disease specific mortality rate",
          "Crude death rate",
          "Incidence of disease"
        ],
        ans: 1,
        exp: "Disease-specific mortality rate measures the proportion of population dying from a specific cause, representing its mortality burden."
      },
      {
        q: "Case fatality rate is a method of measuring:",
        opts: [
          "Infectivity",
          "Pathogenicity",
          "Virulence",
          "Average duration of disease"
        ],
        ans: 2,
        exp: "Case fatality rate reflects the severity or virulence of a disease agent."
      },
      {
        q: "Which one is NOT true regarding Case Fatality Rate (CFR)?",
        opts: [
          "It is a ratio/proportion",
          "Time interval is non-specified",
          "It may vary for the same disease in different epidemics",
          "It is highly useful in chronic diseases"
        ],
        ans: 3,
        exp: "CFR has limited utility in chronic diseases because deaths may occur years after onset, making accurate tracking difficult."
      },
      {
        q: "The usefulness of Case Fatality Rate is very limited in:",
        opts: [
          "Sub-acute illness",
          "Acute illness",
          "Chronic illness",
          "All of the above"
        ],
        ans: 2,
        exp: "In chronic diseases (e.g. Tuberculosis, Diabetes), the time interval between disease onset and death is long and variable, limiting the usefulness of CFR."
      },
      {
        q: "Direct standardization is used to compare mortality rates between two countries because of differences in:",
        opts: [
          "Causes of death",
          "Numerators",
          "Age distribution",
          "Denominators"
        ],
        ans: 2,
        exp: "Differences in age composition between countries necessitate standardization."
      },
      {
        q: "The most useful parameter to predict the virulence of an acute illness is:",
        opts: [
          "Standardised mortality ratio (SMR)",
          "Case fatality rate (CFR)",
          "Secondary attack rate (SAR)",
          "Incidence"
        ],
        ans: 1,
        exp: "Case fatality rate (CFR) directly reflects disease severity and agent virulence in acute infectious diseases."
      },
      {
        q: "Standardised mortality rate is adjusted for:",
        opts: [
          "Age",
          "Disease",
          "Region",
          "A particular time period"
        ],
        ans: 0,
        exp: "Standardized mortality rates are adjusted primarily for age (and sex)."
      },
      {
        q: "Direct standardization compares mortality between populations by adjusting for differences in:",
        opts: [
          "Causes of death",
          "Age distributions",
          "Numerators",
          "Denominators"
        ],
        ans: 1,
        exp: "Age distribution differences are controlled using standardization."
      },
      {
        q: "Proportional mortality rate is mathematically a:",
        opts: [
          "Rate",
          "Ratio",
          "Proportion",
          "None of the above"
        ],
        ans: 2,
        exp: "Despite its name containing 'rate', proportional mortality rate is a proportion (number of deaths from a specific cause divided by total deaths)."
      },
      {
        q: "Sullivan’s Index measures:",
        opts: [
          "Disability rate",
          "Life years adjusted with death",
          "Life expectancy free of disability",
          "Gross life expectancy"
        ],
        ans: 2,
        exp: "Sullivan's index measures Disability-Free Life Expectancy (DFLE)."
      },
      {
        q: "All are true about standardized mortality rates EXCEPT:",
        opts: [
          "Two populations can be compared",
          "Age specific data is not required",
          "It removes confounding effect of different age groups",
          "Age, sex, and race adjusted rates can be obtained"
        ],
        ans: 1,
        exp: "Direct standardization requires age-specific mortality rates of the study populations."
      },
      {
        q: "A true statement regarding specific death rates is:",
        opts: [
          "Can be specific for age and sex",
          "Helps identify particular high-risk groups for preventive action",
          "May be cause or disease specific",
          "All of the above"
        ],
        ans: 3,
        exp: "Specific death rates can be computed for specific age groups, sexes, causes, or occupations to pinpoint high-risk populations."
      },
      {
        q: "Which parameter estimates the mortality burden of a specific disease in a community?",
        opts: [
          "Disease specific mortality rate",
          "Proportional mortality rate",
          "Maternal mortality rate",
          "Child mortality rate"
        ],
        ans: 0,
        exp: "Disease-specific mortality rate measures deaths due to a specific cause per unit population."
      },
      {
        q: "Case fatality rate measures the:",
        opts: [
          "Spreading power of a disease",
          "Killing power of a disease",
          "Resistance of disease",
          "Infectivity of disease"
        ],
        ans: 1,
        exp: "Case fatality rate measures the killing power, severity, or virulence of a disease."
      },
      {
        q: "Severity of an acute disease is best assessed by:",
        opts: [
          "Disease specific mortality rate",
          "Crude death rate",
          "Age specific mortality rate",
          "Case fatality rate"
        ],
        ans: 3,
        exp: "Case fatality rate is the best measure of disease severity in acute conditions."
      },
      {
        q: "Case fatality rate indicates:",
        opts: [
          "Infectivity of disease",
          "Herd immunity of disease",
          "Killing power of disease",
          "Relative importance of disease in community"
        ],
        ans: 2,
        exp: "CFR measures the killing power / virulence of a disease."
      },
      {
        q: "Sullivan index is a measure of:",
        opts: [
          "Disability-free life expectancy",
          "Pregnancy rate",
          "GNP",
          "Literacy rate"
        ],
        ans: 0,
        exp: "Sullivan's index measures Disability-Free Life Expectancy."
      },
      {
        q: "Killing power of a disease is best represented by:",
        opts: [
          "Secondary attack rate",
          "Case fatality rate",
          "Infant mortality rate",
          "Maternal mortality ratio"
        ],
        ans: 1,
        exp: "Case Fatality Rate (CFR) represents the killing power of a disease."
      },
      {
        q: "Health status of two populations is best compared using:",
        opts: [
          "Standardized mortality rate",
          "Case fatality rate",
          "Survival rate",
          "Secondary attack rate"
        ],
        ans: 0,
        exp: "Standardized mortality rate adjusts for age structure differences to allow valid comparison between populations."
      },
      {
        q: "If a new effective treatment is introduced that cures a disease quickly without affecting new case occurrence, which is most likely to happen?",
        opts: [
          "Incidence will not change, but prevalence will decrease",
          "Prevalence will not change, but incidence will decrease",
          "Neither incidence nor prevalence will change",
          "Both incidence and prevalence will increase"
        ],
        ans: 0,
        exp: "An effective cure reduces disease duration, thereby decreasing prevalence (P = I × D), while incidence (rate of new cases) remains unchanged."
      },
      {
        q: "Improved primary prevention of an acute, nonfatal disease is most likely to:",
        opts: [
          "Decrease the prevalence of the disease",
          "Increase the prevalence of the disease",
          "Decrease the incidence of the disease",
          "Increase the incidence of the disease"
        ],
        ans: 2,
        exp: "Primary prevention prevents new cases from occurring, thereby directly reducing the incidence of the disease."
      },
      {
q: "A diagnostic test has been introduced that will detect a certain disease 1 year earlier than it is usually detected. Assuming early detection has no effect on the natural history of the disease and no changes occur in death certification practices, which of the following is most likely to happen to the disease within 10 years?",
        opts: [
          "The period prevalence rate will decrease",
          "The apparent 5-year survival rate will increase",
          "The age-adjusted mortality rate will decrease",
          "The incidence rate will decrease"
        ],
        ans: 1,
        exp: "Detecting a disease earlier without altering its ultimate outcome artificially inflates the survival time from diagnosis to death. This phenomenon is known as Lead Time Bias."
      },
      {
        q: "If the prevalence is very low as compared to the incidence for a disease, it implies:",
        opts: [
          "Disease is very fatal and/or easily curable",
          "Disease is non-fatal and chronic",
          "Calculation of prevalence and incidence is wrong",
          "Nothing can be said, as they are independent"
        ],
        ans: 0,
        exp: "Prevalence (P) = Incidence (I) × Duration (D). A low prevalence relative to high incidence indicates a very short duration of illness, which occurs when a disease is either rapidly fatal or quickly cured."
      },
      {
        q: "The incidence rate of a disease is 5 times greater in women than in men, but the prevalence rates show no sex difference. The best explanation is that:",
        opts: [
          "The case fatality rate for this disease is lower in women",
          "The case fatality rate for this disease is higher for women",
          "The duration of disease is shorter in men",
          "Risk factors for developing the disease are more common in women"
        ],
        ans: 1,
        exp: "Since Prevalence = Incidence × Duration, if women have higher incidence but equal prevalence, the duration of disease must be shorter in women (e.g., due to higher case fatality rate or faster cure rate)."
      },
      {
        q: "Prevalence of a disease:",
        opts: [
          "Is the best measure of disease frequency in etiological studies",
          "Can only be determined by a cohort study",
          "Is the number of new cases in a defined population",
          "Describes the balance between incidence, mortality, and recovery"
        ],
        ans: 3,
        exp: "Prevalence measures existing cases and reflects a dynamic equilibrium balanced by the inflow of new cases (incidence) and outflow of cases (cure or mortality)."
      },
      {
        q: "In a village with a population of 1,000, 200 total people have a certain disease (180 test positive and 20 test negative on a new test). What is the percent prevalence of disease in the village?",
        opts: [
          "0.20%",
          "2%",
          "18%",
          "20%"
        ],
        ans: 3,
        exp: "Prevalence = (Total cases of disease / Total population) × 100 = (200 / 1,000) × 100 = 20%."
      },
      {
        q: "Measurement of incidence rate of a disease includes:",
        opts: [
          "Number of new cases",
          "Number of new and old cases",
          "Only notified cases",
          "Whole population regardless of risk"
        ],
        ans: 0,
        exp: "Incidence rate measures only new cases arising in a population at risk during a specified period of time."
      },
      {
        q: "Incidence rate refers to:",
        opts: [
          "Only old cases",
          "Both old and new cases",
          "Only new cases",
          "None of the above"
        ],
        ans: 2,
        exp: "Incidence strictly quantifies the occurrence of NEW cases in a population."
      },
      {
        q: "The relationship between incidence and prevalence can be expressed as:",
        opts: [
          "The product of incidence and mean duration of disease",
          "The dividend of incidence and mean duration of disease",
          "The sum of incidence and mean duration of disease",
          "The difference of incidence and mean duration of disease"
        ],
        ans: 0,
        exp: "Under steady-state conditions, Prevalence (P) = Incidence (I) × Mean Duration (D)."
      },
      {
        q: "Prevalence of cataract at one point of time can be determined by a:",
        opts: [
          "Longitudinal study",
          "Cross-sectional study",
          "Surveillance study",
          "Cohort study"
        ],
        ans: 1,
        exp: "Cross-sectional studies (prevalence studies) measure the frequency of a condition at a single point in time."
      },
      {
        q: "A district has a total population of 10 lacs (1,000,000), with the under-16 population being 30%. The prevalence of blindness is 0.8 per 1,000 among the under-16 population. Calculate the total number of blind children among under-16 population in the district.",
        opts: [
          "240",
          "2,400",
          "24,000",
          "240,000"
        ],
        ans: 0,
        exp: "Under-16 population = 30% of 1,000,000 = 300,000. Total blind children = (0.8 / 1,000) × 300,000 = 240."
      },
      {
        q: "In a town of population 5,000, 500 are already myopic on January 1, 2011. Number of new myopia cases is 90 till December 31, 2011. Calculate the incidence of Myopia in the town in 2011.",
        opts: [
          "0.018",
          "0.020",
          "0.050",
          "18"
        ],
        ans: 1,
        exp: "Population at risk = 5,000 - 500 (already myopic) = 4,500. Incidence = New cases / Population at risk = 90 / 4,500 = 0.02."
      },
      {
        q: "All statements about incidence are false EXCEPT:",
        opts: [
          "Not affected by duration of disease",
          "Always greater than prevalence",
          "Measures both old and new cases",
          "Used primarily for chronic stable conditions"
        ],
        ans: 0,
        exp: "Incidence measures the rate at which new cases occur and is independent of disease duration (unlike prevalence, which is dependent on duration)."
      },
      {
        q: "In a population of 5,000, the number of new cases of TB is 500 and old cases in the same population are 150. What is the total prevalence of TB?",
        opts: [
          "9%",
          "12%",
          "13%",
          "18%"
        ],
        ans: 2,
        exp: "Total cases = New cases (500) + Old cases (150) = 650. Prevalence = (650 / 5,000) × 100 = 13%."
      },
      {
        q: "The denominator while calculating the Secondary Attack Rate (SAR) includes:",
        opts: [
          "All the people living in the next fifty houses",
          "All close contacts of the primary case",
          "All susceptible individuals amongst close contacts",
          "All susceptible individuals in the whole village"
        ],
        ans: 2,
        exp: "Denominator for SAR = Total exposed close contacts MINUS those who are already immune/primary cases (i.e. total susceptible close contacts)."
      },
      {
        q: "Attack rate is a special type of:",
        opts: [
          "Incidence rate",
          "Prevalence rate",
          "Case fatality rate",
          "Incubation period"
        ],
        ans: 0,
        exp: "Attack rate is a form of incidence rate applied to a narrow, well-defined population observed over a limited time period (e.g., during an epidemic)."
      },
      {
        q: "Incidence rate can be directly calculated from a:",
        opts: [
          "Case-control study",
          "Prospective cohort study",
          "Retrospective case-series study",
          "Cross-sectional survey"
        ],
        ans: 1,
        exp: "Prospective cohort studies follow exposed and unexposed groups forward over time, allowing direct calculation of incidence rates."
      },
      {
        q: "Incidence rate can be calculated from which study design?",
        opts: [
          "Cohort study",
          "Case control study",
          "Cross sectional study",
          "Descriptive study"
        ],
        ans: 0,
        exp: "A Cohort study tracks disease development over time, enabling direct computation of incidence."
      },
      {
        q: "Attack rate:",
        opts: [
          "Indicates lethality of disease",
          "Is an incidence rate",
          "Is a prevalence rate",
          "Is independent of time"
        ],
        ans: 1,
        exp: "Attack rate is an incidence rate expressed as a percentage, used when the population is exposed for a limited period."
      },
      {
        q: "The secondary attack rate of measles is higher than that of mumps. What is the correct conclusion?",
        opts: [
          "Measles is more dangerous than mumps",
          "Mumps is more dangerous than measles",
          "Measles is more infectious than mumps",
          "Measles is more common than mumps"
        ],
        ans: 2,
        exp: "Secondary Attack Rate (SAR) measures communicability and infectivity. A higher SAR means higher infectivity."
      },
      {
        q: "Which one of the following is an index of communicability of an infection?",
        opts: [
          "Carrier rate",
          "Prevalence rate",
          "Secondary attack rate",
          "Primary attack rate"
        ],
        ans: 2,
        exp: "Secondary attack rate (SAR) reflects the propensity of a disease to spread among close contacts and serves as the primary index of communicability."
      },
      {
        q: "High prevalence of a disease is associated with:",
        opts: [
          "High cure rate",
          "Immigration of healthy people",
          "Longer duration of disease",
          "Decreased incidence of disease"
        ],
        ans: 2,
        exp: "Longer disease duration keeps cases alive and un-cured for longer, thereby increasing prevalence."
      },
      {
        q: "Which one of the following is an index of communicability of an infection?",
        opts: [
          "Carrier rate",
          "Prevalence rate",
          "Secondary attack rate",
          "Primary attack rate"
        ],
        ans: 2,
        exp: "Secondary Attack Rate (SAR) is the classic index of communicability."
      },
      {
        q: "Changes in occurrence of a disease over long periods of time (decades) are known as:",
        opts: [
          "Epidemics",
          "Seasonal trends",
          "Cyclical trends",
          "Secular trends"
        ],
        ans: 3,
        exp: "Secular trends describe long-term, continuous movements or changes in disease occurrence over decades."
      },
      {
        q: "All are true for a Point source epidemic EXCEPT:",
        opts: [
          "Epidemic curve rises and falls sharply",
          "Clustering of cases within a short period of time",
          "Person-to-person transmission occurs",
          "All cases usually develop within one incubation period"
        ],
        ans: 2,
        exp: "Point source epidemics result from simultaneous exposure to a common vehicle without person-to-person transmission."
      },
      {
        q: "True statement regarding a point source epidemic is:",
        opts: [
          "Secondary waves occur",
          "There is a rapid rise in the wave which forms a plateau",
          "All cases occur within a single incubation period of the disease",
          "It is a propagated epidemic"
        ],
        ans: 2,
        exp: "In point source single-exposure epidemics, all cases occur within a single incubation period of the disease."
      },
      {
        q: "Regarding point source epidemic, which feature is TRUE?",
        opts: [
          "Rapid rise and sharp fall",
          "Only infectious causes occur",
          "Secondary waves are prominent",
          "High secondary attack rate"
        ],
        ans: 0,
        exp: "Point source epidemics are characterized by a sudden, rapid rise and sharp fall in the epidemic curve."
      },
      {
        q: "True statement regarding a point-source epidemic is:",
        opts: [
          "Rapid rise in cases",
          "Slow rise in cases",
          "Slow fall in cases",
          "Multiple secondary waves"
        ],
        ans: 0,
        exp: "Point source epidemics exhibit a rapid rise in the epidemic curve."
      },
      {
        q: "Secular trend refers to:",
        opts: [
          "Long term changes",
          "Short term changes",
          "Seasonal changes",
          "Periodical changes"
        ],
        ans: 0,
        exp: "Secular trends represent long-term changes occurring over decades or centuries."
      },
      {
        q: "Secular trends are defined as:",
        opts: [
          "Progressive changes occurring over a long period of time",
          "Explosion of changes in a limited span of time",
          "Periodic changes occurring over a short period",
          "Sudden epidemic of a newly emerging disease"
        ],
        ans: 0,
        exp: "Secular trends indicate consistent, progressive changes in disease frequency over extended time periods."
      },
      {
        q: "20 pregnant women were asked about their history of smoking during regular antenatal visits and then followed up to observe how many delivered low birth weight babies. What type of study is this?",
        opts: [
          "Case control study",
          "Prospective cohort study",
          "Cross sectional study",
          "Ecological study"
        ],
        ans: 1,
        exp: "Subjects were categorized by exposure status (smoking vs. non-smoking) and followed forward in time to observe outcome (LBW), defining a Prospective Cohort Study."
      },
      {
        q: "Bhopal Gas Tragedy (toxic gas leak) is a classic example of a:",
        opts: [
          "Point source epidemic",
          "Continuous common source epidemic",
          "Propagated epidemic",
          "Slow epidemic"
        ],
        ans: 0,
        exp: "A massive, single, brief environmental exposure like the Bhopal MIC gas leak is a classic Point Source Epidemic."
      },
      {
        q: "Seasonal trend is defined as:",
        opts: [
          "Seasonal variation of disease occurrence related to environmental or vector conditions",
          "Cyclic disease spread occurring over decades",
          "Long-term disease movement in one direction",
          "Non-infectious conditions never showing periodic fluctuations"
        ],
        ans: 0,
        exp: "Seasonal trends describe periodic disease fluctuations within a year linked to seasonal environmental, vector, or behavioral changes."
      },
      {
        q: "Descriptive epidemiology includes all of the following EXCEPT:",
        opts: [
          "Retrospective and prospective analytic study designs",
          "Disease distribution",
          "Time characteristics",
          "Place characteristics"
        ],
        ans: 0,
        exp: "Descriptive epidemiology focuses on Time, Place, and Person. Retrospective/prospective analytical studies belong to Analytical Epidemiology."
      },
      {
        q: "An epidemic graph shows a unimodal, uniform curve with a sharp peak and no secondary curves. Which statement is correct?",
        opts: [
          "Multiple exposure epidemic",
          "Point source epidemic",
          "Sporadic occurrence",
          "Pandemic occurrence"
        ],
        ans: 1,
        exp: "A unimodal curve with a sharp peak and no secondary waves is characteristic of a Point Source Epidemic."
      },
      {
        q: "All are true about a Point source epidemic EXCEPT:",
        opts: [
          "Secondary waves are not seen",
          "Cases cluster within a single incubation period",
          "A broad plateau is seen",
          "Exposure is brief and simultaneous"
        ],
        ans: 2,
        exp: "A plateau in the epidemic curve occurs in Continuous Common Source epidemics, whereas point source curves peak sharply."
      },
      {
        q: "An acute food poisoning outbreak following a wedding feast is an example of a:",
        opts: [
          "Common source, single exposure epidemic",
          "Common source, continuous exposure epidemic",
          "Propagated epidemic",
          "Modern epidemic"
        ],
        ans: 0,
        exp: "Food poisoning from a single shared meal is a single-exposure, common-source (point source) epidemic."
      },
      {
        q: "Regarding secular trend, which statement is TRUE?",
        opts: [
          "Changes occur periodically over months",
          "Mainly driven by short-term vector dynamics",
          "Changes occur over decades in a consistent direction",
          "Confined strictly to infectious outbreaks"
        ],
        ans: 2,
        exp: "Secular trends involve long-term shifts in disease frequency occurring over decades."
      },
      {
        q: "Rapid rise and fall in the epidemic curve without any secondary waves is seen in:",
        opts: [
          "Point source epidemic, single exposure",
          "Propagated epidemic",
          "Point source multiple exposure epidemic",
          "Seasonal trend"
        ],
        ans: 0,
        exp: "Single exposure point source epidemics characteristically show a steep upward slope, sharp peak, and rapid decline without secondary waves."
      },
      {
        q: "Secular trend of disease refers to the occurrence of:",
        opts: [
          "Annual disease cycles",
          "Bi-annual disease cycles",
          "10-year periodic cycles",
          "Consistent change in disease frequency in one direction over decades"
        ],
        ans: 3,
        exp: "Secular trend refers to consistent long-term progression in disease rates over decades."
      },
      {
        q: "Disease occurring in regular cycles over short periods of time (e.g. 2–3 years) represents a:",
        opts: [
          "Seasonal trend",
          "Cyclic trend",
          "Secular trend",
          "Point source trend"
        ],
        ans: 1,
        exp: "Cyclic trends refer to recurrent disease fluctuations occurring over periods longer than a year (e.g. measles cycles every 2-3 years)."
      },
      {
        q: "All of the following procedures help reduce bias in epidemiological studies EXCEPT:",
        opts: [
          "Blinding",
          "Randomization",
          "Ethical considerations",
          "Matching"
        ],
        ans: 2,
        exp: "Blinding, randomization, and matching explicitly reduce design bias. Ethical considerations safeguard human subjects but do not alter statistical bias."
      },
      {
        q: "The systematic distortion inherent in retrospective case-control studies that can be eliminated by a prospective design is:",
        opts: [
          "Confounding",
          "Effect modification",
          "Recall bias",
          "Measurement bias"
        ],
        ans: 2,
        exp: "Recall bias occurs when cases remember past exposures differently than controls. Prospective cohort studies eliminate recall bias by measuring exposure before outcome."
      },
      {
        q: "The ratio between the incidence of disease among exposed individuals and non-exposed individuals is called:",
        opts: [
          "Causal risk",
          "Relative risk",
          "Attributable risk",
          "Odds ratio"
        ],
        ans: 1,
        exp: "Relative Risk (RR) = Incidence among exposed / Incidence among unexposed."
      },
      {
        q: "Hawthorne effect (modification of behavior due to awareness of being observed) is classically seen in:",
        opts: [
          "Case-control study",
          "Cohort study / Experimental trials",
          "Cross-sectional study",
          "Retrospective study"
        ],
        ans: 1,
        exp: "Hawthorne effect occurs in prospective designs (cohort studies/trials) where study participants alter their habits because they know they are being monitored."
      },
      {
        q: "A study compared 150 children with a particular disease with 300 disease-free children to examine past exposures. What kind of study design is this?",
        opts: [
          "Cohort study",
          "Controlled clinical trial",
          "Case series",
          "Case-control study"
        ],
        ans: 3,
        exp: "Comparing diseased subjects (cases) with non-diseased subjects (controls) retrospectively to evaluate past exposures defines a Case-Control Study."
      },
      {
        q: "Which of the following is NOT a source of systematic bias?",
        opts: [
          "Confounding",
          "Selection error",
          "Misclassification",
          "Random error"
        ],
        ans: 3,
        exp: "Random error affects study precision and statistical power, whereas bias refers strictly to systematic error."
      },
      {
        q: "In a trial of a new drug to prevent breast cancer, 1,000 healthy women received the drug (10 developed cancer) and 1,000 received placebo (40 developed cancer). What is the Relative Risk of breast cancer in women exposed to the drug?",
        opts: [
          "25%",
          "50%",
          "75%",
          "100%"
        ],
        ans: 0,
        exp: "Incidence in drug group = 10/1,000 = 0.01. Incidence in placebo group = 40/1,000 = 0.04. Relative Risk = 0.01 / 0.04 = 0.25 (or 25%)."
      },
      {
        q: "A study began in 1970 with a group of 5,000 adults in Delhi who recorded their alcohol consumption and were followed up to observe cancer incidence between 1990–1995. This is an example of a:",
        opts: [
          "Cross-sectional study",
          "Retrospective cohort study",
          "Concurrent (prospective) cohort study",
          "Case-control study"
        ],
        ans: 2,
        exp: "Tracking a well-defined cohort forward from exposure baseline (1970) to disease outcome (1990–1995) is a Concurrent/Prospective Cohort Study."
      },
      {
        q: "In a cohort study of 7,000 smokers followed for 10 years, 70 developed lung cancer. Among 7,000 non-smokers followed simultaneously, 7 developed lung cancer. The Relative Risk (RR) for developing lung cancer in smokers is:",
        opts: [
          "1",
          "10",
          "100",
          "0.1"
        ],
        ans: 1,
        exp: "Incidence in smokers = 70 / 7,000 = 0.01. Incidence in non-smokers = 7 / 7,000 = 0.001. Relative Risk = 0.01 / 0.001 = 10."
      },
      {
        q: "In an investigation studying smoking and renal cell cancer, 30 out of 50 cancer cases were smokers, compared to 10 out of 50 control subjects. The Odds Ratio (OR) associated with smoking is:",
        opts: [
          "3.0",
          "0.33",
          "6.0",
          "0.16"
        ],
        ans: 2,
        exp: "Cases: 30 smokers (a), 20 non-smokers (b). Controls: 10 smokers (c), 40 non-smokers (d). Odds Ratio (OR) = (a × d) / (b × c) = (30 × 40) / (20 × 10) = 1,200 / 200 = 6.0."
      },
      {
  q: "Matching in epidemiological studies is performed primarily for the removal of:",
        opts: [
          "Selection bias",
          "Known confounding factors",
          "Unknown confounding factors",
          "Both known and unknown confounding factors"
        ],
        ans: 1,
        exp: "Matching controls for KNOWN confounding variables by ensuring equal distribution between case and control groups. It cannot control for unknown confounders (which is achieved by randomization)."
      },
      {
        q: "In a study, 200 smokers and 600 non-smokers were followed up for 10 years to determine the incidence of hypertension. 60 smokers developed hypertension, compared to 30 non-smokers. What is the Risk Ratio (Relative Risk)?",
        opts: [
          "3",
          "30",
          "1/3",
          "6"
        ],
        ans: 3,
        exp: "Incidence in exposed (smokers) = 60/200 = 0.30 (30%). Incidence in unexposed (non-smokers) = 30/600 = 0.05 (5%). Risk Ratio = 0.30 / 0.05 = 6."
      },
      {
        q: "In a study begun in 1965, 3,000 adults in Baltimore were questioned about alcohol consumption. The occurrence of cancer was subsequently evaluated in this group between 1981 and 1995. This is an example of a:",
        opts: [
          "Cross-sectional study",
          "Concurrent cohort study",
          "Retrospective cohort study",
          "Clinical trial"
        ],
        ans: 2,
        exp: "Because historical records from 1965 were used to identify exposure status and the cohort was followed up to outcomes occurring up to 1995, this is a Retrospective (Historical) Cohort Study."
      },
      {
        q: "Physical examination records of the 1935 incoming class at the University of Minnesota were evaluated in 1977 to determine if height and weight at admission were related to developing CHD. This is a:",
        opts: [
          "Cross-sectional study",
          "Concurrent cohort study",
          "Retrospective cohort study",
          "Clinical trial"
        ],
        ans: 2,
        exp: "Using past baseline physical exam records from 1935 to track long-term disease outcomes up to 1977 constitutes a Retrospective Cohort Study."
      },
      {
        q: "Retrospective cohort studies are characterized by all of the following EXCEPT:",
        opts: [
          "The study groups are defined by exposed and non-exposed status",
          "Incidence rates can be directly compared",
          "The required sample size is smaller than that needed for a concurrent cohort study",
          "The required sample size is similar to that needed for a concurrent cohort study"
        ],
        ans: 2,
        exp: "Retrospective cohort studies require a sample size similar to prospective/concurrent cohort studies; sample size requirements are dictated by disease frequency and effect size, not direction of inquiry."
      },
      {
        q: "At an initial examination, migraine headache was found in 5 of 1,000 men and 10 of 1,000 women aged 30–35. The inference that women have twice the risk of developing migraine compared to men is:",
        opts: [
          "Correct",
          "Incorrect, because a ratio was used to compare rates",
          "Incorrect, because of failure to recognize cohort effect",
          "Incorrect, because of failure to distinguish between incidence and prevalence"
        ],
        ans: 3,
        exp: "The survey measured existing cases at a single point in time (Prevalence), not new onset cases (Incidence). Prevalence depends on both incidence and duration of disease."
      },
      {
        q: "All of the following are advantages of Case-Control studies EXCEPT:",
        opts: [
          "Useful for studying rare diseases",
          "Relative risk can be directly calculated",
          "Odds ratio can be calculated as an estimate of risk",
          "Cost-effective and quick to conduct"
        ],
        ans: 1,
        exp: "Relative Risk (RR) cannot be directly calculated in case-control studies because total population at risk and incidence rates are unknown. Odds Ratio (OR) is calculated instead."
      },
      {
        q: "A one-day census of inpatients in a mental hospital provides:",
        opts: [
          "Reliable information about the patients in that hospital at that specific time point",
          "Reliable estimates of seasonal factors in mental hospital admissions",
          "Definitive conclusions about all mental hospitals in India",
          "An accurate estimate of the overall distribution of mental illness in the general population"
        ],
        ans: 0,
        exp: "A one-day census is a point cross-sectional survey reflecting only the status of inpatients present in that specific institution at that exact point in time."
      },
      {
        q: "The incidence of carcinoma cervix in women with multiple sexual partners is 5 times higher than in those with a single partner. Based on this, what is the Attributable Risk (AR %)?",
        opts: [
          "20%",
          "40%",
          "50%",
          "80%"
        ],
        ans: 3,
        exp: "Attributable Risk Percent = [(RR - 1) / RR] × 100 = [(5 - 1) / 5] × 100 = (4 / 5) × 100 = 80%."
      },
      {
        q: "In a cohort study, 400 smokers (120 HTN) and 600 non-smokers (30 HTN) were followed up. What is the Risk Ratio in this study?",
        opts: [
          "0.06",
          "0.60",
          "6.0",
          "60.0"
        ],
        ans: 2,
        exp: "Incidence in smokers = 120/400 = 0.30. Incidence in non-smokers = 30/600 = 0.05. Risk Ratio = 0.30 / 0.05 = 6.0."
      },
      {
        q: "Studies show that 85% of cases of lung cancer in a population are attributable to cigarette smoking. This parameter measures:",
        opts: [
          "Incidence rate",
          "Relative risk",
          "Attributable risk",
          "Population attributable risk"
        ],
        ans: 2,
        exp: "Attributable risk expresses the proportion of disease in exposed individuals that can be directly attributed to the exposure."
      },
      {
        q: "If physicians have a higher index of suspicion for TB in children without a BCG scar than in vaccinated children, leading to an apparent association, this is due to:",
        opts: [
          "Selection bias",
          "Interviewer bias",
          "Surveillance / Diagnostic suspicion bias",
          "Non-response bias"
        ],
        ans: 2,
        exp: "Surveillance (Diagnostic Suspicion) bias occurs when exposed/unexposed subjects are monitored or investigated unequally by clinicians."
      },
      {
        q: "To investigate tobacco chewing and oral cancer, 30 of 50 patients were chewers compared to 10 of 50 controls. The Odds Ratio (OR) of oral cancer associated with tobacco chewing is:",
        opts: [
          "6.0",
          "60",
          "3.0",
          "Insufficient data"
        ],
        ans: 0,
        exp: "Cases: 30 chewers (a), 20 non-chewers (b). Controls: 10 chewers (c), 40 non-chewers (d). OR = (a × d) / (b × c) = (30 × 40) / (20 × 10) = 1200 / 200 = 6.0."
      },
      {
        q: "The classic Framingham Heart Study is a famous example of a:",
        opts: [
          "Case-control study",
          "Prospective cohort study",
          "Cross-sectional survey",
          "Randomized interventional trial"
        ],
        ans: 1,
        exp: "The Framingham Heart Study initiated in 1948 is the quintessential multi-generational prospective cohort study investigating cardiovascular risk factors."
      },
      {
        q: "Which of the following statements comparing Cohort and Case-Control studies is INCORRECT?",
        opts: [
          "A cohort study is generally more expensive than a case-control study",
          "A cohort study begins with exposed individuals, while a case-control study begins with diseased individuals",
          "A cohort study requires long follow-up periods compared to rapid results in case-control studies",
          "A cohort study is more appropriate than a case-control study for investigating rare diseases"
        ],
        ans: 3,
        exp: "Case-control studies are ideal for rare diseases. Cohort studies are unsuitable for rare diseases because massive sample sizes are required to observe enough cases."
      },
      {
        q: "For a community health physician planning preventive public health programs, which measure is most important?",
        opts: [
          "Relative risk",
          "Odds ratio",
          "Attributable risk",
          "Point prevalence"
        ],
        ans: 2,
        exp: "Attributable risk indicates the public health impact and the potential amount of disease that can be prevented by eliminating a risk factor."
      },
      {
        q: "Which research method includes ONLY individuals who are initially free of the disease of interest?",
        opts: [
          "Case-control study",
          "Case series study",
          "Prevalence survey",
          "Cohort study"
        ],
        ans: 3,
        exp: "Cohort studies recruit subjects who are free of the disease at baseline and categorize them by exposure status to observe incident cases."
      },
      {
        q: "Which statement regarding Odds Ratio (OR) is FALSE?",
        opts: [
          "It is always a positive number",
          "It can take a value of 0.3",
          "It can take a value of 3.0",
          "It is always greater than 1"
        ],
        ans: 3,
        exp: "Odds Ratio can be less than 1 (indicating a protective factor), equal to 1 (no association), or greater than 1 (risk factor). It is not restricted to >1."
      },
      {
        q: "An Odds Ratio (OR) equal to 1 indicates that the association between exposure and disease:",
        opts: [
          "Is strong and positive",
          "Is weak",
          "Is protective",
          "Does not exist (no association)"
        ],
        ans: 3,
        exp: "An Odds Ratio of 1.0 signifies that the odds of exposure among cases is equal to that among controls, indicating no statistical association."
      },
      {
        q: "Which type of bias can be minimized by standardizing and allowing equal interview time for all subjects?",
        opts: [
          "Berksonian bias",
          "Recall bias",
          "Selection bias",
          "Interviewer bias"
        ],
        ans: 3,
        exp: "Interviewer bias is minimized by standardizing questionnaires, training interviewers, blinding, and enforcing uniform interview duration."
      },
      {
        q: "Which procedure is ideal to ensure comparability between experimental and control groups in a clinical trial?",
        opts: [
          "Randomization",
          "Matching",
          "Stratification",
          "Crossover design"
        ],
        ans: 0,
        exp: "Randomization is the heart of an RCT; it ensures equal distribution of both known and unknown confounding variables between groups."
      },
      {
        q: "All of the following can be used as control groups in a study of a genetic disease EXCEPT:",
        opts: [
          "Hospital controls",
          "Sibling controls",
          "Neighborhood controls",
          "General population controls"
        ],
        ans: 1,
        exp: "Sibling controls share a significant genetic background with cases, leading to over-matching and masking true genetic exposure differences."
      },
      {
        q: "Which of the following is TRUE regarding Case-Control studies?",
        opts: [
          "Minimal problems with selection and recall bias",
          "Time-consuming and very expensive",
          "Allows direct measurement of disease incidence",
          "Suitable for investigating rare diseases"
        ],
        ans: 3,
        exp: "Case-control studies start with existing cases, making them uniquely suitable and efficient for studying rare diseases."
      },
      {
        q: "In a case-control study on OCP use and thromboembolism: 84 cases (50% OCP users) and 168 controls (14% OCP users). What is the estimated Odds Ratio?",
        opts: [
          "0.14",
          "6.0",
          "1.0",
          "Insufficient data"
        ],
        ans: 1,
        exp: "Cases: 42 OCP users (a), 42 non-users (b). Controls: 23.5 OCP users (c), 144.5 non-users (d). Odds Ratio = (42 × 144.5) / (42 × 23.5) = 144.5 / 23.5 ≈ 6.15."
      },
      {
        q: "The incidence of lung cancer among smokers is 10 per 1,000 and among non-smokers is 1 per 1,000. The Attributable Risk Percent (AR %) of lung cancer due to smoking is:",
        opts: [
          "10%",
          "90%",
          "1%",
          "100%"
        ],
        ans: 1,
        exp: "Attributable Risk % = [(Incidence in exposed - Incidence in unexposed) / Incidence in exposed] × 100 = [(10 - 1) / 10] × 100 = 90%."
      },
      {
        q: "All of the following study designs have the individual person as the unit of study EXCEPT:",
        opts: [
          "Cohort studies",
          "Case-control studies",
          "Cross-sectional studies",
          "Ecological studies"
        ],
        ans: 3,
        exp: "In Ecological (correlational) studies, the unit of observation and analysis is populations or groups of people, not individuals."
      },
      {
        q: "Match the type of study with its corresponding unit of study: A. Cohort study, B. Ecological study, C. RCT, D. Field trial.",
        opts: [
          "A–I, B–III, C–IV, D–II",
          "A–III, B–II, C–IV, D–I",
          "A–III, B–II, C–I, D–IV",
          "A–I, B–III, C–II, D–IV"
        ],
        ans: 1,
        exp: "Cohort study = Individual (III); Ecological study = Population (II); RCT = Patient (IV); Field Trial = Healthy volunteers (I)."
      },
      {
        q: "In a case-control study of oral contraceptives and breast cancer, all of the following statements are true EXCEPT:",
        opts: [
          "Controls should come from a population with similar potential risk for breast cancer",
          "Controls should exclude women taking OCPs at the time of the survey",
          "All controls need to be free of breast cancer",
          "The attributable risk of breast cancer resulting from OCPs can be directly measured"
        ],
        ans: 3,
        exp: "Attributable risk requires incidence rates in exposed and unexposed groups, which cannot be directly measured in a case-control study."
      },
      {
        q: "Which statement is NOT true regarding a Cohort Study?",
        opts: [
          "Provides direct measurement of disease incidence",
          "Indicated when there is good evidence of exposure-disease association",
          "Ideal design when the incidence of disease is very low among the exposed",
          "Requires significant time, resources, and funding"
        ],
        ans: 2,
        exp: "Cohort studies are inefficient and unsuitable when disease incidence is extremely low because massive sample sizes are required."
      },
      {
        q: "Association between CAD and smoking: Smokers (30 CAD, 20 no CAD), Non-smokers (20 CAD, 30 no CAD). The estimated Odds Ratio is:",
        opts: [
          "0.65",
          "0.80",
          "1.30",
          "2.25"
        ],
        ans: 3,
        exp: "Odds Ratio = (a × d) / (b × c) = (30 × 30) / (20 × 20) = 900 / 400 = 2.25."
      },
      {
        q: "In a prospective trial of 10,000 subjects, 6,000 received beta-carotene (3 developed lung cancer) and 4,000 did not (2 developed lung cancer). What is the interpretation?",
        opts: [
          "Beta-carotene is protective against lung cancer",
          "Beta-carotene is not protective against lung cancer",
          "Study design is insufficient to draw any conclusion",
          "Beta-carotene is strongly carcinogenic"
        ],
        ans: 1,
        exp: "Incidence in beta-carotene group = 3 / 6,000 = 0.0005. Incidence in control group = 2 / 4,000 = 0.0005. Relative Risk = 1.0, showing no protective effect."
      },
      {
        q: "Relative risk measures the strength of association between cause and disease. A Relative Risk of 1.0 indicates:",
        opts: [
          "Positive association",
          "Two-fold risk increase",
          "No association at all",
          "Four-fold risk increase"
        ],
        ans: 2,
        exp: "RR = 1.0 signifies identical risk in exposed and unexposed groups (absence of association)."
      },
      {
        q: "Relative Risk of a disease specifically measures the:",
        opts: [
          "Strength of association between suspected cause and effect",
          "Biological plausibility of the association",
          "Temporal sequence of cause and effect",
          "Specificity of the association"
        ],
        ans: 0,
        exp: "Relative Risk quantifies the magnitude and STRENGTH of the epidemiological association between exposure and outcome."
      },
      {
        q: "Obtaining smoking history of pregnant women during antenatal visits and subsequently correlating birth weights at delivery represents a:",
        opts: [
          "Clinical trial",
          "Cross-sectional study",
          "Prospective cohort study",
          "Case-control study"
        ],
        ans: 2,
        exp: "Recording exposure status baseline and tracking forward to observe pregnancy outcome defines a Prospective Cohort Study."
      },
      {
        q: "Which statement regarding Randomized Controlled Trials (RCTs) is FALSE?",
        opts: [
          "Results of subject attrition (loss to follow-up) must be analyzed",
          "Randomization is performed during the initial selection of subjects from the population",
          "Double blinding is the most common form of blinding used",
          "Crossover designs help eliminate ethical concerns of withholding treatment"
        ],
        ans: 1,
        exp: "Randomization is performed to ALLOCATE selected study participants into intervention and control groups, not during initial sampling/selection from the population."
      },
      {
        q: "Which of the following is an advantage of a Case-Control study over a Cohort study?",
        opts: [
          "Attributable risk can be directly calculated",
          "Odds ratio can be calculated as a risk estimate",
          "Ideal for studying rare exposure factors",
          "Information bias is completely absent"
        ],
        ans: 1,
        exp: "Case-control studies allow calculation of Odds Ratio (OR) without needing long follow-up or total population tracking."
      },
      {
        q: "Which statement is TRUE regarding Case-Control studies?",
        opts: [
          "Helpful for evaluation of rare diseases",
          "Extremely expensive and time-consuming",
          "Incidence rate can be directly measured",
          "Ideal for studying rare exposures"
        ],
        ans: 0,
        exp: "Case-control studies start with cases, making them optimal and efficient for evaluating rare diseases."
      },
      {
        q: "A key characteristic feature of a Case-Control study is that it:",
        opts: [
          "Proceeds from effect (disease) backward to cause (exposure)",
          "Requires tracking subjects forward over long periods",
          "Allows direct measurement of disease incidence",
          "Eliminates recall and selection biases completely"
        ],
        ans: 0,
        exp: "Case-control studies are retrospective in nature, moving backward from outcome/disease to past exposures."
      },
      {
        q: "Which statement regarding a Confounding Factor is TRUE?",
        opts: [
          "It is distributed equally between study and control groups",
          "It is independently an established risk factor for the disease",
          "It can be eliminated by selecting a small sample size",
          "It is an intermediate variable in the causal pathway"
        ],
        ans: 1,
        exp: "A confounding factor must be associated with the exposure AND be an independent risk factor for the disease (without being an intermediate step in the causal pathway)."
      },
      {
        q: "A 'Nested Case-Control Study' is conducted within a:",
        opts: [
          "Retrospective case series",
          "Prospective cohort study",
          "Descriptive ecological study",
          "Cross-sectional survey"
        ],
        ans: 1,
        exp: "A nested case-control study is performed inside an ongoing prospective cohort study using baseline data/specimens collected before disease onset."
      },
      {
        q: "Recall bias is most characteristically associated with which study design?",
        opts: [
          "Case-control study",
          "Prospective cohort study",
          "Randomized controlled trial",
          "Cross-sectional survey"
        ],
        ans: 0,
        exp: "Because cases with a disease remember past exposures more intensely than healthy controls, recall bias is a major hazard in Case-Control studies."
      },
      {
        q: "Incidence rate can be directly calculated in a:",
        opts: [
          "Case-control study",
          "Prospective cohort study",
          "Retrospective case series",
          "Cross-sectional study"
        ],
        ans: 1,
        exp: "Prospective cohort studies measure new cases over population-time at risk, enabling direct calculation of incidence."
      },
      {
        q: "Confounding bias can be controlled or reduced by all of the following methods EXCEPT:",
        opts: [
          "Matching",
          "Blinding",
          "Randomization",
          "Multivariate analysis"
        ],
        ans: 1,
        exp: "Blinding reduces observation/measurement bias. Confounding is controlled by Matching, Randomization, Restriction, Stratification, and Multivariate Analysis."
      },
      {
        q: "A researcher collects hospital data on disease 'X' and food industry data on population fat consumption. This study design is a(n):",
        opts: [
          "Experimental trial",
          "Ecological (correlational) study",
          "Clinical study",
          "Cross-sectional individual survey"
        ],
        ans: 1,
        exp: "Correlating population-level exposure data (fat consumption) with population-level outcome data (hospital disease rates) defines an Ecological Study."
      },
      {
        q: "A study suggested that beta-carotene reduces colon cancer, but the effect was actually due to high dietary fiber in the same subjects. Fiber acts as a:",
        opts: [
          "Confounding factor",
          "Misclassification bias",
          "Random error",
          "Sampling error"
        ],
        ans: 0,
        exp: "Dietary fiber is associated with beta-carotene intake and independently reduces colon cancer risk, confounding the apparent effect of beta-carotene."
      },
      {
        q: "Case-control studies are most appropriately used to study:",
        opts: [
          "Common infectious diseases",
          "Uncommon acute conditions",
          "Rare diseases",
          "Diseases with unknown symptoms"
        ],
        ans: 2,
        exp: "Case-control studies are the design of choice for studying rare diseases."
      },
      {
        q: "In a 10-year study: Smokers 400 (120 HTN = 30%), Non-smokers 600 (30 HTN = 5%). The Risk Ratio is:",
        opts: [
          "0.06",
          "0.60",
          "6.0",
          "60.0"
        ],
        ans: 2,
        exp: "Risk Ratio = 30% / 5% = 6.0."
      },
      {
        q: "In the UK, a study observed a correlation between increased asthma mortality and rising national anti-asthma drug sales. This is an example of a(n):",
        opts: [
          "Cohort study",
          "Case-control study",
          "Ecological study",
          "Experimental trial"
        ],
        ans: 2,
        exp: "Comparing aggregate population drug sales against national mortality statistics is an Ecological Study."
      },
      {
        q: "Incidence rate is determined by a:",
        opts: [
          "Prospective cohort study",
          "Case control study",
          "Cross-sectional survey",
          "Retrospective case series"
        ],
        ans: 0,
        exp: "Prospective cohort studies observe new cases over time to determine incidence."
      },
      {
        q: "Which of the following is NOT a true difference between Case-Control and Cohort studies?",
        opts: [
          "Case-control studies require more time to complete than cohort studies",
          "Cohorts are selected based on exposure status in cohort studies",
          "Cohort studies are generally prospective in direction of inquiry",
          "Case-control studies are preferred for rare diseases"
        ],
        ans: 0,
        exp: "Case-control studies are rapid and quick to complete. Cohort studies take significantly more time due to longitudinal follow-up."
      },
      {
        q: "Confounding can be controlled in study design or analysis by all EXCEPT:",
        opts: [
          "Matching",
          "Blinding",
          "Randomization",
          "Multivariate analysis"
        ],
        ans: 1,
        exp: "Blinding prevents observer/subject bias, not confounding."
      },
      {
        q: "A Case-Control study is classified under which type of epidemiological design?",
        opts: [
          "Descriptive study",
          "Analytical observational study",
          "Longitudinal prospective study",
          "Experimental intervention trial"
        ],
        ans: 1,
        exp: "Case-control studies are observational analytical studies."
      },
      {
        q: "An analytical study in which the population or community is the unit of study is a(n):",
        opts: [
          "Cross-sectional study",
          "Ecological study",
          "Case-control study",
          "Cohort study"
        ],
        ans: 1,
        exp: "Ecological studies use populations/groups as units of study."
      },
      {
        q: "A Cross-Sectional Study is also commonly known as a:",
        opts: [
          "Longitudinal study",
          "Prospective study",
          "Retrospective cohort study",
          "Prevalence study"
        ],
        ans: 3,
        exp: "Cross-sectional studies measure existing cases at a single point in time, earning the title Prevalence Study."
      },
      {
        q: "Which of the following is NOT an analytical observational study?",
        opts: [
          "Case-control study",
          "Cohort study",
          "Randomized Controlled Trial (RCT)",
          "Cross-sectional analytical study"
        ],
        ans: 2,
        exp: "RCT is an experimental study design involving investigator intervention, not an observational analytical study."
      },
      {
        q: "Odds Ratio is calculated in case-control studies as an estimate of:",
        opts: [
          "Relative risk",
          "Incidence rate",
          "Prevalence rate",
          "Attributable risk"
        ],
        ans: 0,
        exp: "Odds Ratio provides a reliable estimate of Relative Risk when the disease under study is rare."
      },
      {
        q: "In a study establishing smoking as a risk factor, 30 of 50 smokers developed disease vs. 10 of 50 non-smokers. What is the Odds Ratio?",
        opts: [
          "3",
          "6",
          "5",
          "10"
        ],
        ans: 1,
        exp: "Cases: 30 smokers, 10 non-smokers. Controls: 20 smokers, 40 non-smokers. OR = (30 × 40) / (10 × 20) = 1200 / 200 = 6."
      },
      {
        q: "Which of the following is NOT an analytical study design?",
        opts: [
          "Case-control study",
          "Cohort study",
          "Ecological study",
          "Field trials"
        ],
        ans: 3,
        exp: "Field trials are experimental studies, not observational analytical studies."
      },
      {
        q: "Which statement is TRUE regarding Case-Control studies?",
        opts: [
          "Not possible for rare diseases",
          "Odds ratio cannot be calculated",
          "Attributable risk cannot be directly calculated",
          "Bias is entirely absent"
        ],
        ans: 2,
        exp: "Attributable risk requires absolute incidence rates, which cannot be directly derived from case-control studies."
      },
      {
        q: "Features of Case-Control studies include:",
        opts: [
          "Useful for studying rare diseases and multiple potential risk factors",
          "Large sample sizes always required",
          "Association measured directly by Relative Risk",
          "Higher accuracy than prospective cohort studies"
        ],
        ans: 0,
        exp: "Case-control studies excel at investigating rare diseases and evaluating multiple exposures for a single disease."
      },
      {
        q: "A lower incidence of colon cancer in vegetarians was attributed to beta-carotene, but was actually due to high dietary fiber. This is an example of a:",
        opts: [
          "Multifactorial causation",
          "Direct causal association",
          "Confounding factor",
          "Common association"
        ],
        ans: 2,
        exp: "High fiber intake acts as a confounding variable."
      },
      {
        q: "Berksonian Bias (hospital admission rate bias) is a classic type of:",
        opts: [
          "Selection bias",
          "Interviewer bias",
          "Information bias",
          "Recall bias"
        ],
        ans: 0,
        exp: "Berksonian bias is a selection bias arising when hospitalized cases and controls have different admission rates."
      },
      {
        q: "A researcher correlated fatty food intake and obesity-related disease using food manufacturer data and hospital data. This study is an:",
        opts: [
          "Ecological study",
          "Cross-sectional study",
          "Psephological study",
          "Experimental study"
        ],
        ans: 0,
        exp: "Using aggregate population-level data makes it an Ecological Study."
      },
      {
        q: "Confounding can be controlled/removed by:",
        opts: [
          "Matching cases and controls",
          "Stratification during analysis",
          "Multivariate analysis",
          "All of the above"
        ],
        ans: 3,
        exp: "Confounding can be controlled in study design (restriction, matching, randomization) and analysis (stratification, multivariate modeling)."
      },
      {
        q: "Relative Risk is directly calculated in a:",
        opts: [
          "Cross-sectional study",
          "Cohort study",
          "Case-control study",
          "Ecological study"
        ],
        ans: 1,
        exp: "Cohort studies allow direct calculation of incidence rates and Relative Risk."
      },
      {
        q: "Attributable Risk measures the:",
        opts: [
          "Fatality rate of a disease",
          "Ratio of risks between exposed and unexposed",
          "Risk difference between exposed and unexposed groups",
          "Communicability index of an infection"
        ],
        ans: 2,
        exp: "Attributable Risk = Incidence in exposed - Incidence in unexposed (Risk Difference)."
      },
      {
        q: "Berksonian bias occurs due to:",
        opts: [
          "Presence of confounding factors in cases and controls",
          "Interviewers questioning cases more intensely than controls",
          "Different admission rates to hospital for different diseases",
          "Better memory recall by diseased individuals"
        ],
        ans: 2,
        exp: "Berksonian bias arises because hospital controls do not represent the general population due to differential hospital admission rates."
      },
      {
        q: "Which statement is TRUE about a Cohort Study?",
        opts: [
          "Proceeds from disease backward to risk factor",
          "Proceeds from effect to cause",
          "Not associated with attributable risk",
          "Demonstrates temporal sequence and antecedent causation"
        ],
        ans: 3,
        exp: "Cohort studies establish clear temporal sequence (exposure precedes outcome / antecedent causation)."
      },
      {
        q: "Population Attributable Risk (PAR) is defined as the:",
        opts: [
          "Risk of disease among exposed relative to unexposed",
          "Difference in risk between exposed and unexposed groups",
          "Estimate of the disease burden in the population that would be eliminated if the risk factor were removed",
          "Extent to which disease is present in a hospital sample"
        ],
        ans: 2,
        exp: "PAR quantifies the reduction in total population disease incidence if the exposure were completely eliminated."
      },
      {
        q: "All of the following are true regarding Cohort Studies EXCEPT:",
        opts: [
          "Requires a large number of subjects",
          "Expensive to conduct",
          "Ideal for studying rare exposures",
          "Requires very little time to complete"
        ],
        ans: 3,
        exp: "Cohort studies require long follow-up periods and are inherently time-consuming."
      },
      {
        q: "Relative Risk (RR) is defined mathematically as:",
        opts: [
          "Incidence among exposed / Incidence among non-exposed",
          "Incidence among exposed / Total population risk",
          "Incidence among exposed - Incidence among non-exposed",
          "Odds of exposure in cases / Odds of exposure in controls"
        ],
        ans: 0,
        exp: "Relative Risk = Risk in exposed / Risk in unexposed."
      },
      {
        q: "The analytical study design where the population is the unit of study is a(n):",
        opts: [
          "Cross-sectional study",
          "Ecological study",
          "Case-control study",
          "Cohort study"
        ],
        ans: 1,
        exp: "Ecological study uses population groups as study units."
      },
      {
        q: "Which of the following is NOT an analytical study design?",
        opts: [
          "Case-control study",
          "Cohort study",
          "Ecological study",
          "Field trial"
        ],
        ans: 3,
        exp: "Field trials are experimental studies."
      },
      {
        q: "A Case-Control Study is categorized as a(n):",
        opts: [
          "Descriptive study",
          "Analytical observational study",
          "Longitudinal prospective study",
          "Experimental trial"
        ],
        ans: 1,
        exp: "Case-control studies are analytical observational studies."
      },
      {
        q: "Matching in case-control studies is performed to eliminate:",
        opts: [
          "Confounding factors",
          "Selection bias",
          "Observation bias",
          "Sampling error"
        ],
        ans: 0,
        exp: "Matching controls for confounding factors."
      },
      {
        q: "If the Relative Risk of a disease for a given exposure is 1.0, it implies:",
        opts: [
          "No association between exposure and disease",
          "Positive causal association",
          "Negative protective association",
          "Strong statistical dependence"
        ],
        ans: 0,
        exp: "RR = 1.0 indicates no association."
      },
      {
        q: "Relative Risk is expressed as a ratio of:",
        opts: [
          "Incidence among non-exposed / Incidence among exposed",
          "(Incidence non-exposed / Incidence exposed) × 100",
          "(Incidence exposed / Incidence non-exposed) × 100",
          "Incidence among exposed / Incidence among non-exposed"
        ],
        ans: 3,
        exp: "RR = Incidence among exposed / Incidence among unexposed."
      },
      {
        q: "Attributable Risk Percent is calculated as:",
        opts: [
          "[(Incidence in exposed - Incidence in unexposed) / Incidence in exposed] × 100",
          "[(Incidence in unexposed - Incidence in exposed) / Incidence in unexposed] × 100",
          "Incidence in exposed / Incidence in unexposed",
          "Incidence in unexposed / Incidence in exposed"
        ],
        ans: 0,
        exp: "Attributable Risk % = [(I_exp - I_unexp) / I_exp] × 100."
      },
      {
        q: "Incidence rate is directly measured by a:",
        opts: [
          "Case-control study",
          "Cohort study",
          "Cross-sectional study",
          "Crossover trial"
        ],
        ans: 1,
        exp: "Cohort studies measure incidence rate."
      },
      {
        q: "A Cohort Study does NOT feature:",
        opts: [
          "High cost and long follow-up",
          "Usefulness for chronic diseases",
          "Direct calculation of incidence",
          "Starting the study with diseased individuals"
        ],
        ans: 3,
        exp: "Cohort studies start with exposed and unexposed healthy individuals, not diseased individuals."
      },
      {
        q: "A Case-Control Study estimates:",
        opts: [
          "Odds Ratio",
          "Odds Ratio and Attributable Risk",
          "Relative Risk, Attributable Risk, and PAR",
          "Incidence Rate and Relative Risk"
        ],
        ans: 0,
        exp: "Case-control studies directly estimate only the Odds Ratio."
      },
      {
        q: "Which statement regarding Case-Control studies is correct?",
        opts: [
          "Ideal for studying rare diseases",
          "Allows direct calculation of incidence rate",
          "Used to formulate clinical drug dosages",
          "Takes long follow-up periods to obtain results"
        ],
        ans: 0,
        exp: "Case-control studies are ideal for rare diseases."
      },
      {
        q: "Which statement is TRUE regarding Case-Control studies?",
        opts: [
          "Useful for rare diseases",
          "Incidence can be directly calculated",
          "It is a prospective study",
          "It is a longitudinal follow-up study"
        ],
        ans: 0,
        exp: "Case-control studies are uniquely suited for rare diseases."
      },
      {
        q: "All of the following are advantages of Case-Control studies EXCEPT:",
        opts: [
          "Relatively inexpensive and quick",
          "Allows investigation of multiple potential risk factors",
          "No ethical issues of withholding treatment",
          "Easily distinguishes between true causal factors and associated non-causal variables"
        ],
        ans: 3,
        exp: "Distinguishing true cause from association is difficult in case-control studies due to recall and selection biases."
      },
      {
        q: "All of the following are true regarding a Confounding Factor EXCEPT:",
        opts: [
          "Associated with the exposure under investigation",
          "Equally distributed in study and control groups",
          "Independently associated with both exposure and disease",
          "Can be controlled by matching in case-control studies"
        ],
        ans: 1,
        exp: "Confounders are unequally distributed between exposed/cases and unexposed/controls; if equally distributed, confounding disappears."
      },
      {
        q: "Which parameter is most appropriate to determine the public health contribution/impact of a risk factor?",
        opts: [
          "Relative risk",
          "Attributable risk",
          "Absolute risk",
          "Odds ratio"
        ],
        ans: 1,
        exp: "Attributable risk reflects the public health impact of removing a risk factor."
      },
      {
        q: "What is NOT true about a Cross-Sectional study?",
        opts: [
          "Also called a prevalence study",
          "Directly proves definitive cause-and-effect etiology",
          "Shows disease distribution patterns",
          "Provides a snapshot of a population at one point in time"
        ],
        ans: 1,
        exp: "Cross-sectional studies evaluate exposure and outcome simultaneously, making it difficult to establish temporal sequence and prove causality."
      },
      {
        q: "Incidence rate is calculated by a:",
        opts: [
          "Retrospective case-control study",
          "Cross-sectional study",
          "Prospective cohort study",
          "Prevalence survey"
        ],
        ans: 2,
        exp: "Prospective cohort studies measure incidence rate."
      },
      {
        q: "Odds Ratio is an estimate of:",
        opts: [
          "Relative risk",
          "Attributable risk",
          "Prevalence rate",
          "Incidence rate"
        ],
        ans: 0,
        exp: "Odds Ratio estimates Relative Risk in case-control studies."
      },
      {
        q: "Regarding Case-Control studies, which statement is TRUE?",
        opts: [
          "Useful for studying rare diseases",
          "Incidence can be directly calculated",
          "Takes a long time for follow-up results",
          "Relative risk can be directly calculated"
        ],
        ans: 0,
        exp: "Case-control studies are efficient and optimal for rare diseases."
      },
      {
        q: "Case-control studies do NOT provide any of the following EXCEPT:",
        opts: [
          "Attributable risk",
          "Prevalence of disease",
          "Incidence of disease",
          "Odds ratio"
        ],
        ans: 3,
        exp: "Case-control studies directly provide the Odds Ratio."
      },
      {
        q: "Calculate the Relative Risk for a population where disease incidence among exposed is 20 per 1,000 and non-exposed is 4 per 1,000:",
        opts: [
          "16",
          "0.5",
          "24",
          "5"
        ],
        ans: 3,
        exp: "Relative Risk = Incidence in exposed / Incidence in unexposed = 20 / 4 = 5."
      },
      {
        q: "Attributable risk gives a better idea of the:",
        opts: [
          "Strength of association between cause and effect",
          "Etiological role of a factor",
          "Diagnostic accuracy of a test",
          "Potential public health impact of removing a disease risk factor"
        ],
        ans: 3,
        exp: "Attributable risk quantifies the potential public health impact of preventive measures."
      },
      {
        q: "The 'Healthy Worker Effect' is a classic form of:",
        opts: [
          "Selection bias",
          "Recall bias",
          "Confounding bias",
          "Berksonian bias"
        ],
        ans: 0,
        exp: "Healthy Worker Effect is a selection bias occurring because employed workers usually exhibit lower mortality rates than the general population."
      },
      {
        q: "Which statement is TRUE regarding Cross-Sectional epidemiological studies?",
        opts: [
          "Ideal for studying rare diseases",
          "Suitable for studying chronic conditions in a population",
          "Involves long follow-up of few subjects",
          "Extremely expensive"
        ],
        ans: 1,
        exp: "Cross-sectional studies measure prevalent existing cases, making them suitable for studying chronic conditions."
      },
      {
        q: "Bias arising from incorrect interpretation of laboratory results or inter-observer variation is termed:",
        opts: [
          "Selection bias",
          "Sampling bias",
          "Observation / Measurement bias",
          "Recall bias"
        ],
        ans: 2,
        exp: "Observer/Measurement bias arises from instrument inaccuracies, laboratory errors, or inter-observer variations."
      },
      {
        q: "The strength of association between an exposure and disease is most commonly indicated by:",
        opts: [
          "Relative risk",
          "Attributable risk",
          "Population attributable risk",
          "Prevalence rate"
        ],
        ans: 0,
        exp: "Relative Risk (RR) is the primary measure of the STRENGTH of association."
      },
      {
        q: "What is the formula for calculating Odds Ratio in a 2x2 contingency table?",
        opts: [
          "ad / bc",
          "ab / cd",
          "ac / bd",
          "bc / ad"
        ],
        ans: 0,
        exp: "Odds Ratio = (a × d) / (b × c) or ad/bc."
      },
      {
        q: "What is the Odds Ratio formula when cases with risk factor = a, cases without risk factor = b, controls with risk factor = c, controls without risk factor = d?",
        opts: [
          "ad / bc",
          "ab / cd",
          "ac / bd",
          "bc / ad"
        ],
        ans: 0,
        exp: "OR = (a × d) / (b × c) = ad/bc."
      },
      {
        q: "True about case-control study all EXCEPT:",
        opts: [
          "Quick and relatively inexpensive",
          "Allows direct measurement of disease incidence rate",
          "Proceeds from effect (disease) to cause (exposure)",
          "Allows calculation of Odds Ratio"
        ],
        ans: 1,
        exp: "Incidence rate cannot be directly calculated in case-control studies because total population at risk is unknown."
      },
      {
        q: "Incidence of a disease is directly measured by a:",
        opts: [
          "Case-control study",
          "Cohort study",
          "Cross-sectional study",
          "None of these"
        ],
        ans: 1,
        exp: "Cohort studies follow exposed and unexposed populations forward over time to directly measure incident cases."
      },
      {
        q: "Attributable risk can be directly calculated from a:",
        opts: [
          "Cohort study",
          "Case-control study",
          "Cross-sectional study",
          "Ecological survey"
        ],
        ans: 0,
        exp: "Attributable risk requires absolute incidence rates in exposed and unexposed groups, which are directly measured in a cohort study."
      },
      {
        q: "Which statement is TRUE regarding a Cohort Study?",
        opts: [
          "Requires few subjects",
          "Incidence rate can be directly calculated",
          "Proceeds from effect backward to cause",
          "Odds ratio is the primary measure calculated"
        ],
        ans: 1,
        exp: "Cohort studies follow subjects forward in time from exposure to disease development, enabling direct computation of incidence."
      },
      {
        q: "Odds ratio is an indirect estimate of:",
        opts: [
          "Relative risk",
          "Prevalence rate",
          "Attributable risk",
          "Incidence rate"
        ],
        ans: 0,
        exp: "In case-control studies, the Odds Ratio (OR) serves as an indirect estimate of Relative Risk (RR), especially when disease frequency is low."
      },
      {
        q: "A study evaluating alcohol intake recorded over 10 years and the subsequent development of hepatic disease is a:",
        opts: [
          "Cohort study",
          "Case-control study",
          "Randomized controlled trial",
          "Cross-sectional survey"
        ],
        ans: 0,
        exp: "Tracking individuals with known exposure (alcohol) forward over 10 years to measure disease occurrence (liver disease) is a prospective Cohort Study."
      },
      {
        q: "In a double-blind clinical drug trial:",
        opts: [
          "Each patient receives a placebo",
          "Each patient receives double treatment",
          "Neither the patient nor the doctor knows which treatment the patient is receiving",
          "The patients do not know they are in a drug trial"
        ],
        ans: 2,
        exp: "Double-blinding ensures that neither the participant nor the evaluating physician knows which intervention is administered, eliminating observer and subject bias."
      },
      {
        q: "All of the following are true in a Randomized Controlled Trial (RCT) EXCEPT:",
        opts: [
          "Baseline characteristics of intervention are similar in both arms",
          "Investigator bias is minimized by double blinding",
          "Sample size depends on the hypothesis",
          "Dropouts from the trial should be excluded from the analysis"
        ],
        ans: 3,
        exp: "According to Intention-to-Treat (ITT) principles, dropouts and non-compliant subjects must be retained in the final analysis to avoid breaking baseline randomization."
      },
      {
        q: "What is the primary purpose of a control group in an experimental study?",
        opts: [
          "Provides an ethical alternative for patients refusing active treatment",
          "Increases sample size and statistical power",
          "Helps eliminate alternative explanations (confounding/bias) for the results",
          "Reduces Type II error"
        ],
        ans: 2,
        exp: "The control group serves as a baseline to isolate the true effect of the intervention from confounding factors and natural disease progression."
      },
      {
        q: "What is the primary purpose of randomization in a clinical trial?",
        opts: [
          "To equalize the distribution of extraneous/confounding variables between groups to guard against bias",
          "To allow inferential statistics to be used",
          "To guard against placebo effects",
          "To satisfy ethical guidelines"
        ],
        ans: 0,
        exp: "Randomization allocates participants into groups randomly, ensuring both known and unknown confounders are distributed equally."
      },
      {
        q: "A pharmaceutical company selects 24 hypertensive patients randomly divided into 2 groups of 12. One receives a new drug, the other a placebo. Neither patients nor doctors know who gets what. Blood pressures are measured after 1 month. This study is a:",
        opts: [
          "Randomized controlled clinical trial",
          "Crossover trial",
          "Single blind experiment",
          "Prospective observational study"
        ],
        ans: 0,
        exp: "Random allocation, placebo control, and double blinding define a Randomized Controlled Trial (RCT)."
      },
      {
        q: "Intention-to-treat (ITT) analysis is performed in which study design?",
        opts: [
          "Cohort study",
          "Survival analysis studies",
          "Randomized controlled trials",
          "Multiple time series studies"
        ],
        ans: 2,
        exp: "Intention-to-treat (ITT) analysis is practiced in RCTs to include all randomized subjects regardless of compliance or dropouts."
      },
      {
        q: "“Random” in randomization within a clinical trial means that every individual has an:",
        opts: [
          "Equal but unknown chance",
          "Unequal and unknown chance",
          "Unequal but known chance",
          "Equal and known chance of allocation"
        ],
        ans: 3,
        exp: "Randomization ensures that every subject has an equal and known chance of being assigned to any study arm."
      },
      {
        q: "The major purpose of random assignment in a clinical trial is to:",
        opts: [
          "Ensure study subjects represent the general population",
          "Facilitate double blinding",
          "Facilitate measurement of outcome variables",
          "Ensure that study groups are comparable on baseline characteristics"
        ],
        ans: 3,
        exp: "Random assignment balances both known and unknown baseline characteristics between experimental and control arms."
      },
      {
        q: "Which one of the following statements regarding pre-post clinical trial is most appropriate?",
        opts: [
          "They cannot be randomized",
          "They are useful in studies involving mortality",
          "They use the patient as his or her own control",
          "They are usually easier to interpret than parallel trials"
        ],
        ans: 2,
        exp: "In a pre-post trial design, measurements are taken before and after intervention on the same individuals, so each patient acts as their own control."
      },
      {
        q: "The heart of a randomized controlled trial is:",
        opts: [
          "Protocol",
          "Intervention",
          "Randomization",
          "Blinding"
        ],
        ans: 2,
        exp: "Randomization is the defining hallmark and core heart of an RCT that separates experimental trials from observational studies."
      },
      {
        q: "All of the following are Experimental / Interventional study designs EXCEPT:",
        opts: [
          "Randomized controlled trials",
          "Field trials",
          "Community trials",
          "Ecological studies"
        ],
        ans: 3,
        exp: "Ecological studies are observational analytical studies, whereas RCTs, field trials, and community trials are experimental/interventional studies."
      },
      {
        q: "In a controlled trial to compare two treatments, the main purpose of randomization is to ensure that:",
        opts: [
          "The two groups will be similar in prognostic factors",
          "The clinician does not know which treatment the subjects will receive",
          "The sample may be referred to a known population",
          "The clinician can predict in advance which treatment the subjects will receive"
        ],
        ans: 0,
        exp: "Randomization guarantees that baseline prognostic factors (both recognized and unrecognized) are distributed equally between arms."
      },
      {
        q: "In a randomized controlled trial, the essential purpose of randomization is:",
        opts: [
          "To produce double blinding",
          "To decrease the follow-up period",
          "To eliminate selection bias",
          "To decrease the sample size"
        ],
        ans: 2,
        exp: "Randomization eliminates selection bias in allocating participants into study arms."
      },
      {
        q: "All are true about Experimental trials EXCEPT:",
        opts: [
          "Double blinding cannot be performed in animal trials",
          "All animal trials are unethical",
          "Interim analysis cannot be performed",
          "They are always prospective in design"
        ],
        ans: 1,
        exp: "Stating that 'all animal trials are unethical' is incorrect; animal experiments are widely conducted under strict institutional ethical guidelines."
      },
      {
        q: "Efficacy of a new drug A is compared with an existing drug B in which phase of clinical trial?",
        opts: [
          "Clinical trial phase I",
          "Clinical trial phase II",
          "Clinical trial phase III",
          "Clinical trial phase IV"
        ],
        ans: 2,
        exp: "Phase III clinical trials compare the efficacy and safety of a new intervention against current standard therapy or placebo."
      },
      {
        q: "The gold standard study design for clinical research synthesis is:",
        opts: [
          "Randomized double-blind trial",
          "Systematic meta-analysis",
          "Ecological study",
          "Retrospective cohort study"
        ],
        ans: 1,
        exp: "Systematic review and meta-analysis of high-quality RCTs occupies the highest level of evidence in clinical research."
      },
      {
        q: "About RCT all are true EXCEPT:",
        opts: [
          "Baseline characteristics are comparable",
          "Bias is eliminated by double blinding",
          "Sample size depends on the hypothesis/type of study",
          "Dropouts are excluded from the final analysis"
        ],
        ans: 3,
        exp: "Excluding dropouts violates Intention-to-Treat analysis principles."
      },
      {
        q: "Maximum tolerated dose and human pharmacokinetics of a new drug are evaluated in:",
        opts: [
          "Phase 1",
          "Phase 2",
          "Phase 3",
          "Phase 4"
        ],
        ans: 0,
        exp: "Phase 1 trials evaluate safety, tolerability, pharmacokinetics, and maximum tolerated dose in healthy volunteers."
      },
      {
        q: "Selection bias in clinical trials can be eliminated by:",
        opts: [
          "Randomization",
          "Single blinding",
          "Double blinding",
          "Matching"
        ],
        ans: 0,
        exp: "Randomization removes selection bias during participant allocation."
      },
      {
        q: "Randomized controlled trials include all of the following EXCEPT:",
        opts: [
          "Clinical trials",
          "Preventive trials",
          "Before-and-after comparison studies without control",
          "Evaluation of Health Services"
        ],
        ans: 2,
        exp: "Uncontrolled before-and-after studies lack a randomized parallel control group."
      },
      {
        q: "In Randomized Controlled Trials, randomization is an attempt to eliminate:",
        opts: [
          "Selection bias",
          "Outcome bias",
          "Uncontrolled trials",
          "Natural experiments"
        ],
        ans: 0,
        exp: "Randomization prevents selection bias."
      },
      {
        q: "All of the following are true regarding RCT EXCEPT:",
        opts: [
          "Double blinding is done to remove investigator bias",
          "Dropout results are excluded from the study",
          "Randomization is the heart of a controlled trial",
          "First step in RCT is drawing up a detailed protocol"
        ],
        ans: 1,
        exp: "Dropouts must be included under Intention-to-Treat analysis."
      },
      {
        q: "In a randomized controlled trial, randomization is performed to avoid:",
        opts: [
          "Selection bias",
          "Observer’s bias",
          "Interviewer’s bias",
          "Recall bias"
        ],
        ans: 0,
        exp: "Randomization guards against allocation/selection bias."
      },
      {
        q: "Double-blind study means:",
        opts: [
          "Observer is blind about the study",
          "Person or group being observed is blind about the study",
          "Both observer and person/group being observed are blind about treatment allocation",
          "Interpreters and analyzer are blind about the study"
        ],
        ans: 2,
        exp: "Double blinding keeps both participants and trial investigators/evaluators unaware of treatment assignment."
      },
      {
        q: "The most difficult Bradford Hill criterion to establish Causal Association in disease etiology is:",
        opts: [
          "Temporality",
          "Strength of association",
          "Specificity of association",
          "Biological plausibility"
        ],
        ans: 2,
        exp: "Specificity of association is difficult to satisfy in chronic non-communicable diseases with multifactorial etiologies."
      },
      {
        q: "Which of the following study designs is best for establishing causation?",
        opts: [
          "Case-control study",
          "Cohort study",
          "Randomized controlled trials",
          "Case-series study"
        ],
        ans: 2,
        exp: "Experimental RCTs provide the strongest evidence for proving causal inference."
      },
      {
        q: "An advertisement stated that 2,000 sore throat patients took a new drug and 94% became asymptomatic in 4 days. The claim that the medicine is effective is:",
        opts: [
          "Correct",
          "Incorrect because conclusion is not based on a rate",
          "Incorrect due to cohort effect",
          "Incorrect because no control or comparison group was involved"
        ],
        ans: 3,
        exp: "Without a control group, natural recovery cannot be differentiated from true drug efficacy."
      },
      {
        q: "To test the association between a risk factor and disease, which of the following is the WEAKEST study design?",
        opts: [
          "Case-control study",
          "Ecological study",
          "Cohort study",
          "Cross-sectional study"
        ],
        ans: 1,
        exp: "Ecological studies rely on population-level aggregate data and are susceptible to ecological fallacy, making them the weakest for testing causality."
      },
      {
        q: "Of the observational study designs available to test risk factor association, the BEST design is:",
        opts: [
          "Case-control study",
          "Ecological study",
          "Cohort study",
          "Cross-sectional study"
        ],
        ans: 2,
        exp: "Cohort studies establish clear temporal sequence and directly measure incidence and relative risk."
      },
      {
        q: "In establishing a Causal Association, the MOST ESSENTIAL and mandatory criterion is:",
        opts: [
          "Consistency of relationship",
          "Temporal relationship (temporality)",
          "Duration of relationship",
          "Strength of relationship"
        ],
        ans: 1,
        exp: "Temporality (cause precedes effect) is the only indispensable Bradford Hill criterion."
      },
      {
        q: "The single most important measure to establish a causal relationship is:",
        opts: [
          "Consistency",
          "Temporality",
          "Biological plausibility",
          "Dose-response relationship"
        ],
        ans: 1,
        exp: "Temporality is obligatory for causal inference."
      },
      {
        q: "Suspected cause preceding the observed effect in time is an example of:",
        opts: [
          "Coherence",
          "Temporality",
          "Biological plausibility",
          "Specificity"
        ],
        ans: 1,
        exp: "This is the definition of Temporality."
      },
      {
        q: "Current smokers have higher lung cancer risk than ex-smokers (and risk decreases upon quitting). Which causality criterion is satisfied here?",
        opts: [
          "Temporal relationship",
          "Consistency",
          "Strength of association",
          "Reversibility / Reversible association"
        ],
        ans: 3,
        exp: "Risk reduction following exposure cessation demonstrates Reversibility."
      },
      {
        q: "Association of high-altitude geographic areas with endemic goiter is an example of an:",
        opts: [
          "Direct causal association",
          "Indirect association",
          "Temporal association",
          "Spurious association"
        ],
        ans: 1,
        exp: "High altitude is indirectly associated with goiter because mountainous soil/water is depleted of iodine (the true direct cause)."
      },
      {
        q: "Infections transmitted to humans from vertebrate animals are known as:",
        opts: [
          "Exotic infections",
          "Anthropozoonoses",
          "Zooanthroponoses",
          "Epizootic"
        ],
        ans: 1,
        exp: "Anthropozoonoses are zoonotic infections transmitted from animals to humans (e.g., Rabies, Brucellosis)."
      },
      {
        q: "“Endemic Disease” implies that a disease:",
        opts: [
          "Occurs clearly in excess of normal expectancy",
          "Is constantly present in a given population group or area",
          "Exhibits seasonal fluctuations only",
          "Is prevalent exclusively among animals"
        ],
        ans: 1,
        exp: "Endemic refers to the constant presence or usual prevalence of a disease in a defined population or region."
      },
      {
        q: "Occurrence of a disease in a haphazard, irregular, and isolated pattern is known as:",
        opts: [
          "Endemic",
          "Epidemic",
          "Sporadic",
          "Pandemic"
        ],
        ans: 2,
        exp: "Sporadic refers to scattered, isolated cases occurring infrequently."
      },
      {
        q: "Sentinel surveillance is performed primarily to detect:",
        opts: [
          "Missing number of cases (hidden disease burden)",
          "Total population cases",
          "Incidence rate of acute disease",
          "Environmental factors"
        ],
        ans: 0,
        exp: "Sentinel surveillance monitors selected reporting units to estimate total and hidden/missing disease rates."
      },
      {
        q: "HIV cases reported across multiple continents worldwide represent a(n):",
        opts: [
          "Endemic",
          "Epidemic",
          "Pandemic",
          "Sporadic"
        ],
        ans: 2,
        exp: "A worldwide epidemic spanning multiple continents is a Pandemic."
      },
      {
        q: "All of the following are goals of Sentinel Surveillance EXCEPT:",
        opts: [
          "Method for identifying missing cases",
          "Supplementing routine notification",
          "Estimating disease prevalence in total population",
          "Estimating the case fatality rate of a disease"
        ],
        ans: 3,
        exp: "Sentinel surveillance estimates prevalence and missing cases, not case fatality rates."
      },
      {
        q: "The ability of an infectious agent to invade, establish, and multiply in a host is termed:",
        opts: [
          "Pathogenicity",
          "Infectivity",
          "Virulence",
          "Communicability"
        ],
        ans: 1,
        exp: "Infectivity is the ability of an infectious agent to invade and produce infection in a host."
      },
      {
        q: "Pandemics of Influenza are caused by which type of Influenza virus?",
        opts: [
          "Hepatitis B",
          "Influenza A",
          "Influenza B",
          "Influenza C"
        ],
        ans: 1,
        exp: "Influenza A undergoes major antigenic shifts, triggering worldwide pandemics."
      },
      {
        q: "Post-exposure prophylaxis / vaccination is routinely administered in:",
        opts: [
          "Typhoid",
          "Rabies",
          "Mumps",
          "Rubella"
        ],
        ans: 1,
        exp: "Rabies vaccine is administered post-exposure due to its long incubation period."
      },
      {
        q: "Diseases that are infectious during the incubatory phase (before clinical onset) include:",
        opts: [
          "Measles, Mumps, and Polio",
          "Tetanus and Rabies",
          "Tuberculosis and Leprosy",
          "Cholera and Typhoid"
        ],
        ans: 0,
        exp: "Measles, Mumps, Pertussis, and Polio are actively communicable during the late incubation period before symptoms appear."
      },
      {
        q: "Hospital-acquired infection of a surgical wound is mostly transmitted by:",
        opts: [
          "Doctor",
          "Patient",
          "Airborne route",
          "Instruments"
        ],
        ans: 3,
        exp: "Inadequately sterilized surgical instruments and equipment are a primary vehicle for surgical site nosocomial infections."
      },
      {
        q: "Subclinical (inapparent) infection is NOT seen in:",
        opts: [
          "Rabies",
          "AIDS",
          "Polio",
          "Hepatitis A"
        ],
        ans: 0,
        exp: "Rabies infection is 100% clinically overt and fatal once symptoms manifest; it does not produce subclinical or inapparent infections."
      },
      {
        q: "Hospital-acquired infections occurring in patients after admission are termed:",
        opts: [
          "Emporiatric infections",
          "Nosocomial infections",
          "Iatrogenic infections",
          "Epornithic infections"
        ],
        ans: 1,
        exp: "Nosocomial infections are infections acquired in a healthcare facility that were neither present nor incubating at the time of admission."
      },
      {
        q: "A disease imported into a country where it was not previously present is termed a(n):",
        opts: [
          "Epornithic disease",
          "Zoonotic disease",
          "Exotic disease",
          "Epizootic disease"
        ],
        ans: 2,
        exp: "An exotic disease is one imported into a country or region in which it does not normally occur (e.g., Yellow fever in India)."
      },
      {
        q: "Soil is an important environmental reservoir for all of the following EXCEPT:",
        opts: [
          "Brucellosis",
          "Coccidioidomycosis",
          "Anthrax",
          "Tetanus"
        ],
        ans: 0,
        exp: "Brucellosis is a zoonosis maintained in animal reservoirs (cattle, sheep, goats); soil is not a reservoir for Brucella species."
      },
      {
        q: "The time taken for 50% of infected individuals to develop clinical disease following exposure is the:",
        opts: [
          "Incubation period",
          "Median incubation period",
          "Generation time",
          "Secondary attack rate"
        ],
        ans: 1,
        exp: "Median incubation period is the time required for 50% of infected cases to show clinical signs or symptoms."
      },
      {
        q: "In a 6-member family (parents + 4 children aged 2–6 years), 1 child (3 yrs) is fully vaccinated for age; 3 siblings are unimmunized. On Aug 12, 1 unimmunized child got measles. By Aug 18, the other 2 unimmunized siblings also got measles. What is the Secondary Attack Rate (SAR)?",
        opts: [
          "Zero",
          "33%",
          "66%",
          "100%"
        ],
        ans: 3,
        exp: "Primary case = 1 child. Susceptible contacts = 2 unimmunized siblings (parents and vaccinated child are immune). Secondary cases = 2. SAR = (2 / 2) × 100 = 100%."
      },
      {
        q: "A village has 100 under-five children. Measles vaccine coverage is 60%. Following a primary measles case, 26 children developed measles. Calculate the Secondary Attack Rate (SAR):",
        opts: [
          "25%",
          "40%",
          "50%",
          "65%"
        ],
        ans: 3,
        exp: "Total children = 100. Immune = 60. Susceptible = 40. Primary case = 1 child. Susceptible contacts remaining = 40 - 1 = 39. Secondary cases = 25. SAR = (25 / 39) × 100 ≈ 64.1% (~65%)."
      },
      {
        q: "Generation time in epidemiology is defined as the:",
        opts: [
          "Interval between marriage and birth of first child",
          "Interval of time between receipt of infection by a host and maximal infectivity of the host",
          "Interval of time between primary case and secondary cases",
          "Interval between invasion by agent and first clinical symptom"
        ],
        ans: 1,
        exp: "Generation time is defined as the time interval between receipt of infection and peak/maximum infectivity of the host."
      },
      {
        q: "All of the following are used as proxy operational measures for incubation period EXCEPT:",
        opts: [
          "Latent period",
          "Period of communicability",
          "Serial interval",
          "Generation time"
        ],
        ans: 1,
        exp: "Period of communicability measures the duration during which an agent can be transmitted, not an operational proxy for incubation period."
      },
      {
        q: "Soil acts as a reservoir of infection for all of the following EXCEPT:",
        opts: [
          "Tetanus",
          "Anthrax",
          "Coccidioidomycosis",
          "Dracunculiasis"
        ],
        ans: 3,
        exp: "Dracunculiasis (Guinea worm disease) is transmitted via drinking water containing infected Cyclops copepods, not soil."
      },
      {
        q: "A family consists of 2 parents and 6 susceptible children. A primary case of measles occurs, followed by 3 secondary cases. What is the Secondary Attack Rate?",
        opts: [
          "60%",
          "38%",
          "67%",
          "50%"
        ],
        ans: 0,
        exp: "Primary case = 1 child. Susceptible contacts remaining = 5 children. Secondary cases = 3. SAR = (3 / 5) × 100 = 60%."
      },
      {
        q: "The denominator while calculating the Secondary Attack Rate (SAR) includes:",
        opts: [
          "All people living in the next fifty houses",
          "All close contacts",
          "All susceptible individuals amongst close contacts",
          "All susceptible individuals in the entire village"
        ],
        ans: 2,
        exp: "Denominator for SAR = Total exposed close contacts minus those already immune or primary cases (i.e. total susceptible close contacts)."
      },
      {
        q: "Serial interval is defined as:",
        opts: [
          "Time gap between primary case and secondary case symptom onset",
          "Time gap between index case and primary case",
          "Time taken from receipt of infection to maximum infectivity",
          "Time taken from infection until a person infects another"
        ],
        ans: 0,
        exp: "Serial interval is the time gap between clinical symptom onset in the primary case and symptom onset in the secondary case."
      },
      {
        q: "Which of the following diseases is NOT transmitted by fomites?",
        opts: [
          "AIDS (HIV infection)",
          "Typhoid fever",
          "Diarrheal illness",
          "Hepatitis A"
        ],
        ans: 0,
        exp: "HIV is fragile in the environment and transmitted via blood, body fluids, sexual contact, or vertical route; it is not transmitted by inanimate objects/fomites."
      },
      {
        q: "Serial interval means:",
        opts: [
          "Time difference between symptom onset in primary and secondary cases",
          "Longest incubation period",
          "Shortest incubation period",
          "Extrinsic incubation period in vector"
        ],
        ans: 0,
        exp: "Serial interval is the time gap between primary case symptom onset and secondary case symptom onset."
      },
      {
        q: "The time interval between receipt of infection by a host and maximum infectivity of that host is known as:",
        opts: [
          "Generation time",
          "Incubation period",
          "Serial interval",
          "Secondary attack rate"
        ],
        ans: 0,
        exp: "This is the classic definition of Generation Time."
      },
      {
        q: "Generation time in epidemiology is defined as:",
        opts: [
          "Interval between marriage and first child birth",
          "Time interval between receipt of infection by host and maximal infectivity of host",
          "Time interval between primary case and secondary cases",
          "Time interval between exposure and first symptom"
        ],
        ans: 1,
        exp: "Generation time is the interval between receipt of infection and maximal infectivity."
      },
      {
        q: "Transmission of lymphatic filariasis (Wuchereria bancrofti in Culex mosquito) is an example of:",
        opts: [
          "Propagative transmission",
          "Cyclical transmission",
          "Cyclo-developmental transmission",
          "Cyclo-propagative transmission"
        ],
        ans: 2,
        exp: "Microfilariae undergo structural development into L3 infective larvae without numerical multiplication in Culex mosquitoes (Cyclo-developmental)."
      },
      {
        q: "The following infectious diseases are communicable during the later part of their incubation period EXCEPT:",
        opts: [
          "Measles",
          "Whooping Cough (Pertussis)",
          "Hepatitis A",
          "Typhoid fever"
        ],
        ans: 3,
        exp: "Typhoid fever organism shedding begins with the onset of clinical fever/illness, not during the incubation period."
      },
      {
        q: "Which of the following statements about a 'Reservoir' of infection is INCORRECT?",
        opts: [
          "Reservoir can transmit infection to a susceptible host",
          "“Reservoir” and “Source” of infection are completely synonymous",
          "Non-living environmental matter (e.g. soil) can be a reservoir",
          "Animals can serve as a reservoir"
        ],
        ans: 1,
        exp: "Source (immediate origin) and Reservoir (natural habitat where agent lives/multiplies) are distinct epidemiological concepts and not always synonymous."
      },
      {
        q: "The gap in time between the onset of clinical disease in the primary case and secondary case is called:",
        opts: [
          "Serial interval",
          "Generation time",
          "Incubation period",
          "Communicable period"
        ],
        ans: 0,
        exp: "Serial interval measures the time gap between primary and secondary case clinical onsets."
      },
      {
        q: "Which of the following statements regarding the 'Incubation Period' is INCORRECT?",
        opts: [
          "It is the time interval between invasion by agent and appearance of first symptom",
          "During IP, the infectious agent multiplies inside host tissues",
          "Factors such as infective dose and portal of entry determine IP",
          "Infectious diseases are never communicable during the incubation period"
        ],
        ans: 3,
        exp: "In several diseases (e.g. Measles, Mumps, Pertussis, Hepatitis A), pathogen shedding and transmission occur during the late incubation period."
      },
      {
        q: "The time interval between infection of a vector and the vector becoming infective is termed:",
        opts: [
          "Intrinsic incubation period",
          "Extrinsic incubation period",
          "Generation time",
          "Serial interval"
        ],
        ans: 1,
        exp: "Extrinsic incubation period is the time required for an organism to complete development or multiplication inside an arthropod vector."
      },
      {
        q: "The time interval between infection of a human host and appearance of first symptoms is termed:",
        opts: [
          "Intrinsic incubation period",
          "Extrinsic incubation period",
          "Generation time",
          "Serial interval"
        ],
        ans: 0,
        exp: "Intrinsic incubation period is the incubation period occurring within the human/definitive host."
      },
      {
        q: "Isolation of cases is recommended and effective for disease control in:",
        opts: [
          "Diphtheria",
          "Tuberculosis",
          "Cholera",
          "Tetanus"
        ],
        ans: 0,
        exp: "Isolation is effective for high-visibility infections with short communicability like Diphtheria."
      },
      {
        q: "Sex ratio in demographic statistics is expressed as:",
        opts: [
          "Number of females per 1,000 males",
          "Number of males per 1,000 females",
          "Percentage of females in total population",
          "Females per 100 males"
        ],
        ans: 0,
        exp: "In Indian demographic statistics, Sex Ratio is defined as the number of females per 1,000 males in the population."
      },
      {
        q: "Isolation is strictly advised for public health containment in:",
        opts: [
          "Diphtheria",
          "Pneumonic plague",
          "Measles",
          "All of the above"
        ],
        ans: 3,
        exp: "Isolation is indicated for highly communicable droplet/airborne pathogens like Diphtheria, Pneumonic Plague, and Measles."
      },
      {
        q: "Isolation of patient is advised in:",
        opts: [
          "Poliomyelitis",
          "Diphtheria",
          "Leprosy",
          "HIV"
        ],
        ans: 1,
        exp: "Diphtheria mandates strict isolation until two consecutive negative nose/throat cultures are obtained."
      },
      {
        q: "A Healthy Carrier state is characteristically observed in:",
        opts: [
          "Poliomyelitis",
          "Tetanus",
          "Rabies",
          "Pertussis"
        ],
        ans: 0,
        exp: "Polio features a high proportion of healthy/inapparent subclinical carriers (over 90-95% of infections)."
      },
      {
        q: "Which of the following diseases has a short incubation period (< 10 days)?",
        opts: [
          "Cholera",
          "Measles",
          "Rubella",
          "Mumps"
        ],
        ans: 0,
        exp: "Cholera has an extremely short incubation period ranging from a few hours to 5 days (median 1–2 days)."
      },
      {
        q: "Isolation is indicated as an effective measure in the control of:",
        opts: [
          "Measles",
          "Tuberculosis",
          "Typhoid",
          "Malaria"
        ],
        ans: 0,
        exp: "Isolation during the early infectious stage of Measles prevents airborne spread to susceptible contacts."
      },
      {
        q: "Healthy carrier state is characteristically seen in:",
        opts: [
          "Diphtheria",
          "Tuberculosis",
          "Tetanus",
          "Rabies"
        ],
        ans: 0,
        exp: "Diphtheria features asymptomatic healthy throat and nasal carriers."
      },
      {
        q: "Healthy carrier state occurs in:",
        opts: [
          "Cholera",
          "Tuberculosis",
          "Diabetes",
          "Rabies"
        ],
        ans: 0,
        exp: "Cholera produces healthy/inapparent subclinical carriers during epidemic outbreaks."
      },
      {
        q: "The presence of an infectious arthropod agent (e.g. lice) on skin, clothes, or bedding is termed:",
        opts: [
          "Infection",
          "Infestation",
          "Contamination",
          "Contagion"
        ],
        ans: 1,
        exp: "Infestation is the lodgment, attachment, and reproduction of external arthropods on the host body or clothing."
      },
      {
        q: "The gap in time between the onset of primary case and secondary case is called:",
        opts: [
          "Serial interval",
          "Generation time",
          "Communicable period",
          "Median incubation period"
        ],
        ans: 0,
        exp: "Serial interval is the time gap between symptom onset in the primary case and the secondary case."
      },
      {
        q: "Isolation is useful for the control of:",
        opts: [
          "Diphtheria",
          "Hepatitis A",
          "Typhoid",
          "Poliomyelitis"
        ],
        ans: 0,
        exp: "Diphtheria isolation prevents airborne droplet spread to susceptible contacts."
      },
      {
        q: "All of the following are used as proxy operational measures for incubation period EXCEPT:",
        opts: [
          "Latent period",
          "Period of communicability",
          "Serial interval",
          "Generation time"
        ],
        ans: 1,
        exp: "Period of communicability measures the duration of infectiousness, not incubation time."
      },
      {
        q: "The duration of Quarantine for exposed contacts should be equal to the:",
        opts: [
          "Minimum incubation period",
          "Maximum incubation period of the disease",
          "Period of communicability",
          "Median incubation period"
        ],
        ans: 1,
        exp: "Quarantine is enforced for a period equal to the maximum recognized incubation period of the disease."
      },
      {
        q: "The interval between primary and secondary case clinical onset is called:",
        opts: [
          "Generation time",
          "Serial interval",
          "Incubation period",
          "Lead time"
        ],
        ans: 1,
        exp: "Serial interval is the time between primary and secondary case symptom onset."
      },
      {
        q: "The first case of a disease that comes to the notice of the physician or investigator is the:",
        opts: [
          "Primary case",
          "Secondary case",
          "Index case",
          "Referral case"
        ],
        ans: 2,
        exp: "The Index Case is the first case registered or brought to the attention of the investigator."
      },
      {
        q: "Applications of knowing the Incubation Period include all of the following EXCEPT:",
        opts: [
          "To differentiate primary case from secondary cases",
          "To determine duration of isolation",
          "To determine duration of quarantine",
          "To measure the case fatality rate of the disease"
        ],
        ans: 3,
        exp: "Incubation period helps determine quarantine, isolation, and source tracking, but does not determine case fatality rate."
      },
      {
        q: "Chronic carrier state occurs in:",
        opts: [
          "Malaria",
          "Poliomyelitis",
          "Measles",
          "Tetanus"
        ],
        ans: 0,
        exp: "Plasmodium vivax/ovale hypnozoite liver stages cause chronic relapsing carrier states."
      },
      {
        q: "The time between receipt of infection and maximum infectivity is known as:",
        opts: [
          "Incubation period",
          "Serial interval",
          "Generation time",
          "Communicable period"
        ],
        ans: 2,
        exp: "Generation time is the interval between receipt of infection and peak infectivity."
      },
      {
        q: "Serial interval is defined as the:",
        opts: [
          "Time between infection invasion and first symptom",
          "Time between symptom onset of primary case and secondary case",
          "Time between infection and peak infectivity",
          "Duration of transmission"
        ],
        ans: 1,
        exp: "Serial interval is the time gap between primary case symptom onset and secondary case symptom onset."
      },
      {
        q: "All of the following regarding Period of Isolation are correct EXCEPT:",
        opts: [
          "Measles – Up to 3 days after onset of rash",
          "Chickenpox – Up to 6 days after onset of rash",
          "Herpes zoster – Up to 6 days after onset of rash",
          "Rubella – Until 7 days after appearance of rash"
        ],
        ans: 0,
        exp: "For Measles, standard public health isolation guidelines advise isolation for 7 days after the appearance of the rash."
      },
      {
        q: "Man is a DEAD-END HOST for which of the following diseases?",
        opts: [
          "Tetanus and Measles",
          "Measles and Yellow fever",
          "Tetanus and Yellow fever",
          "Rabies and Tetanus"
        ],
        ans: 3,
        exp: "Humans are dead-end hosts for Rabies and Tetanus because human-to-human transmission does not occur."
      },
      {
        q: "All of the following are used as proxy operational measures for incubation period EXCEPT:",
        opts: [
          "Latent period",
          "Period of communicability",
          "Serial interval",
          "Generation time"
        ],
        ans: 1,
        exp: "Period of communicability measures duration of transmission, not incubation period."
      },
      {
        q: "Man is a dead-end host for:",
        opts: [
          "Tetanus and Rabies",
          "Measles",
          "Pertussis",
          "Diphtheria"
        ],
        ans: 0,
        exp: "Tetanus and Rabies do not undergo human-to-human transmission."
      },
      {
        q: "Which of the following carriers excrete infectious agents for indefinite long-term periods?",
        opts: [
          "Incubatory carrier",
          "Convalescent carrier",
          "Healthy carrier",
          "Chronic carrier"
        ],
        ans: 3,
        exp: "Chronic carriers excrete infectious pathogens indefinitely or over long periods (months to years)."
      },
      {
        q: "Vertical transmission is seen in which of the following diseases?",
        opts: [
          "Herpes simplex",
          "Leprosy",
          "Tetanus",
          "Whooping cough"
        ],
        ans: 0,
        exp: "Herpes simplex is transmitted vertically from mother to fetus/neonate across the placenta or during passage through the birth canal."
      },
      {
        q: "A patient will NOT shed infectious organisms during which stage?",
        opts: [
          "Latent infection",
          "Incubation period",
          "Carrier State",
          "Convalescence"
        ],
        ans: 0,
        exp: "In a latent infection, the pathogen remains dormant in host tissues without active replication or organism shedding."
      },
      {
        q: "Isolation is strictly required until negative cultures are obtained in:",
        opts: [
          "Diphtheria",
          "Polio",
          "Hepatitis-A",
          "Tuberculosis"
        ],
        ans: 0,
        exp: "Diphtheria isolation guidelines mandate isolation until two consecutive nasopharyngeal cultures taken 24 hours apart prove negative."
      },
      {
        q: "Herd immunity is NOT observed in which of the following infections?",
        opts: [
          "Polio",
          "Tetanus",
          "Measles",
          "Diphtheria"
        ],
        ans: 1,
        exp: "Tetanus is a non-communicable environmental clostridial infection; high population immunity does not protect an unimmunized individual."
      },
      {
        q: "Which pair of terms CANNOT be used synonymously in epidemiology?",
        opts: [
          "Source and Reservoir",
          "Index and primary case",
          "Latent infection and subclinical infection",
          "Serial interval and incubation period"
        ],
        ans: 0,
        exp: "Source refers to the immediate origin of infection, whereas Reservoir is the natural habitat where the agent lives and multiplies."
      },
      {
        q: "Serial interval is defined as:",
        opts: [
          "Time between onset of primary case and onset of secondary case",
          "Interval of time between receipt of infection by a host and maximal infectivity",
          "Duration during which an infectious agent may be transferred",
          "Time interval between invasion by an agent and appearance of first symptom"
        ],
        ans: 0,
        exp: "Serial interval is the time gap between symptom onset in the primary case and symptom onset in the secondary case."
      },
      {
        q: "Communicability of an infectious disease is best determined by:",
        opts: [
          "Relative risk",
          "Primary attack rate",
          "Attributable risk",
          "Secondary attack rate"
        ],
        ans: 3,
        exp: "Secondary Attack Rate (SAR) quantifies the spread of infection among susceptible close contacts, measuring communicability."
      },
      {
        q: "Biological transmission by vector includes all of the following EXCEPT:",
        opts: [
          "Developmental alone",
          "Propagative",
          "Cyclopropagative",
          "Cyclodevelopmental"
        ],
        ans: 0,
        exp: "Biological vector transmission is classified into propagative, cyclo-developmental, and cyclo-propagative modes."
      },
      {
        q: "Man is a DEAD-END HOST with no further transmission in all EXCEPT:",
        opts: [
          "Rabies",
          "Tetanus",
          "Malaria",
          "Japanese encephalitis"
        ],
        ans: 2,
        exp: "Humans serve as an active reservoir for human Plasmodium species (Malaria) via Anopheles mosquito bites, whereas humans are dead-end hosts for Rabies, Tetanus, and JE."
      },
      {
        q: "A carrier who acquires an infection directly from another carrier is termed a:",
        opts: [
          "Incubatory carrier",
          "Paradoxical carrier",
          "Convalescent carrier",
          "Pseudo carrier"
        ],
        ans: 1,
        exp: "A paradoxical carrier acquires the infectious agent from another carrier rather than from a clinical patient."
      },
      {
        q: "Carriers play NO ROLE in the transmission of which disease?",
        opts: [
          "Cholera",
          "Measles",
          "Diphtheria",
          "Typhoid"
        ],
        ans: 1,
        exp: "Measles features no human carrier state; infection is always clinically overt."
      },
      {
        q: "The time interval between the onset of the primary case and the secondary case is called:",
        opts: [
          "Incubation period",
          "Serial interval",
          "Generation time",
          "Communicable period"
        ],
        ans: 1,
        exp: "Serial interval measures the time between clinical onset in the primary case and clinical onset in the secondary case."
      },
      {
        q: "Chronic carrier state is characteristically seen in:",
        opts: [
          "Typhoid fever",
          "Measles",
          "Rabies",
          "Tetanus"
        ],
        ans: 0,
        exp: "Typhoid fever establishes a chronic gallbladder carrier state in 2–5% of infected individuals."
      },
      {
        q: "Carriers are NOT found in:",
        opts: [
          "Diphtheria",
          "Measles",
          "Cholera",
          "Hepatitis B"
        ],
        ans: 1,
        exp: "Measles has no human carrier state."
      },
      {
        q: "The time interval between receipt of infection by a host and maximal infectivity of that host is known as:",
        opts: [
          "Incubation period",
          "Serial interval",
          "Generation time",
          "Communicable period"
        ],
        ans: 2,
        exp: "Generation time is defined as the time between receipt of infection and the point of maximum infectivity of the host."
      },
      {
        q: "The first registered case of a disease that comes to the notice of the physician or investigator is the:",
        opts: [
          "Primary case",
          "Index case",
          "Secondary case",
          "Referral case"
        ],
        ans: 1,
        exp: "The Index Case is the first case to come to the attention of the health authority or investigator."
      },
      {
        q: "Vertical transmission occurs via which route?",
        opts: [
          "Transplacental",
          "Fecal-oral",
          "Droplet nuclei",
          "Fomites"
        ],
        ans: 0,
        exp: "Transplacental transmission is the classic vertical route from mother to fetus."
      },
      {
        q: "Plasmodium species in the Anopheles mosquito undergo which type of biological transmission?",
        opts: [
          "Cyclopropagative",
          "Cyclodevelopmental",
          "Propagative",
          "Mechanical"
        ],
        ans: 0,
        exp: "Plasmodium undergoes both cyclical morphological development and sexual multiplication in mosquito vectors (Cyclopropagative)."
      },
      {
        q: "The median incubation period is defined as:",
        opts: [
          "The time required for 50% of cases to occur following exposure",
          "The average time between primary and secondary cases",
          "The total duration of communicability",
          "The longest observed incubation period"
        ],
        ans: 0,
        exp: "Median incubation period is the time by which 50% of exposed individuals develop symptoms."
      },
      {
        q: "Serial interval measures:",
        opts: [
          "Gap between primary and secondary case onset",
          "Gap between disease onset and death",
          "Time for primary case recovery",
          "None of the above"
        ],
        ans: 0,
        exp: "Serial interval is the time gap between symptom onset in the primary case and the secondary case."
      },
      {
        q: "Man serves as an intermediate (secondary) host in:",
        opts: [
          "Malaria",
          "Hydatid disease",
          "Both Malaria and Hydatid disease",
          "Neither"
        ],
        ans: 2,
        exp: "Humans act as intermediate hosts for Plasmodium (asexual cycle in humans) and Echinococcus granulosus (hydatid cyst in humans)."
      },
      {
        q: "Serial interval is the time interval between:",
        opts: [
          "Onset of primary case and secondary case",
          "Invasion of infection and appearance of first symptom",
          "Infection and maximum infectivity",
          "Primary case and death"
        ],
        ans: 0,
        exp: "Serial interval is the time difference between clinical onset in primary and secondary cases."
      },
      {
        q: "The interval between invasion by an infectious agent and appearance of the first sign or symptom is the:",
        opts: [
          "Incubation period",
          "Serial interval",
          "Generation time",
          "Latent period"
        ],
        ans: 0,
        exp: "Definition of the Incubation Period."
      },
      {
        q: "Complete control/clearance of an outbreak is declared when no new case is reported for:",
        opts: [
          "Single incubation period",
          "Equal to generation time",
          "Twice the maximum incubation period of the disease",
          "Three times the median incubation period"
        ],
        ans: 2,
        exp: "An outbreak is declared controlled when no new case arises for twice the maximum incubation period since the last reported case."
      },
      {
        q: "Biological vector transmission includes:",
        opts: [
          "Propagative, Cyclo-developmental, and Cyclo-propagative",
          "Direct contact and droplet spread",
          "Transplacental and transmammary",
          "Fomites and vehicle transmission"
        ],
        ans: 0,
        exp: "Biological vector transmission encompasses propagative, cyclo-developmental, and cyclo-propagative mechanisms."
      },
      {
        q: "Cyclo-developmental transmission (development without multiplication) is seen in:",
        opts: [
          "Wuchereria bancrofti in Culex mosquito",
          "Plasmodium in Anopheles",
          "Yersinia pestis in rat flea",
          "Dengue virus in Aedes"
        ],
        ans: 0,
        exp: "Microfilariae develop structurally into L3 larvae without numerical multiplication in the Culex mosquito (Cyclo-developmental)."
      },
      {
        q: "Propagative transmission (multiplication without structural development) is seen in:",
        opts: [
          "Yersinia pestis in rat flea",
          "Wuchereria bancrofti in Culex",
          "Plasmodium in Anopheles",
          "Guinea worm in Cyclops"
        ],
        ans: 0,
        exp: "Yersinia pestis multiplies numerically in the rat flea proventriculus without changing its stage/morphology (Propagative)."
      },
      {
        q: "Direct transmission includes all of the following EXCEPT:",
        opts: [
          "Direct contact",
          "Droplet spread",
          "Vector-borne transmission",
          "Transplacental transmission"
        ],
        ans: 2,
        exp: "Vector-borne transmission is an indirect transmission mechanism."
      },
      {
        q: "Indirect transmission includes:",
        opts: [
          "Vehicle-borne and Vector-borne transmission",
          "Direct contact",
          "Droplet infection",
          "Contact with soil"
        ],
        ans: 0,
        exp: "Vehicle-borne (water, food, milk) and Vector-borne transmission are indirect routes."
      },
      {
        q: "Transovarian transmission of pathogen to vector offspring is seen in:",
        opts: [
          "Rickettsia rickettsii in Ticks",
          "Anopheles mosquito",
          "Culex mosquito",
          "Housefly"
        ],
        ans: 0,
        exp: "Rickettsiae pass transovarially from female ticks to offspring."
      },
      {
        q: "Dynamic equilibrium of an infectious disease in a community where it persists at a steady state is:",
        opts: [
          "Endemicity",
          "Epidemicity",
          "Pandemicity",
          "Sporadic"
        ],
        ans: 0,
        exp: "Endemic refers to the constant presence or usual prevalence of a disease within a given geographic area."
      },
      {
        q: "An unusually high occurrence of a disease clearly in excess of normal expectancy in a region is a(n):",
        opts: [
          "Epidemic",
          "Endemic",
          "Pandemic",
          "Sporadic"
        ],
        ans: 0,
        exp: "An Epidemic is defined as the occurrence of disease cases in a community clearly in excess of normal expectancy."
      },
      {
        q: "An epidemic affecting a large proportion of the population over multiple countries or continents is a(n):",
        opts: [
          "Pandemic",
          "Endemic",
          "Sporadic",
          "Epizootic"
        ],
        ans: 0,
        exp: "A Pandemic is an epidemic that spreads worldwide or across international borders."
      },
      {
        q: "Disease cases occurring irregularly, haphazardly, and infrequently from time to time are:",
        opts: [
          "Sporadic",
          "Endemic",
          "Epidemic",
          "Holoendemic"
        ],
        ans: 0,
        exp: "Sporadic refers to scattered, isolated cases occurring intermittently."
      },
      {
        q: "An outbreak of disease in an animal population is termed:",
        opts: [
          "Epizootic",
          "Enzootic",
          "Zoonosis",
          "Epornithic"
        ],
        ans: 0,
        exp: "An outbreak of disease in animals equivalent to an epidemic in humans is an Epizootic."
      },
      {
        q: "Endemic disease occurrence in animal populations is termed:",
        opts: [
          "Enzootic",
          "Epizootic",
          "Zoonosis",
          "Epornithic"
        ],
        ans: 0,
        exp: "Enzootic refers to the constant presence of a disease in an animal population."
      },
      {
        q: "An epidemic outbreak occurring specifically in bird populations is termed:",
        opts: [
          "Epornithic",
          "Epizootic",
          "Enzootic",
          "Zoonosis"
        ],
        ans: 0,
        exp: "Epornithic describes an epidemic outbreak in bird populations."
      },
      {
        q: "Infection transmitted naturally between vertebrate animals and man is a:",
        opts: [
          "Zoonosis",
          "Epizootic",
          "Enzootic",
          "Anthroponosis"
        ],
        ans: 0,
        exp: "Zoonosis refers to infections naturally transmissible between vertebrate animals and humans (e.g., Rabies, Brucellosis)."
      },
      {
        q: "Infection transmitted from humans to vertebrate animals is termed:",
        opts: [
          "Zooanthroponosis",
          "Anthropozoonosis",
          "Amphixenosis",
          "Enzootic"
        ],
        ans: 0,
        exp: "Zooanthroponosis (reverse zoonosis) is transmission from humans to animals (e.g., Human TB in cattle)."
      },
      {
        q: "Infection transmitted from animals to humans is termed:",
        opts: [
          "Anthropozoonosis",
          "Zooanthroponosis",
          "Amphixenosis",
          "Epizootic"
        ],
        ans: 0,
        exp: "Anthropozoonosis is transmission from animals to humans (e.g., Rabies, Brucellosis)."
      },
      {
        q: "Infection maintained in both humans and animals and transmissible in either direction is:",
        opts: [
          "Amphixenosis",
          "Anthropozoonosis",
          "Zooanthroponosis",
          "Epizootic"
        ],
        ans: 0,
        exp: "Amphixenosis refers to infections naturally maintained in both humans and animals (e.g., Trypanosoma cruzi)."
      },
      {
        q: "The resistance of a population group to the invasion and spread of an infectious agent based on the immunity of a high proportion of individuals is:",
        opts: [
          "Herd immunity",
          "Active immunity",
          "Passive immunity",
          "Cellular immunity"
        ],
        ans: 0,
        exp: "Herd immunity protects unimmunized individuals when a high percentage of the community is immune."
      },
      {
        q: "Herd immunity depends on all of the following EXCEPT:",
        opts: [
          "High proportion of immune individuals in the population",
          "Uniform spread and mixing of immune subjects in the community",
          "Occurrence of subclinical or carrier states",
          "Absence of non-human animal reservoirs"
        ],
        ans: 2,
        exp: "Subclinical/carrier shedding can bypass herd immunity. Herd immunity requires high coverage, human-to-human transmission, and absence of animal reservoirs."
      },
      {
        q: "Cold Chain system maintains vaccine potency from manufacturer to user. Which vaccine is MOST SENSITIVE TO HEAT?",
        opts: [
          "OPV (Oral Polio Vaccine)",
          "BCG",
          "TT",
          "Hepatitis B"
        ],
        ans: 0,
        exp: "Oral Polio Vaccine (OPV) is the most heat-sensitive vaccine and requires storage at sub-zero temperatures (-20°C)."
      },
      {
        q: "Which vaccine is MOST SENSITIVE TO FREEZING (must never be frozen)?",
        opts: [
          "Hepatitis B / Tetanus Toxoid (TT) / DPT",
          "OPV",
          "Measles",
          "BCG"
        ],
        ans: 0,
        exp: "Hepatitis B, DPT, and TT contain aluminum adjuvants that are damaged by freezing."
      },
      {
        q: "Antisera (heterologous immune serum) is commonly produced in:",
        opts: [
          "Horse",
          "Guinea pig",
          "Rabbit",
          "Rat"
        ],
        ans: 0,
        exp: "Hyperimmunized horses are the primary source for producing therapeutic antitoxins and heterologous antisera."
      },
      {
        q: "Which adjuvant is standardly used in DPT and Hepatitis B vaccines?",
        opts: [
          "Aluminium phosphate / Aluminium hydroxide",
          "Silica",
          "Magnesium",
          "Manganese"
        ],
        ans: 0,
        exp: "Aluminium salts act as mineral adjuvants to enhance immune response in DPT and Hepatitis B vaccines."
      },
      {
        q: "Which of the following is a LIVE ATTENUATED vaccine?",
        opts: [
          "Sabin polio vaccine",
          "Salk polio vaccine",
          "Hepatitis B vaccine",
          "Killed Rabies vaccine"
        ],
        ans: 0,
        exp: "Sabin vaccine is a Live Attenuated Oral Polio Vaccine (OPV). Salk is a killed injectable vaccine (IPV)."
      },
      {
        q: "Vaccine-Associated Paralytic Poliomyelitis (VAPP) is a rare adverse event associated with:",
        opts: [
          "Sabin polio vaccine (OPV)",
          "Salk polio vaccine (IPV)",
          "Measles vaccine",
          "DPT vaccine"
        ],
        ans: 0,
        exp: "Live Sabin OPV carries a minimal risk of neuroreversion causing VAPP."
      },
      {
        q: "Which nutrient / fluid is recognized as the 'first immunization' of a newborn baby?",
        opts: [
          "Colostrum",
          "OPV",
          "BCG",
          "Glucose water"
        ],
        ans: 0,
        exp: "Colostrum contains rich Secretory IgA and bioactive immunoglobulins, acting as the baby's natural 'first immunization'."
      },
      {
        q: "At what temperature must Oral Polio Vaccine (OPV) be stored at the regional cold store level for long-term storage?",
        opts: [
          "-15°C to -20°C",
          "+2°C to +8°C",
          "+15°C to +20°C",
          "Room temperature"
        ],
        ans: 0,
        exp: "OPV requires deep freezing (-15°C to -20°C) for long-term storage at regional cold store facilities."
      },
      {
        q: "At the primary health centre (PHC) level, vaccines are stored in:",
        opts: [
          "Ice Lined Refrigerator (ILR) and Deep Freezer",
          "Cold boxes",
          "Walk-in coolers",
          "Vaccine carriers"
        ],
        ans: 0,
        exp: "ILRs and Deep Freezers are the essential cold chain equipment installed at PHCs."
      },
      {
        q: "In an Ice Lined Refrigerator (ILR), where are heat-sensitive vaccines (OPV, Measles) placed?",
        opts: [
          "At the bottom of the ILR",
          "In the top basket / upper level",
          "Glued to the ice lining",
          "Outside the unit"
        ],
        ans: 0,
        exp: "The bottom of the ILR is the coldest part, ideal for storing OPV and Measles vaccines."
      },
      {
        q: "Where should freeze-sensitive vaccines (DPT, TT, Hepatitis B) be placed in an ILR?",
        opts: [
          "In the upper basket away from the bottom ice lining",
          "Directly at the bottom floor",
          "In the deep freezer",
          "In the ice pack freezer"
        ],
        ans: 0,
        exp: "Freeze-sensitive vaccines are placed in the upper basket of the ILR to prevent accidental freezing."
      },
      {
        q: "The instrument used to monitor temperature inside an ILR twice daily is a:",
        opts: [
          "Dial thermometer / Alcohol thermometer",
          "Clinical thermometer",
          "Barometer",
          "Hydrometer"
        ],
        ans: 0,
        exp: "Dial thermometers monitor ILR internal temperature twice daily (+2°C to +8°C)."
      },
      {
        q: "Vaccine Vial Monitor (VVM) on an OPV vial measures cumulative exposure to:",
        opts: [
          "Heat over time",
          "Light",
          "Freezing",
          "Radiation"
        ],
        ans: 0,
        exp: "VVM contains a heat-sensitive square that darkens progressively with cumulative heat exposure."
      },
      {
        q: "When a Vaccine Vial Monitor (VVM) inner square becomes the SAME COLOR OR DARKER than the outer circle:",
        opts: [
          "The vaccine has lost potency and MUST BE DISCARDED",
          "The vaccine is completely safe to use",
          "The vaccine must be refrozen",
          "The vaccine must be shaken"
        ],
        ans: 0,
        exp: "If the inner square reaches or exceeds the darkness of the outer ring, the vaccine must be discarded."
      },
      {
        q: "The Shake Test is performed to detect freeze damage in which of the following vaccines?",
        opts: [
          "DPT, TT, and Hepatitis B",
          "OPV and Measles",
          "BCG and Yellow fever",
          "Live attenuated influenza"
        ],
        ans: 0,
        exp: "The Shake Test checks for flocculation/sedimentation changes in absorbed adsorbed vaccines (DPT, TT, HepB) caused by accidental freezing."
      },
      {
        q: "Reconstituted BCG and Measles vaccines must be used within a maximum time of:",
        opts: [
          "4 hours",
          "12 hours",
          "24 hours",
          "48 hours"
        ],
        ans: 0,
        exp: "Reconstituted BCG and Measles vaccines must be discarded after 4 hours (to prevent toxic shock syndrome caused by Staphylococcal contamination)."
      },
      {
        q: "Diluent used for reconstituting BCG vaccine is:",
        opts: [
          "Normal saline (0.9% NaCl)",
          "Distilled water",
          "Buffered phosphate solution",
          "Dextrose solution"
        ],
        ans: 0,
        exp: "BCG vaccine is reconstituted exclusively with sterile Normal Saline."
      },
      {
        q: "Diluent used for reconstituting Measles vaccine is:",
        opts: [
          "Sterile Distilled Water",
          "Normal saline",
          "Ringers lactate",
          "Glucose 5%"
        ],
        ans: 0,
        exp: "Measles vaccine is reconstituted exclusively with Sterile Distilled Water."
      },
      {
        q: "Which site is recommended for BCG vaccination in infants under Universal Immunization Programme in India?",
        opts: [
          "Left upper arm (deltoid insertion point)",
          "Anterolateral aspect of right thigh",
          "Gluteal region",
          "Right forearm"
        ],
        ans: 0,
        exp: "BCG is administered strictly intradermally over the left upper arm for easy scar verification."
      },
      {
        q: "BCG vaccine dose for an infant under 1 month of age is:",
        opts: [
          "0.05 ml",
          "0.1 ml",
          "0.5 ml",
          "1.0 ml"
        ],
        ans: 0,
        exp: "BCG dose is 0.05 ml for neonates up to 1 month of age (and 0.1 ml after 1 month of age)."
      },
      {
        q: "Standard site for intramuscular injections (DPT / Pentavalent) in infants is the:",
        opts: [
          "Anterolateral aspect of mid-thigh (Vastus lateralis)",
          "Deltoid muscle",
          "Gluteal muscle",
          "Forearm"
        ],
        ans: 0,
        exp: "Anterolateral aspect of mid-thigh is the safest intramuscular injection site in infants to avoid sciatic nerve injury."
      },
      {
        q: "Which vaccine is administered as a single sub-cutaneous dose at 9 completed months of age?",
        opts: [
          "Measles / MR vaccine",
          "BCG",
          "Hepatitis B",
          "OPV"
        ],
        ans: 0,
        exp: "Measles/MR vaccine is administered subcutaneously at 9 completed months of age."
      },
      {
        q: "Vitamin A solution dose administered along with the 1st dose of Measles vaccine at 9 months is:",
        opts: [
          "100,000 IU (1 lakh IU)",
          "200,000 IU (2 lakh IU)",
          "50,000 IU",
          "500,000 IU"
        ],
        ans: 0,
        exp: "First dose of Vitamin A at 9 months is 100,000 IU (1 lakh IU). Subsequent 8 doses are 200,000 IU every 6 months up to age 5."
      },
      {
        q: "Subsequent doses of Vitamin A given every 6 months from age 16 months to 5 years consist of:",
        opts: [
          "200,000 IU (2 lakh IU)",
          "100,000 IU",
          "50,000 IU",
          "300,000 IU"
        ],
        ans: 0,
        exp: "Doses 2 through 9 of Vitamin A are 200,000 IU each, reaching a total cumulative dose of 17 lakh (1,700,000) IU."
      },
      {
        q: "Total number of Vitamin A doses administered under National Prophylaxis Programme against Blindness is:",
        opts: [
          "9 doses",
          "5 doses",
          "10 doses",
          "12 doses"
        ],
        ans: 0,
        exp: "A total of 9 doses of Vitamin A are administered from 9 months to 5 years of age."
      },
      {
        q: "Under UIP, Pentavalent vaccine protects against which 5 diseases?",
        opts: [
          "Diphtheria, Pertussis, Tetanus, Hepatitis B, and Haemophilus influenzae type b (HiB)",
          "Diphtheria, Polio, Tetanus, Hepatitis B, Measles",
          "Diphtheria, Pertussis, Tetanus, Polio, Tuberculosis",
          "Diphtheria, Pertussis, Tetanus, Typhoid, Rotavirus"
        ],
        ans: 0,
        exp: "Pentavalent vaccine combines DPT + Hepatitis B + HiB."
      },
      {
        q: "Rotavirus vaccine administered under UIP is given as:",
        opts: [
          "5 oral drops at 6, 10, and 14 weeks",
          "Intramuscular injection at mid-thigh",
          "Subcutaneous injection",
          "Intradermal injection"
        ],
        ans: 0,
        exp: "Rotavirus vaccine is administered orally as 5 drops at 6, 10, and 14 weeks of age."
      },
      {
        q: "Fractional dose of Inactivated Polio Vaccine (fIPV) is administered via which route and site?",
        opts: [
          "Intradermal on right upper arm at 6 and 14 weeks",
          "Intramuscular on thigh",
          "Subcutaneous on arm",
          "Oral drops"
        ],
        ans: 0,
        exp: "Fractional IPV (0.1 ml) is administered intradermally on the right upper arm at 6 and 14 weeks."
      },
      {
        q: "Pneumococcal Conjugate Vaccine (PCV) primary doses under UIP in select endemic states are given at:",
        opts: [
          "6 weeks and 14 weeks (with booster at 9 months)",
          "At birth and 1 month",
          "10 weeks and 18 weeks",
          "12 months and 24 months"
        ],
        ans: 0,
        exp: "PCV is administered as primary doses at 6 weeks and 14 weeks, followed by a booster dose at 9 months."
      },
      {
        q: "Japanese Encephalitis (JE) live attenuated vaccine under UIP is administered at:",
        opts: [
          "1st dose at 9 completed months, 2nd dose at 16–24 months",
          "At birth and 6 weeks",
          "10 weeks and 14 weeks",
          "5 years"
        ],
        ans: 0,
        exp: "JE vaccine is administered in endemic districts as 1st dose at 9 completed months and 2nd dose at 16–24 months."
      },
      {
        q: "Adverse Events Following Immunization (AEFI) resulting in a cluster of severe cases due to improper reconstitution or unsterile needles is classified as a:",
        opts: [
          "Programmatic / Immunization error-related AEFI",
          "Vaccine product-related reaction",
          "Coincidental event",
          "Anxiety-related reaction"
        ],
        ans: 0,
        exp: "Programmatic or operational errors result from improper vaccine preparation, handling, or administration technique."
      },
      {
        q: "Anaphylaxis following vaccination is a severe, life-threatening allergic reaction treated immediately with:",
        opts: [
          "Intramuscular Adrenaline (Epinephrine 1:1,000)",
          "Oral Paracetamol",
          "Intravenous Saline alone",
          "Inhaled Oxygen alone"
        ],
        ans: 0,
        exp: "IM Adrenaline (1:1000) is the immediate first-line lifesaving drug for post-vaccination anaphylaxis."
      },
      {
        q: "Cold box is used for:",
        opts: [
          "Transportation of vaccines from regional stores to PHCs / outreach sessions",
          "Storing vaccines indefinitely at factory",
          "Boiling syringes",
          "Discarding used needles"
        ],
        ans: 0,
        exp: "Cold boxes are insulated containers used for bulk transport and backup storage of vaccines."
      },
      {
        q: "Vaccine carrier contains how many conditioned ice packs?",
        opts: [
          "4 conditioned ice packs",
          "2 ice packs",
          "6 ice packs",
          "8 ice packs"
        ],
        ans: 0,
        exp: "A standard vaccine carrier uses 4 conditioned ice packs lining its inner walls."
      },
      {
        q: "Conditioning of ice packs means:",
        opts: [
          "Allowing frozen ice packs to sit at room temperature until sweat/water drops form and ice moves inside",
          "Freezing ice packs to -40°C",
          "Boiling ice packs",
          "Washing ice packs in alcohol"
        ],
        ans: 0,
        exp: "Conditioning prevents freeze-sensitive vaccines (DPT, TT, HepB) from freezing when touching freshly frozen ice packs."
      },
      {
        q: "Day carrier holds how many conditioned ice packs?",
        opts: [
          "2 conditioned ice packs",
          "4 ice packs",
          "6 ice packs",
          "1 ice pack"
        ],
        ans: 0,
        exp: "Day carriers use 2 conditioned ice packs for short outreach session transport."
      },
      {
        q: "Yellow fever vaccine gives certified international travel immunity lasting for:",
        opts: [
          "Life (starting 10 days post-vaccination)",
          "10 years only",
          "5 years",
          "1 year"
        ],
        ans: 0,
        exp: "WHO revised Yellow Fever vaccination validity to life (starting 10 days after administration)."
      },
      {
        q: "Yellow fever vaccine is a:",
        opts: [
          "Live attenuated vaccine (17D strain)",
          "Killed viral vaccine",
          "Toxoid vaccine",
          "Recombinant subunit vaccine"
        ],
        ans: 0,
        exp: "Yellow fever vaccine uses the 17D live attenuated viral strain grown in chick embryos."
      },
      {
        q: "Under the Open Vial Policy (OVP) in India, open multi-dose vials of DPT, TT, HepB, OPV, and HiB can be used for up to 28 days IF:",
        opts: [
          "Expiry date is valid, stored at +2°C to +8°C, VVM not reached discard point, and aseptic technique maintained",
          "Vials are kept at room temperature",
          "Vials are frozen solid",
          "Diluent was added 10 days ago"
        ],
        ans: 0,
        exp: "OVP permits using eligible liquid multi-dose vials for up to 28 days provided cold chain and sterile conditions are satisfied."
      },
      {
        q: "Open Vial Policy (OVP) DOES NOT APPLY to which vaccines (must be discarded after session / 4 hours)?",
        opts: [
          "Reconstituted BCG, Measles/MR, and JE vaccines",
          "DPT and TT",
          "Liquid Hepatitis B",
          "OPV"
        ],
        ans: 0,
        exp: "Lyophilized reconstituted vaccines (BCG, Measles, JE) lack preservatives and must be discarded within 4 hours."
      },
      {
        q: "Which vaccine is administered as a single dose to all pregnant women or as 2 doses 4 weeks apart if unimmunized?",
        opts: [
          "Tetanus and Adult Diphtheria (Td) / Tetanus Toxoid (TT)",
          "MMR",
          "OPV",
          "BCG"
        ],
        ans: 0,
        exp: "Td/TT is routinely administered in pregnancy to prevent maternal and neonatal tetanus."
      },
      {
        q: "If a pregnant woman received 2 doses of TT/Td during a pregnancy 2 years ago, what dose is required in the current pregnancy?",
        opts: [
          "Single Td booster dose",
          "2 full doses 4 weeks apart",
          "No dose needed",
          "3 doses"
        ],
        ans: 0,
        exp: "If previously immunized within 3 years, a single Td booster dose suffices."
      },
      {
        q: "National Immunization Schedule recommends DPT Booster 1 at what age?",
        opts: [
          "16 to 24 months",
          "5 to 6 years",
          "10 years",
          "16 years"
        ],
        ans: 0,
        exp: "DPT Booster 1 is given at 16–24 months; DPT Booster 2 is given at 5–6 years."
      },
      {
        q: "DPT Booster 2 is administered at:",
        opts: [
          "5 to 6 years of age",
          "16 to 24 months",
          "10 years",
          "16 years"
        ],
        ans: 0,
        exp: "DPT Booster 2 is administered at 5–6 years of age prior to school entry."
      },
      {
        q: "At 10 years and 16 years of age, which booster vaccine is administered under UIP?",
        opts: [
          "Td (Tetanus and adult Diphtheria)",
          "DPT",
          "OPV",
          "BCG"
        ],
        ans: 0,
        exp: "Td vaccine boosters are administered at school entry / ages 10 and 16."
      },
      {
        q: "Human Papillomavirus (HPV) vaccine targets which primary cancer in females?",
        opts: [
          "Cervical cancer",
          "Breast cancer",
          "Ovarian cancer",
          "Endometrial cancer"
        ],
        ans: 0,
        exp: "HPV vaccines protect against high-risk oncogenic HPV strains (16, 18) that cause cervical carcinoma."
      },
      {
        q: "High-risk oncogenic HPV subtypes responsible for ~70% of cervical cancers worldwide are:",
        opts: [
          "Subtypes 16 and 18",
          "Subtypes 6 and 11",
          "Subtypes 1 and 2",
          "Subtypes 31 and 33"
        ],
        ans: 0,
        exp: "HPV 16 and 18 are the primary oncogenic strains targeted by cervical cancer vaccines."
      },
      {
        q: "Which adverse event is characteristically associated with MMR vaccine?",
        opts: [
          "Transient thrombocytopenia",
          "Renal failure",
          "Liver necrosis",
          "Hypertension"
        ],
        ans: 0,
        exp: "MMR vaccine carries a documented low risk of transient self-limiting immune thrombocytopenia."
      },
      {
        q: "Maternal IgG antibodies transferred across the placenta against Poliomyelitis provide:",
        opts: [
          "Systemic humeral immunity but incomplete intestinal mucosal (IgA) protection",
          "100% complete intestinal and systemic protection",
          "No protection at all",
          "Permanent lifelong immunity"
        ],
        ans: 0,
        exp: "Transplacental IgG neutralizes systemic viremia but does not provide mucosal gut secretory IgA immunity against wild poliovirus."
      },
      {
        q: "In a newborn child with symptomatic HIV infection, which vaccine is STRICTLY CONTRAINDICATED?",
        opts: [
          "Measles",
          "OPV vaccine",
          "BCG vaccine",
          "Hepatitis B"
        ],
        ans: 2,
        exp: "BCG is a live bacterial vaccine that is strictly contraindicated in symptomatic HIV due to the risk of fatal disseminated BCGosis."
      },
      {
        q: "Live attenuated vaccines can be safely administered to which group?",
        opts: [
          "Immunocompetent children under 8 years",
          "Patients with severe symptomatic HIV",
          "Patients receiving high-dose systemic steroids",
          "Patients undergoing active radiation therapy"
        ],
        ans: 0,
        exp: "Live attenuated vaccines are safe in immunocompetent children, but contraindicated during severe immunosuppression, high-dose steroids, or radiation therapy."
      },
      {
        q: "Zero dose of Oral Polio Vaccine (OPV) is defined as the dose given:",
        opts: [
          "Before giving DPT vaccine",
          "At birth (within first 14 days)",
          "When the child develops diarrhea",
          "When the child develops clinical polio"
        ],
        ans: 1,
        exp: "OPV Zero dose is administered at birth or as early as possible during the first 14 days of life to provide early intestinal protection."
      },
      {
        q: "Which of the following is a live attenuated vaccine?",
        opts: [
          "BCG vaccine",
          "Salk polio vaccine",
          "DPT vaccine",
          "Tetanus toxoid"
        ],
        ans: 0,
        exp: "BCG is a live attenuated bacterial vaccine derived from Mycobacterium bovis."
      },
      {
        q: "Polio Zero dose is administered at:",
        opts: [
          "1 month of age",
          "Birth",
          "6 weeks of age",
          "9 months of age"
        ],
        ans: 1,
        exp: "Zero dose of OPV is given at birth to establish early gut mucosal immunity."
      },
      {
        q: "Which of the following is a live attenuated vaccine?",
        opts: [
          "BCG",
          "Salk IPV",
          "Whole cell Pertussis",
          "Hepatitis B"
        ],
        ans: 0,
        exp: "BCG is a live attenuated bacterial vaccine."
      },
      {
        q: "The following are live attenuated vaccines EXCEPT:",
        opts: [
          "Oral Polio Vaccine (Sabin)",
          "Yellow fever vaccine",
          "Measles vaccine",
          "Killed Influenza vaccine"
        ],
        ans: 3,
        exp: "Standard injectable influenza vaccine is an inactivated / killed viral vaccine (unlike live attenuated nasal spray influenza vaccine)."
      },
      {
        q: "Recommended storage temperature for cold chain vaccines at the primary health center (PHC) level is:",
        opts: [
          "-4°C to 0°C",
          "0°C to 4°C",
          "+2°C to +8°C",
          "+4°C to +12°C"
        ],
        ans: 2,
        exp: "Under the cold chain system, PHC Ice Lined Refrigerators (ILRs) maintain vaccine storage temperatures between +2°C and +8°C."
      },
      {
        q: "Leprosy (Mycobacterium leprae) is primarily transmitted through which route?",
        opts: [
          "Ingestion of contaminated milk",
          "Respiratory droplet infection from nasal discharge",
          "Contaminated water supply",
          "Mosquito vectors"
        ],
        ans: 1,
        exp: "Leprosy is mainly transmitted via droplet infection from nasal and respiratory secretions of untreated lepromatous patients during prolonged close contact."
      },
      {
        q: "Zero dose of Polio vaccine is administered at:",
        opts: [
          "6 weeks of age",
          "Birth",
          "10 weeks of age",
          "14 weeks of age"
        ],
        ans: 1,
        exp: "OPV Zero dose is given at birth."
      },
      {
        q: "Yellow fever vaccination confers certified international protection starting how many days after injection?",
        opts: [
          "5 days",
          "10 days",
          "15 days",
          "20 days"
        ],
        ans: 1,
        exp: "International Health Regulations state that Yellow Fever vaccination certificate becomes valid 10 days after primary immunization."
      },
      {
        q: "Which of the following is a live attenuated vaccine?",
        opts: [
          "BCG",
          "Salk IPV",
          "DPT",
          "Tetanus toxoid"
        ],
        ans: 0,
        exp: "BCG is a live attenuated bacterial vaccine."
      },
      {
        q: "Ring vaccination is defined as vaccination:",
        opts: [
          "Administered using a circular spring device",
          "Given to produce a circular skin ring scar",
          "Given to all susceptible contacts within a defined radius (~200 yards) around a detected index case",
          "Given to all individuals within a 10-mile radius"
        ],
        ans: 2,
        exp: "Ring vaccination controls outbreaks by vaccinating a ring of contacts and immediate neighbors (~200 yards) surrounding a confirmed case."
      },
      {
        q: "The following are live attenuated vaccines EXCEPT:",
        opts: [
          "Oral polio vaccine (Sabin)",
          "Yellow fever vaccine",
          "Measles vaccine",
          "Inactivated Influenza vaccine"
        ],
        ans: 3,
        exp: "Injectable influenza vaccine is an inactivated / killed viral preparation."
      },
      {
        q: "Which of the following live vaccines is generally CONTRAINDICATED during pregnancy?",
        opts: [
          "Hepatitis B vaccine",
          "Killed Cholera vaccine",
          "Killed Rabies vaccine",
          "Yellow fever vaccine"
        ],
        ans: 3,
        exp: "Live attenuated vaccines like Yellow Fever, MMR, and BCG are generally contraindicated during pregnancy due to potential theoretical risk to the fetus."
      },
      {
        q: "OPV Zero dose is administered at:",
        opts: [
          "Prior to 1st DPT dose",
          "Birth",
          "At onset of fever",
          "At clinical diagnosis of polio"
        ],
        ans: 1,
        exp: "OPV Zero dose is administered at birth."
      },
      {
        q: "Yellow fever vaccination validity begins how many days post-vaccination?",
        opts: [
          "5 days",
          "10 days",
          "15 days",
          "20 days"
        ],
        ans: 1,
        exp: "Protection and legal validity start 10 days after receiving the Yellow Fever 17D vaccine."
      },
      {
        q: "A full primary course of immunization against Tetanus with 3 doses of Tetanus Toxoid confers protective immunity for approximately:",
        opts: [
          "5 years",
          "10 years",
          "15 years",
          "20 years"
        ],
        ans: 1,
        exp: "A 3-dose primary Tetanus Toxoid immunization series provides solid protective immunity lasting approximately 10 years."
      },
      {
        q: "The neurological adverse effects (e.g. post-vaccinal encephalopathy and febrile convulsions) associated with DPT vaccine are attributed to the:",
        opts: [
          "Whole-cell Pertussis component",
          "Diphtheria toxoid component",
          "Tetanus toxoid component",
          "Aluminium adjuvant"
        ],
        ans: 0,
        exp: "The whole-cell Pertussis component of DPT is reactogenic and responsible for rare neurological complications like encephalopathy and seizures."
      },
      {
        q: "In India, MMR (Measles-Mumps-Rubella) vaccine is routinely recommended at what age?",
        opts: [
          "9 to 12 months",
          "12 to 15 months",
          "15 to 18 months",
          "18 to 24 months"
        ],
        ans: 2,
        exp: "MMR vaccine is administered at 15–18 months of age (whereas Measles/MR 1st dose under UIP is given at 9 completed months)."
      },
      {
        q: "Which among the following is a live attenuated vaccine?",
        opts: [
          "Sabin OPV",
          "Salk IPV",
          "Whole-cell Pertussis vaccine",
          "Tetanus toxoid"
        ],
        ans: 0,
        exp: "Sabin OPV is a live attenuated oral polio vaccine."
      },
      {
        q: "For typhoid prophylaxis, which oral vaccine utilizes the attenuated Salmonella typhi Ty21a strain?",
        opts: [
          "Typhoid oral (Ty21a)",
          "Whole-cell killed parenteral vaccine",
          "Vi capsular polysaccharide vaccine",
          "Subunit protein vaccine"
        ],
        ans: 0,
        exp: "Ty21a is an oral live attenuated Salmonella typhi mutant strain vaccine."
      },
      {
        q: "A 5-year-old child presenting with zero previous immunizations should be administered which catch-up vaccine combination at the first visit?",
        opts: [
          "OPV + BCG + Measles + DT/DPT",
          "BCG alone",
          "TT alone",
          "DT alone"
        ],
        ans: 0,
        exp: "An unimmunized 5-year-old child receives OPV, BCG, Measles/MR, and DT (or DPT depending on clinical guidelines) simultaneously at distinct anatomical sites."
      },
      {
        q: "Which of the following is a live attenuated vaccine?",
        opts: [
          "Salk polio vaccine",
          "Sabin polio vaccine",
          "Diphtheria toxoid",
          "Whole-cell Pertussis vaccine"
        ],
        ans: 1,
        exp: "Sabin OPV is live attenuated; Salk IPV is killed/inactivated."
      },
      {
        q: "In the pulse polio program, Vaccine Vial Monitor (VVM) indicates that an OPV vial MUST BE DISCARDED when:",
        opts: [
          "Inner square is bright white",
          "Inner square is lighter than outer circle",
          "Inner square becomes the same color or darker than the outer circle",
          "Outer circle is darker than inner square"
        ],
        ans: 2,
        exp: "When the inner square darkens to match or exceed the darkness of the surrounding outer circle, heat threshold limit is exceeded and the vaccine must be discarded."
      },
      {
        q: "DPT vaccine must be stored in the cold chain at:",
        opts: [
          "-4°C",
          "0°C",
          "+2°C to +8°C (specifically +4°C)",
          "+10°C"
        ],
        ans: 2,
        exp: "DPT vaccine contains aluminum adjuvants and must be stored at +2°C to +8°C (+4°C); it must NEVER be frozen."
      },
      {
        q: "Which of the following is a freeze-dried (lyophilized) vaccine requiring reconstitution before use?",
        opts: [
          "BCG vaccine",
          "Rabies cell culture vaccine",
          "DPT vaccine",
          "Hepatitis B vaccine"
        ],
        ans: 0,
        exp: "BCG is supplied as a freeze-dried (lyophilized) powder that requires reconstitution with sterile Normal Saline."
      },
      {
        q: "All of the following are characteristic features of a secondary (booster) immune response compared to a primary response EXCEPT:",
        opts: [
          "Shorter latent period",
          "Higher peak antibody titer",
          "Antibody levels maintained for longer periods",
          "Slower rate of antibody production"
        ],
        ans: 3,
        exp: "Secondary booster immune responses are characteristically FASTER (not slower), generating rapid, high-titer IgG antibody responses due to immunological memory."
      },
      {
        q: "Toxoid vaccines (e.g. Diphtheria and Tetanus toxoids) are prepared by:",
        opts: [
          "Detoxifying bacterial exotoxins using formalin/heat while retaining antigenicity",
          "Extracting bacterial endotoxins",
          "Inactivating whole bacterial cells with heat",
          "Serial passage in tissue culture"
        ],
        ans: 0,
        exp: "Toxoids are modified bacterial exotoxins rendered non-toxic by chemical treatment (formalin) while preserving immunogenicity."
      },
      {
        q: "Which of the following is an inactivated (killed) vaccine?",
        opts: [
          "Salk polio vaccine (IPV)",
          "Ty21a oral typhoid vaccine",
          "Edmonston-Zagreb measles vaccine",
          "BCG vaccine"
        ],
        ans: 0,
        exp: "Salk IPV is a killed/inactivated poliovirus vaccine."
      },
      {
        q: "All of the following statements regarding BCG vaccination are true EXCEPT:",
        opts: [
          "Administered subcutaneously",
          "Can be given to tuberculin-negative individuals",
          "Prevents hematogenous complication (miliary TB & tuberculous meningitis)",
          "Prepared from attenuated Mycobacterium bovis"
        ],
        ans: 0,
        exp: "BCG is administered strictly INTRADERMALLY on the left upper arm. Subcutaneous injection causes local abscesses and lymphadenitis."
      },
      {
        q: "Which class of immunoglobulin is found in maximum concentrations in mucosal secretions (tears, saliva, colostrum, intestinal fluid)?",
        opts: [
          "IgM",
          "IgG",
          "IgA (Secretory IgA)",
          "IgD"
        ],
        ans: 2,
        exp: "Secretory IgA (sIgA) is the principal immunoglobulin present in mucosal secretions and provides first-line mucosal immunity."
      },
      {
        q: "Live attenuated Influenza vaccine (LAIV) is administered via which route?",
        opts: [
          "Subcutaneous injection",
          "Intramuscular injection",
          "Nasal drops / Intra-nasal spray",
          "Oral drops"
        ],
        ans: 2,
        exp: "Live attenuated influenza vaccine (LAIV) is administered as an intra-nasal spray/drops."
      },
      {
        q: "Transplacental congenital passive immunity from mother to fetus is NOT observed against which infection?",
        opts: [
          "Poliomyelitis (gut mucosal immunity)",
          "Mumps",
          "Rubella",
          "Measles"
        ],
        ans: 2,
        exp: "Maternal IgG crosses the placenta to protect infants against systemic viral viremia, but does not provide complete congenital protection against Rubella infection / congenital rubella syndrome if mother is unimmunized."
      },
      {
        q: "All of the following statements regarding Premunition (concomitant immunity) are correct EXCEPT:",
        opts: [
          "It is a state of active infection-dependent immunity",
          "Protects the host against reinfection by the same parasite species",
          "Protects the entire community from disease transmission",
          "Immunity persists only as long as the latent parasite persists in the host"
        ],
        ans: 2,
        exp: "Premunition (e.g. in Malaria) protects the individual harboring the low-grade latent infection from severe clinical disease, but does not confer herd immunity to the community."
      },
      {
        q: "Which statement regarding Rabies vaccination is TRUE?",
        opts: [
          "Cell culture vaccine is cheaper than nerve tissue vaccine",
          "Beta-propiolactone (BPL) inactivated nerve tissue vaccine required a greater number of doses (14 daily injections)",
          "Cell culture vaccine is less effective than Fermi vaccine",
          "Cell culture vaccine produces severe neuroparalytic complications"
        ],
        ans: 1,
        exp: "Older BPL-inactivated neural tissue vaccines required 14 daily subcutaneous injections, whereas modern tissue-culture Rabies vaccines (HDCV/PCECV) require 4–5 doses."
      },
      {
        q: "Which of the following is a live attenuated vaccine?",
        opts: [
          "Killed Cholera vaccine",
          "Sabin oral polio vaccine",
          "Whole-cell Pertussis vaccine",
          "Human diploid cell rabies vaccine"
        ],
        ans: 1,
        exp: "Sabin OPV is a live attenuated viral vaccine."
      },
      {
        q: "All of the following are killed/inactivated preparations EXCEPT:",
        opts: [
          "Measles vaccine",
          "Hepatitis B vaccine",
          "Plague vaccine",
          "Diphtheria toxoid"
        ],
        ans: 0,
        exp: "Measles is a live attenuated viral vaccine."
      },
      {
        q: "What is the minimum recommended interval between administering two different live parenteral vaccines simultaneously or sequentially?",
        opts: [
          "2 weeks",
          "4 weeks (1 month)",
          "2 months",
          "4 months"
        ],
        ans: 1,
        exp: "If two live parenteral vaccines are not administered simultaneously on the same day, a minimum interval of 4 weeks (1 month) must separate them."
      },
      {
        q: "Which of the following is NOT a killed vaccine?",
        opts: [
          "DPT vaccine",
          "Cell-culture Rabies vaccine",
          "Hepatitis B recombinant vaccine",
          "Rubella vaccine"
        ],
        ans: 3,
        exp: "Rubella vaccine (RA 27/3 strain) is a live attenuated viral vaccine."
      },
      {
        q: "Human immunoglobulin (passive immunization) is indicated for post-exposure management in all of the following EXCEPT:",
        opts: [
          "Rabies",
          "Hepatitis B",
          "Measles (unvaccinated contacts)",
          "Chickenpox"
        ],
        ans: 2,
        exp: "Human specific immunoglobulins exist for Rabies (RIG), Hepatitis B (HBIG), Tetanus (TIG), and Varicella-Zoster (VZIG). Measles prophylaxis uses standard pooled human normal immunoglobulin."
      },
      {
        q: "Magnesium chloride (MgCl2) is added as a thermal stabilizer to which vaccine to preserve potency without refrigeration for limited periods?",
        opts: [
          "Oral Polio Vaccine (OPV)",
          "DPT vaccine",
          "BCG vaccine",
          "Measles vaccine"
        ],
        ans: 0,
        exp: "Molar MgCl2 solution is added as a thermal stabilizer to OPV to protect viral antigens against heat degradation."
      },
      {
        q: "Simultaneous active and passive immunization is routinely performed for post-exposure prophylaxis in all EXCEPT:",
        opts: [
          "Hepatitis B exposure",
          "Measles exposure",
          "Rabies bite",
          "Tetanus-prone wound"
        ],
        ans: 1,
        exp: "Simultaneous active (vaccine) and passive (immunoglobulin) immunization is standard for Rabies, Tetanus, and Hepatitis B, but not for Measles."
      },
      {
        q: "Which of the following is a live attenuated vaccine?",
        opts: [
          "BCG vaccine",
          "Hepatitis B vaccine",
          "Injectable Japanese Encephalitis killed vaccine",
          "Salk IPV"
        ],
        ans: 0,
        exp: "BCG is a live attenuated bacterial vaccine."
      },
      {
        q: "Which of the following is a killed/inactivated vaccine?",
        opts: [
          "BCG vaccine",
          "Salk polio vaccine (IPV)",
          "Sabin polio vaccine (OPV)",
          "Yellow fever vaccine"
        ],
        ans: 1,
        exp: "Salk IPV is a killed / inactivated viral vaccine."
      },
      {
        q: "Which vaccine-preventable disease can cause severe neonatal mortality (trismus, risus sardonicus, umbilical infection) preventable by maternal immunization?",
        opts: [
          "Tuberculosis",
          "Measles",
          "Pertussis",
          "Neonatal Tetanus"
        ],
        ans: 3,
        exp: "Neonatal Tetanus is prevented by immunizing pregnant mothers with 2 doses of Tetanus Toxoid / Td."
      },
      {
        q: "The commercial seed strain used globally and in India for manufacturing BCG vaccine is:",
        opts: [
          "Bacillus subtilis",
          "Mycobacterium tuberculosis H37Rv",
          "Danish-1331 strain of Mycobacterium bovis",
          "Strain 17D"
        ],
        ans: 2,
        exp: "Danish-1331 strain of attenuated Mycobacterium bovis is the standard seed strain used at the Guindy BCG laboratory in India."
      },
      {
        q: "Ty21a is an oral live attenuated vaccine against:",
        opts: [
          "Typhoid fever",
          "Cholera",
          "Hepatitis A",
          "Rotavirus diarrhea"
        ],
        ans: 0,
        exp: "Ty21a is an oral live attenuated mutant strain vaccine against Salmonella typhi."
      },
      {
        q: "Under India’s Universal Immunization Programme (UIP), Measles / MR vaccine 1st dose is administered at what completed age?",
        opts: [
          "6 weeks",
          "14 weeks",
          "9 completed months",
          "16 to 24 months"
        ],
        ans: 2,
        exp: "1st dose of Measles / MR vaccine is administered subcutaneously at 9 completed months of age."
      },
      {
        q: "The recommended post-exposure dose of Equine Anti-Rabies Serum (EARS) for passive rabies immunization in severe category III bites is:",
        opts: [
          "20 IU / kg body weight",
          "40 IU / kg body weight",
          "10 IU / kg body weight",
          "50 IU / kg body weight"
        ],
        ans: 1,
        exp: "Equine Anti-Rabies Serum (EARS) dose is 40 IU/kg body weight (whereas Human Rabies Immunoglobulin HRIG dose is 20 IU/kg)."
      },
      {
        q: "An effective vaccine is NOT YET universally available for which mosquito-borne viral infection?",
        opts: [
          "Dengue fever",
          "Japanese encephalitis",
          "Yellow fever",
          "Poliomyelitis"
        ],
        ans: 0,
        exp: "Universal broad-spectrum dengue vaccines remain under evaluation/development due to severe dengue antibody-dependent enhancement concerns."
      },
      {
        q: "DPT vaccine must be stored in the cold chain at a temperature of:",
        opts: [
          "-20°C to -15°C",
          "+2°C to +8°C (specifically 4-8°C)",
          "0°C",
          "-4°C"
        ],
        ans: 1,
        exp: "DPT vaccine is stored at +2°C to +8°C (+4°C); freezing destroys the adsorbed adjuvant structure."
      },
      {
        q: "All of the following are live attenuated vaccines EXCEPT:",
        opts: [
          "Yellow fever 17-D vaccine",
          "Rubella vaccine",
          "Salk polio vaccine (IPV)",
          "Measles vaccine"
        ],
        ans: 2,
        exp: "Salk IPV is a inactivated (killed) poliovirus vaccine, whereas 17-D, Rubella, and Measles are live attenuated vaccines."
      },
      {
        q: "Toxic Shock Syndrome (TSS) due to Staphylococcal contamination of a reconstituted open vaccine vial kept beyond 4 hours is characteristically associated with:",
        opts: [
          "Mumps vaccine",
          "Measles vaccine",
          "Salk IPV vaccine",
          "Tetanus toxoid"
        ],
        ans: 1,
        exp: "Reconstituted Measles and BCG vaccines lack preservatives; keeping open vials past 4 hours creates a risk of Staphylococcal superinfection leading to Toxic Shock Syndrome."
      },
      {
        q: "Which of the following is NOT a live attenuated vaccine?",
        opts: [
          "Sabin oral polio vaccine (OPV)",
          "Yellow fever 17-D vaccine",
          "Salk polio vaccine (IPV)",
          "Measles vaccine"
        ],
        ans: 2,
        exp: "Salk IPV is an inactivated (killed) vaccine."
      },
      {
        q: "BCG (Bacille Calmette-Guérin) vaccine is classified as a:",
        opts: [
          "Killed bacterial vaccine",
          "Live attenuated bacterial vaccine",
          "Toxoid vaccine",
          "Cellular fraction vaccine"
        ],
        ans: 1,
        exp: "BCG is a live attenuated bacterial vaccine derived from Mycobacterium bovis."
      },
      {
        q: "BCG vaccine is administered strictly via which route?",
        opts: [
          "Intramuscular",
          "Intradermal",
          "Subcutaneous",
          "Intravenous"
        ],
        ans: 1,
        exp: "BCG vaccine is administered strictly intradermally over the left upper arm at the deltoid insertion."
      },
      {
        q: "Under the Universal Immunization Programme (UIP) in India, what is the total number of routine OPV primary and booster doses given to a child up to 2 years of age?",
        opts: [
          "3 doses",
          "4 doses",
          "5 doses (Zero dose + 6, 10, 14 weeks + 16-24 months booster)",
          "6 doses"
        ],
        ans: 2,
        exp: "UIP provides 5 doses of OPV: OPV-0 at birth, OPV-1, 2, 3 at 6, 10, and 14 weeks, plus the OPV Booster at 16–24 months."
      },
      {
        q: "Salk polio vaccine is classified as a:",
        opts: [
          "Live attenuated vaccine",
          "Killed / Inactivated vaccine",
          "Toxoid vaccine",
          "Recombinant subunit vaccine"
        ],
        ans: 1,
        exp: "Salk IPV is a killed / inactivated viral vaccine administered by injection."
      },
      {
        q: "Passive immunization (hyperimmune globulin or antitoxin) is clinically available for all of the following EXCEPT:",
        opts: [
          "Tetanus (TIG)",
          "Hepatitis B (HBIG)",
          "Diphtheria (DAT)",
          "Measles (no specific hyperimmune globulin, only standard normal immunoglobulin)"
        ],
        ans: 3,
        exp: "Specific targeted hyperimmune immunoglobulins exist for Tetanus (TIG), Hepatitis B (HBIG), Rabies (RIG), Diphtheria (DAT), and Varicella (VZIG)."
      },
      {
        q: "Live attenuated vaccines include all of the following EXCEPT:",
        opts: [
          "Oral Typhoid Ty21a vaccine",
          "Live attenuated Influenza vaccine (LAIV)",
          "Yellow fever vaccine",
          "Whole-cell Pertussis vaccine"
        ],
        ans: 3,
        exp: "The Pertussis component in DPT is a killed / inactivated whole-cell (or acellular) bacterial preparation."
      },
      {
        q: "The Rideal-Walker Coefficient (RWC / Carbolic Acid Coefficient) is employed to assess the:",
        opts: [
          "Effectiveness of autoclaving",
          "Sufficiency of pasteurization",
          "Temperature of incineration",
          "Germicidal power / disinfectant strength of a chemical relative to phenol"
        ],
        ans: 3,
        exp: "Rideal-Walker Coefficient measures the germicidal efficiency of a disinfectant compared to pure phenol."
      },
      {
        q: "The reference chemical standard against which germicidal power of disinfectants is evaluated is:",
        opts: [
          "Chlorine",
          "Ozone",
          "Phenol (Carbolic acid)",
          "Ultraviolet radiation"
        ],
        ans: 2,
        exp: "Phenol (Carbolic acid) is the classic standard reference compound in Rideal-Walker and Chick-Martin disinfectant testing."
      },
      {
        q: "Active available chlorine exerts disinfectant action in all of the following compounds EXCEPT:",
        opts: [
          "Bleaching powder (Calcium hypochlorite)",
          "Cetrimide (Cetavlon)",
          "Halozone tablets",
          "Sodium hypochlorite"
        ],
        ans: 1,
        exp: "Cetrimide is a cationic quaternary ammonium detergent, not a chlorine-releasing halogen disinfectant."
      },
      {
        q: "The antiseptic solution 'Savlon' contains a combination of:",
        opts: [
          "Chlorhexidine and chloroxylenol",
          "Cetrimide and chloroxylenol",
          "Cetrimide (Cetavlon 3%) and Chlorhexidine (Hibitane 0.3%)",
          "Chlorhexidine and butyl alcohol"
        ],
        ans: 2,
        exp: "Savlon contains Chlorhexidine gluconate (Hibitane) 0.3% w/v and Cetrimide (Cetavlon) 3.0% w/v."
      },
      {
        q: "Which of the following chemical disinfectants is NOT a sporicidal agent?",
        opts: [
          "Glutaraldehyde (2% Cidex)",
          "Formaldehyde gas / solution",
          "Chlorine dioxide",
          "Cresol (Lysol)"
        ],
        ans: 3,
        exp: "Cresol is a coal-tar phenol derivative that kills vegetative bacteria but is ineffective against bacterial endospores."
      },
      {
        q: "Routine chlorination of public water supplies prior to distribution is classified as:",
        opts: [
          "Sterilization",
          "Concurrent disinfection",
          "Terminal disinfection",
          "Pre-current (prophylactic) disinfection"
        ],
        ans: 3,
        exp: "Pre-current (prophylactic) disinfection is carried out continuously before disease presence to prevent pathogen entry into drinking water."
      },
      {
        q: "Tuberculous sputum can be reliably disinfected / sterilized by:",
        opts: [
          "Boiling, burning, or autoclaving at 20 lbs pressure for 20 minutes",
          "Simple air drying",
          "Freezing",
          "Washing with cold water"
        ],
        ans: 0,
        exp: "Sputum containing tubercle bacilli is safely destroyed by incineration/burning, boiling, or autoclaving."
      },
      {
        q: "Savlon antiseptic solution contains:",
        opts: [
          "Cetrimide + Chlorhexidine",
          "Cetrimide + Phenol",
          "Cetrimide + Alcohol",
          "Chlorhexidine + Dettol"
        ],
        ans: 0,
        exp: "Savlon is a combination of Cetrimide (quaternary ammonium detergent) and Chlorhexidine (biguanide antiseptic)."
      },
      {
        q: "During an outbreak of Methicillin-Resistant Staphylococcus aureus (MRSA) in a hospital ward, the SINGLE MOST IMPORTANT intervention to break transmission is:",
        opts: [
          "Empiric Vancomycin for all patients",
          "Frequent ward fumigation with formaldehyde",
          "Wearing surgical masks during all procedures",
          "Strict handwashing before and after attending each patient"
        ],
        ans: 3,
        exp: "Proper hand hygiene (washing hands before and after patient contact) is the single most effective measure to prevent hospital nosocomial MRSA transmission."
      },
      {
        q: "Tuberculous sputum is disinfected or sterilized by all of the following methods EXCEPT:",
        opts: [
          "Autoclaving",
          "Incineration / Burning",
          "Cresol 5% solution",
          "Chlorhexidine (Hibitane) solution"
        ],
        ans: 3,
        exp: "Chlorhexidine has poor activity against Mycobacterium tuberculosis. Sputum requires burning, autoclaving, boiling, or 5% Cresol/Lysol."
      },
      {
        q: "Which biological indicator organism is standardly used to test the sterilization efficacy of an Autoclave?",
        opts: [
          "Bacillus subtilis",
          "Clostridium tetani",
          "Geobacillus (Bacillus) stearothermophilus spores",
          "Bacillus pumilus"
        ],
        ans: 2,
        exp: "Spores of Geobacillus stearothermophilus (resistant to 121°C moist heat) monitor autoclave efficiency. (Bacillus pumilus tests radiation; Bacillus subtilis tests dry heat)."
      },
      {
        q: "The quantity of bleaching powder required to disinfect choleric liquid stools before disposal is:",
        opts: [
          "50 grams per liter of stool",
          "75 grams per liter of stool",
          "90 grams per liter of stool",
          "100 grams per liter of stool"
        ],
        ans: 0,
        exp: "Choleric stools require 50 g of bleaching powder per liter of stool left in contact for at least 2 hours before disposal."
      },
      {
        q: "Decontamination and disinfection of major surface blood spills in clinical areas is performed using:",
        opts: [
          "Formaldehyde solution",
          "Sodium Hypochlorite (1% available chlorine / 10,000 ppm)",
          "Tincture Iodine",
          "Phenol 1%"
        ],
        ans: 1,
        exp: "Sodium Hypochlorite (10,000 ppm / 1% freshly prepared available chlorine) is the standard disinfectant for blood and body fluid spills."
      },
      {
        q: "Glassware and glass syringes are sterilized in laboratory settings by:",
        opts: [
          "Ionizing radiation",
          "Autoclave",
          "Hot Air Oven (Dry heat at 160°C for 2 hours)",
          "2% Glutaraldehyde"
        ],
        ans: 2,
        exp: "Hot Air Oven (dry heat sterilization at 160°C for 1 hour or 160°C for 2 hours) is recommended for glass instruments, test tubes, and petrolatum solids."
      },
      {
        q: "Nosocomial (hospital-acquired) infections are defined as infections developing in a hospitalized patient after a minimum stay of:",
        opts: [
          "Within 12 hours of admission",
          "Within 24 hours of admission",
          "After 48 hours (2 days) of hospitalization",
          "After 7 days of hospitalization"
        ],
        ans: 2,
        exp: "Nosocomial infections manifest 48 hours or more after hospital admission that were neither present nor incubating at the time of entry."
      },
      {
        q: "A disinfectant chemical agent is defined as an agent that:",
        opts: [
          "Destroys all bacterial endospores and viruses",
          "Destroys vegetative pathogenic microorganisms on inanimate objects (but not necessarily bacterial spores)",
          "Can be safely applied topically to living human tissue",
          "Inhibits viral replication inside host cells"
        ],
        ans: 1,
        exp: "Disinfectants kill vegetative pathogenic bacteria on inanimate objects but usually do not kill bacterial endospores."
      },
      {
        q: "Fibreoptic flexible endoscopes and bronchoscopes are sterilized by soaking in:",
        opts: [
          "2% Glutaraldehyde (Cidex) for 10 hours for sterilization (or 20 minutes for high-level disinfection)",
          "Autoclave steam",
          "70% Ethyl alcohol",
          "Hot air oven"
        ],
        ans: 0,
        exp: "2% Glutaraldehyde (Cidex) is the standard disinfectant for delicate heat-sensitive lensed instruments like fiberoptic endoscopes."
      },
      {
        q: "Compared to a traditional case-control study, a Nested Case-Control Study offers the key advantage of:",
        opts: [
          "Preserving clear temporal sequence (exposure recorded before disease onset)",
          "Eliminating the need for a cohort framework",
          "Decreasing cost by eliminating diagnostic tests",
          "Measuring odds ratios without controls"
        ],
        ans: 0,
        exp: "Nested case-control studies are conducted within a defined prospective cohort, ensuring exposure measurements precede disease onset and eliminating recall bias."
      },
      {
        q: "Evaluating a health program or vaccine in real-world community settings under routine field conditions measures its:",
        opts: [
          "Efficacy",
          "Effectiveness",
          "Efficiency",
          "Effect modification"
        ],
        ans: 1,
        exp: "Efficacy measures performance under ideal controlled conditions (laboratory/RCT), whereas Effectiveness measures performance in real-world field conditions."
      },
      {
        q: "A survey evaluating 5,000 glaucoma patients regarding family history of eye disease using structured questionnaires is a:",
        opts: [
          "Case-series report / survey",
          "Randomized controlled trial",
          "Prospective cohort study",
          "Ecological study"
        ],
        ans: 0,
        exp: "Describing characteristics and exposures across a group of identified patients without a parallel un-diseased control group is a Case Series Survey."
      },
      {
        q: "Two researchers study maternal nutrition and birth weight; Researcher A finds p = 0.02 and Researcher B finds p = 0.04. What can be concluded regarding the magnitude of association (Relative Risk)?",
        opts: [
          "Magnitude of association in A is greater than B",
          "Magnitude of association in B is greater than A",
          "Magnitudes are equal because both are statistically significant",
          "Nothing can be concluded about magnitude because p-value depends on sample size, not effect size alone"
        ],
        ans: 3,
        exp: "A p-value measures statistical significance (influenced heavily by sample size) and does not quantify the clinical magnitude or strength of association (Relative Risk)."
      },
      {
        q: "Which statement is FALSE regarding a Nested Case-Control Study?",
        opts: [
          "It is a cohort study nested inside a case-control study",
          "It maintains clear temporal association between exposure and outcome",
          "It is cost-effective for rare diseases requiring expensive biological marker assays",
          "Recall bias is avoided because baseline exposure data was collected prospectively"
        ],
        ans: 0,
        exp: "A nested case-control study is a case-control study conducted INSIDE a prospective cohort study (not vice versa)."
      },
      {
        q: "A pregnancy test kit evaluated on 100 pregnant women yields 99 positive results. Tested on 100 non-pregnant women, it yields 90 negative results. What is the Sensitivity of the test?",
        opts: [
          "90%",
          "99%",
          "94.5%",
          "100%"
        ],
        ans: 1,
        exp: "Sensitivity = (True Positives / Total Diseased) × 100 = (99 / 100) × 100 = 99%. (Specificity = 90 / 100 = 90%)."
      },
      {
        q: "The extent to which a specific health service or intervention produces beneficial results when applied to a community population under real-world conditions is its:",
        opts: [
          "Efficacy",
          "Effectiveness",
          "Effect modification",
          "Efficiency"
        ],
        ans: 1,
        exp: "Effectiveness is the measure of real-world benefit in field conditions."
      },
      {
        q: "Providing daily Iron and Folic Acid (IFA) tablets to pregnant women to prevent maternal anemia is an example of:",
        opts: [
          "Health promotion",
          "Specific protection (Primary prevention)",
          "Primordial prevention",
          "Secondary prevention"
        ],
        ans: 1,
        exp: "Prophylactic nutrient supplementation before disease occurrence is Specific Protection under Primary Level of Prevention."
      },
      {
        q: "All of the following statements regarding Herd Immunity are correct EXCEPT:",
        opts: [
          "It provides community protection beyond individual active immunity",
          "It is stronger for diseases that have NO subclinical or carrier cases",
          "It is affected by animal reservoirs and vector distribution",
          "It protects unimmunized individuals against Tetanus"
        ],
        ans: 3,
        exp: "Tetanus is a non-communicable environmental clostridial infection; herd immunity does NOT protect unimmunized individuals against tetanus."
      },
      {
        q: "In the hierarchy of Evidence-Based Medicine (EBM), which source represents the WEAKEST level of evidence?",
        opts: [
          "Personal clinical impression / Expert opinion",
          "Randomized controlled trials (RCT)",
          "Case report / Case series",
          "Meta-analysis"
        ],
        ans: 0,
        exp: "Personal impression / anecdotal expert opinion sits at the bottom of the evidence-based medicine hierarchy."
      },
      {
        q: "John Snow's historic investigation demonstrating Cholera transmission via the Broad Street water pump in London is a classic example of a:",
        opts: [
          "Prospective cohort study",
          "Cross-sectional survey",
          "Natural experiment study",
          "Randomized controlled trial"
        ],
        ans: 2,
        exp: "John Snow's classic cholera outbreak study comparing two water supply companies is the quintessential Natural Experiment."
      },
      {
        q: "Hypothesis testing can NOT be performed by which study design?",
        opts: [
          "Descriptive epidemiological studies",
          "Analytical observational studies",
          "Case-control studies",
          "Cohort studies"
        ],
        ans: 0,
        exp: "Descriptive studies formulate hypotheses regarding disease distribution, whereas Analytical studies test those hypotheses."
      },
      {
        q: "The 'Reverse Cold Chain' system is employed for:",
        opts: [
          "Transporting expired vaccines back to the manufacturer",
          "Transporting stool specimens from acute flaccid paralysis (AFP) polio cases under cold conditions to the laboratory",
          "Testing vaccine potency in cold storage",
          "Carrying routine vaccines to outreach sessions"
        ],
        ans: 1,
        exp: "Reverse Cold Chain involves transporting clinical specimens (e.g. stool samples for poliovirus isolation) from field clinics to central laboratories at +2°C to +8°C."
      },
      {
        q: "Disability-Free Life Expectancy (active life expectancy) is measured by:",
        opts: [
          "Human Development Index (HDI)",
          "Physical Quality of Life Index (PQLI)",
          "Sullivan's Index",
          "Chandler's Index"
        ],
        ans: 2,
        exp: "Sullivan's Index measures disability-free life expectancy by subtracting years of bed disability and institutional care from total life expectancy."
      },
      {
        q: "All of the following statements regarding Premunition (concomitant infection-immunity) are true EXCEPT:",
        opts: [
          "It is beneficial to the infected host individual",
          "It provides solid herd immunity to the whole community",
          "It displays parasite species specificity",
          "It prevents severe superinfection by the same pathogen species"
        ],
        ans: 1,
        exp: "Premunition protects the individual carrying the latent pathogen from severe re-infection, but does not provide community herd immunity."
      },
      {
        q: "Which of the following is a classic hospital-based observational study design?",
        opts: [
          "Prospective cohort study",
          "Hospital-based Case-Control study",
          "Cross-sectional population study",
          "Community intervention trial"
        ],
        ans: 1,
        exp: "Hospital-based Case-Control studies recruit diseased cases and non-diseased controls directly from hospital admissions."
      },
      {
        q: "In epidemiological methodology, a systematic series of structured questions designed to evaluate all host, agent, and environmental factors of a disease is a:",
        opts: [
          "Health model",
          "Epidemiological triad",
          "Epidemiological surveillance questionnaire / model",
          "Mathematical simulation model"
        ],
        ans: 2,
        exp: "Epidemiological surveillance questionnaires systematically investigate host, agent, and environmental determinants of disease outbreaks."
      }
    ]
  },
      //------------------------------------------UNIT 4-----------------------------------------------//
  {
    id: 4,
    name: "Screening of Disease",
    emoji: "🔍",
    color: "lime",
    questions: [
      {
        q: "In the natural history model of disease (Point A: Disease onset, Point B: First possible detection, Point C: Final critical point, Point D: Usual time of diagnosis, Point E: Final outcome), a screening program is most effective if applied between:",
        opts: [
          "Point A and Point B",
          "Point A and Point C",
          "Point B and Point C",
          "Point C and Point D"
        ],
        ans: 2,
        exp: "Screening is effective between Point B (first possible point of detection) and Point C (final critical point after which treatment cannot alter disease outcome)."
      },
      {
        q: "Screening tests used in school health services for early disease detection represent which level of prevention?",
        opts: [
          "Primary prevention",
          "Secondary prevention",
          "Tertiary prevention",
          "Primordial prevention"
        ],
        ans: 1,
        exp: "Screening tests identify presymptomatic or early subclinical cases to allow early diagnosis and prompt treatment, which defines Secondary Prevention."
      },
      {
        q: "In the 'Iceberg Phenomenon' of disease, the physician sees the tip (clinical cases). The essential purpose of a screening test is to identify the:",
        opts: [
          "Tip of the iceberg",
          "Hidden / submerged portion of the iceberg",
          "Both tip and submerged portion",
          "Waterline demarcation"
        ],
        ans: 1,
        exp: "Screening tests detect presymptomatic, subclinical, and latent cases that form the submerged, hidden portion of the epidemiological iceberg."
      },
      {
        q: "The diagnostic power of a test to correctly exclude the disease in non-diseased individuals is best reflected by:",
        opts: [
          "Sensitivity",
          "Specificity",
          "Positive predictive value",
          "Negative predictive value"
        ],
        ans: 3,
        exp: "Negative Predictive Value (NPV) measures the probability that a person with a negative test result truly does not have the disease."
      },
      {
        q: "‘Lead time’ in disease screening is defined as the time interval between:",
        opts: [
          "Disease onset and first possible point of detection",
          "First possible point of detection and usual time of clinical diagnosis",
          "Usual time of diagnosis and death",
          "Disease onset and final critical point"
        ],
        ans: 1,
        exp: "Lead time is the advance period of time by which diagnosis is brought forward through screening (time between point of first possible detection and usual time of diagnosis)."
      },
      {
        q: "Screening for a health condition in a population is strongly recommended when the condition has:",
        opts: [
          "Low case fatality rate and self-limiting course",
          "An unrecognizable presymptomatic stage",
          "A high prevalence, recognizable presymptomatic stage, and effective early treatment",
          "No known effective treatment"
        ],
        ans: 2,
        exp: "Screening criteria require the condition to be an important health problem with a recognizable latent/presymptomatic stage and an effective, accepted treatment."
      },
      {
        q: "Which of the following is the best example of Prospective (Selective) Screening?",
        opts: [
          "Cervical Pap smear in a 40-year-old asymptomatic female",
          "Neonatal screening for phenylketonuria",
          "Screening immigrants entering a country",
          "Pap smear performed in a patient presenting with vaginal bleeding"
        ],
        ans: 2,
        exp: "Screening specific high-risk groups (such as immigrants, workers exposed to hazards, or industrial cohorts) prior to entry or employment is Prospective / Selective Screening."
      },
      {
        q: "Iceberg phenomenon of disease is NOT demonstrated by which of the following infections?",
        opts: [
          "Poliomyelitis",
          "Rabies and Tetanus",
          "Hepatitis A",
          "Typhoid fever"
        ],
        ans: 1,
        exp: "Rabies and Tetanus exhibit 100% clinical manifestations with virtually no subclinical / inapparent infections, so they do NOT show the iceberg phenomenon."
      },
      {
        q: "Screening in general asymptomatic population is routinely recommended and effective in increasing survival for:",
        opts: [
          "Prostate cancer",
          "Lung cancer",
          "Cervical cancer and Breast cancer",
          "Pancreatic cancer"
        ],
        ans: 2,
        exp: "Cervical cancer (Pap smear / VIA) and Breast cancer (mammography / BSE) have proven population screening programs that significantly improve survival."
      },
      {
        q: "Screening tests for chronic diseases are intended to detect:",
        opts: [
          "Clinical cases present at hospitals",
          "Submerged part of the iceberg (subclinical cases and undiagnosed individuals)",
          "Terminally ill patients",
          "Cured individuals"
        ],
        ans: 1,
        exp: "Screening identifies unrecognized disease in asymptomatic individuals forming the submerged portion of the iceberg."
      },
      {
        q: "The advantage gained by early detection of disease via screening before symptoms ordinarily manifest is termed:",
        opts: [
          "Lead time",
          "Generation time",
          "Incubation period",
          "Serial interval"
        ],
        ans: 0,
        exp: "Lead time is the gain in time achieved by diagnosing a disease early through screening compared to standard clinical presentation."
      },
      {
        q: "Screening immigrants entering a country for tuberculosis is an example of:",
        opts: [
          "Mass screening",
          "High-risk / Prospective screening",
          "Multiphasic screening",
          "Opportunistic screening"
        ],
        ans: 1,
        exp: "Screening targeted demographic or occupational risk groups (like immigrants) is Prospective / High-Risk Screening."
      },
      {
        q: "In which cancer does population screening increase overall long-term survival most significantly?",
        opts: [
          "Prostate cancer",
          "Lung cancer",
          "Colon cancer and Cervical cancer",
          "Gastric cancer"
        ],
        ans: 2,
        exp: "Colon cancer and Cervical cancer screening markedly reduce mortality by identifying precursor lesions early."
      },
      {
        q: "The most specific biochemical screening test for evaluating Vitamin D deficiency status in clinical practice is:",
        opts: [
          "1,25-dihydroxy Vitamin D",
          "Serum calcium",
          "25-hydroxy Vitamin D [25(OH)D]",
          "Serum alkaline phosphatase"
        ],
        ans: 2,
        exp: "Circulating 25-hydroxy Vitamin D [25(OH)D] has a long half-life and reflects total cutaneous synthesis and dietary Vitamin D storage."
      },
      {
        q: "The standard diagnostic screening test for Diabetes Mellitus in asymptomatic individuals is:",
        opts: [
          "Urine sugar dipstick",
          "Postprandial blood sugar alone",
          "Fasting blood sugar (FBS) / HbA1c",
          "Random blood sugar"
        ],
        ans: 2,
        exp: "Fasting blood sugar (≥126 mg/dL) or HbA1c (≥6.5%) are standard biochemical criteria for diagnosing diabetes mellitus."
      },
      {
        q: "Visual Inspection with Acetic Acid (VIA) is widely used in resource-limited settings as a low-cost screening tool for:",
        opts: [
          "Ovarian cancer",
          "Endometrial cancer",
          "Cervical cancer",
          "Breast cancer"
        ],
        ans: 2,
        exp: "VIA (Visual Inspection with 3-5% Acetic Acid) detects acetowhite precancerous cervical lesions in low-resource screening programs."
      },
      {
        q: "In blood bank donor screening, screening for Hepatitis B virus is routinely performed using:",
        opts: [
          "HBeAg",
          "Anti-HBC IgM",
          "HBsAg (Hepatitis B Surface Antigen)",
          "HBV DNA PCR alone"
        ],
        ans: 2,
        exp: "HBsAg screening is mandatory for all donated blood units to prevent transfusion-transmitted Hepatitis B."
      },
      {
        q: "A screening test differs from a diagnostic test in that a screening test:",
        opts: [
          "Is applied to patients presenting with overt symptoms",
          "Is definitive and used as the basis for initiating major treatment",
          "Is applied to apparently healthy asymptomatic individuals and is less accurate",
          "Is always expensive and time-consuming"
        ],
        ans: 2,
        exp: "Screening tests are rapidly applied to apparently healthy individuals, are presumptive rather than definitive, and require diagnostic confirmation."
      },
      {
        q: "In a 2x2 contingency table for evaluating a screening test, the formula (True Positives + False Positives) represents:",
        opts: [
          "Total diseased individuals",
          "Total non-diseased individuals",
          "Total test-positive individuals",
          "Total test-negative individuals"
        ],
        ans: 2,
        exp: "(True Positives + False Positives) equals the total number of individuals who tested positive on the screening test."
      },
      {
        q: "The proportion of previously undetected disease cases brought to light in a population by a screening test is termed the test's:",
        opts: [
          "Sensitivity",
          "Specificity",
          "Yield",
          "Predictive value"
        ],
        ans: 2,
        exp: "Yield is the amount of previously unrecognized disease detected and brought to treatment as a result of screening."
      },
      {
        q: "Reliability (Repeatability / Precision) of a screening test means:",
        opts: [
          "The test measures what it intends to measure",
          "The test gives high true positive rates",
          "The test yields consistent, identical results when repeated under identical conditions",
          "The test excludes false positives"
        ],
        ans: 2,
        exp: "Reliability / Precision is the capability of a test to yield consistent results on repeated measurements under unchanged conditions."
      },
      {
        q: "Reliability of a screening test does NOT depend on / mean:",
        opts: [
          "Observer variation",
          "Biological variation in the subject",
          "Instrumental precision",
          "Measuring the true underlying biological state (Validity)"
        ],
        ans: 3,
        exp: "Measuring the true underlying state is Validity (accuracy), not Reliability (repeatability)."
      },
      {
        q: "Validity (Accuracy) of a screening test refers to:",
        opts: [
          "Repeatability of test readings",
          "Consistency between observers",
          "The ability of the test to correctly distinguish between who has the disease and who does not",
          "The cost-effectiveness of the test"
        ],
        ans: 2,
        exp: "Validity measures the degree to which a test accurately measures what it purports to measure (evaluated by Sensitivity and Specificity)."
      },
      {
        q: "Positive Predictive Value (PPV) of a screening test is MOST STRONGLY influenced by the:",
        opts: [
          "Prevalence of the disease in the tested population",
          "Sample size of the study",
          "Cost of the test",
          "Incidence of disease alone"
        ],
        ans: 0,
        exp: "Positive Predictive Value increases directly as disease prevalence in the population increases."
      },
      {
        q: "A test has 90% sensitivity and 90% specificity. If applied to a population with 50% disease prevalence, the Positive Predictive Value (PPV) will be:",
        opts: [
          "10%",
          "50%",
          "90%",
          "99%"
        ],
        ans: 2,
        exp: "When Sensitivity = Specificity = 90% and Prevalence = 50%: TP = 45, FP = 5. PPV = 45 / (45 + 5) = 90%."
      },
      {
        q: "In a clinical study, 37.5°C temperature cutoff for diagnosing appendicitis showed sensitivity of 80% and specificity of 60%. Specificity means:",
        opts: [
          "80% of appendicitis patients had temp > 37.5°C",
          "60% of patients without appendicitis had temp ≤ 37.5°C",
          "40% of patients without appendicitis had temp > 37.5°C",
          "60% of all emergency patients had appendicitis"
        ],
        ans: 1,
        exp: "Specificity (60%) is the proportion of non-diseased individuals (no appendicitis) who test negative (temperature ≤ 37.5°C)."
      },
      {
        q: "Specificity of a screening test is defined as the ability of the test to correctly identify:",
        opts: [
          "True positives (diseased individuals)",
          "False positives",
          "True negatives (absence of disease in non-diseased individuals)",
          "False negatives"
        ],
        ans: 2,
        exp: "Specificity = True Negatives / (True Negatives + False Positives)—measuring the proportion of non-diseased persons correctly identified as negative."
      },
      {
        q: "The diagnostic power of a screening test to exclude disease in a healthy patient is reflected by:",
        opts: [
          "Sensitivity",
          "Specificity",
          "Positive predictive value",
          "Negative predictive value"
        ],
        ans: 3,
        exp: "Negative Predictive Value (NPV) indicates the confidence that a negative test result correctly excludes disease."
      },
      {
        q: "If screening tests are applied in Series (sequential testing), what happens to net sensitivity and net specificity?",
        opts: [
          "Net sensitivity increases, net specificity decreases",
          "Net sensitivity decreases, net specificity increases",
          "Both net sensitivity and specificity increase",
          "Both net sensitivity and specificity decrease"
        ],
        ans: 1,
        exp: "Serial (sequential) testing increases Net Specificity but decreases Net Sensitivity."
      },
      {
        q: "If screening tests are applied in Parallel (simultaneous testing), what happens to net sensitivity and net specificity?",
        opts: [
          "Net sensitivity increases, net specificity decreases",
          "Net sensitivity decreases, net specificity increases",
          "Both increase",
          "Both decrease"
        ],
        ans: 0,
        exp: "Parallel (simultaneous) testing increases Net Sensitivity but decreases Net Specificity."
      },
      {
        q: "A screening test is used in Population A (high prevalence) and Population B (low prevalence). Compared to Population B, Population A will exhibit:",
        opts: [
          "Higher Sensitivity",
          "Higher Specificity",
          "Higher Positive Predictive Value (PPV)",
          "Higher Negative Predictive Value (NPV)"
        ],
        ans: 2,
        exp: "Positive Predictive Value (PPV) rises as disease prevalence increases."
      },
      {
        q: "Due to a successful prevention campaign, disease prevalence decreases significantly. What effect will this have on PPV and NPV of a screening test?",
        opts: [
          "PPV increases and NPV decreases",
          "PPV decreases and NPV increases",
          "Both PPV and NPV increase",
          "Both PPV and NPV decrease"
        ],
        ans: 1,
        exp: "Lower disease prevalence leads to a lower Positive Predictive Value (PPV) and a higher Negative Predictive Value (NPV)."
      },
      {
        q: "Validity of a screening test is evaluated using:",
        opts: [
          "Inter-observer agreement",
          "Repeatability coefficient",
          "Sensitivity and Specificity against a Gold Standard",
          "Cost-efficiency ratio"
        ],
        ans: 2,
        exp: "Validity is determined by calculating Sensitivity and Specificity against an established Gold Standard diagnostic test."
      },
      {
        q: "The probability that a screening test will correctly identify a truly diseased person (True Positive Rate) is termed:",
        opts: [
          "Sensitivity",
          "Specificity",
          "Positive predictive value",
          "Likelihood ratio"
        ],
        ans: 0,
        exp: "Sensitivity = True Positives / (True Positives + False Negatives)—measuring true positive detection rate."
      },
      {
        q: "When two screening tests are used in parallel (simultaneously) to diagnose Deep Vein Thrombosis, the primary benefit achieved is:",
        opts: [
          "Increased net specificity",
          "Increased net sensitivity (fewer false negatives missed)",
          "Decreased total financial cost",
          "Increased positive predictive value"
        ],
        ans: 1,
        exp: "Parallel testing ensures any positive result on either test triggers diagnosis, maximizing Net Sensitivity and capturing positive cases."
      },
      {
        q: "Evaluating blood pressure on the same individual across multiple visits yields 120/80, 122/82, and 121/79 mm Hg. This test demonstrates high:",
        opts: [
          "Validity",
          "Reliability / Repeatability",
          "Sensitivity",
          "Specificity"
        ],
        ans: 1,
        exp: "Consistency across repeated measurements under similar conditions defines high Reliability / Repeatability."
      },
      {
        q: "In screening terminology, Sensitivity is inversely related to Specificity when:",
        opts: [
          "The diagnostic cutoff point on a continuous biological variable (e.g. blood sugar) is shifted",
          "Sample size is increased",
          "Prevalence changes",
          "Observer bias is removed"
        ],
        ans: 0,
        exp: "Shifting the cutoff point on a continuous scale increases sensitivity while decreasing specificity (or vice versa)."
      },
      {
        q: "The clinical usefulness of a screening test in a community depends most critically on its:",
        opts: [
          "Cost alone",
          "Positive Predictive Value (which depends on disease prevalence)",
          "Technical complexity",
          "Number of observers"
        ],
        ans: 1,
        exp: "Positive Predictive Value determines how reliably a positive test result predicts actual clinical disease in the community."
      },
      {
        q: "In a 2x2 table (a = True Positives, b = False Positives, c = False Negatives, d = True Negatives), Sensitivity is calculated as:",
        opts: [
          "a / (a + c)",
          "d / (b + d)",
          "a / (a + b)",
          "d / (c + d)"
        ],
        ans: 0,
        exp: "Sensitivity = True Positives / Total Diseased = a / (a + c)."
      },
      {
        q: "In a 2x2 table (a = True Positives, b = False Positives, c = False Negatives, d = True Negatives), Specificity is calculated as:",
        opts: [
          "a / (a + c)",
          "d / (b + d)",
          "a / (a + b)",
          "c / (a + c)"
        ],
        ans: 1,
        exp: "Specificity = True Negatives / Total Non-Diseased = d / (b + d)."
      },
      {
        q: "Specificity of a screening test refers specifically to its ability to detect:",
        opts: [
          "True positives",
          "True negatives (absence of disease in healthy individuals)",
          "False positives",
          "False negatives"
        ],
        ans: 1,
        exp: "Specificity measures the proportion of healthy (non-diseased) individuals correctly identified as negative."
      },
      {
        q: "In a population of 10,000 with 500 cases (Prevalence = 5%), a test with 90% sensitivity and 90% specificity yields how many False Positives?",
        opts: [
          "50",
          "450",
          "950",
          "500"
        ],
        ans: 2,
        exp: "Diseased = 500. Non-diseased = 9,500. Specificity = 90% -> True Negatives = 90% of 9,500 = 8,550. False Positives = 9,500 - 8,550 = 950."
      },
      {
        q: "True statement regarding the Reliability of a screening test:",
        opts: [
          "It measures accuracy against a gold standard",
          "It depends on disease prevalence",
          "It yields identical results when repeated under identical conditions",
          "It is synonymous with sensitivity"
        ],
        ans: 2,
        exp: "Reliability / Precision is the consistency of results on repeated testing."
      },
      {
        q: "A screening test has a high False Positive rate in a community. This implies that the test has:",
        opts: [
          "High Sensitivity",
          "Low Specificity",
          "High Specificity",
          "High Positive Predictive Value"
        ],
        ans: 1,
        exp: "High False Positives occur when Specificity is low (False Positive Rate = 1 - Specificity)."
      },
      {
        q: "Specificity is the capacity of a test to correctly identify:",
        opts: [
          "Persons with the disease",
          "Persons without the disease (True Negatives)",
          "Carrier states",
          "Early complications"
        ],
        ans: 1,
        exp: "Specificity = True Negatives / Total Non-Diseased."
      },
      {
        q: "To rule out a disease with high certainty (low false negatives), a clinician should choose a screening test with high:",
        opts: [
          "Sensitivity (SnNOut)",
          "Specificity",
          "Positive predictive value",
          "Inter-observer variation"
        ],
        ans: 0,
        exp: "SnNOut: A test with high Sensitivity when Negative rules OUT the disease (low false negative rate)."
      },
      {
        q: "To confirm a diagnosis with high certainty (low false positives), a clinician should choose a diagnostic test with high:",
        opts: [
          "Sensitivity",
          "Specificity (SpPIn)",
          "Negative predictive value",
          "Yield"
        ],
        ans: 1,
        exp: "SpPIn: A test with high Specificity when Positive rules IN the disease (low false positive rate)."
      },
      {
        q: "A clinician orders 6 screening tests for SLE. Interpreting any single positive test as diagnostic (parallel interpretation) will:",
        opts: [
          "Increase overall sensitivity and decrease overall specificity",
          "Decrease overall sensitivity",
          "Increase positive predictive value",
          "Eliminate false positives"
        ],
        ans: 0,
        exp: "Parallel testing increases Net Sensitivity but decreases Net Specificity (producing more false positives)."
      },
      {
        q: "An automated hemoglobinometer measures blood samples as 9.4, 9.6, 9.5, 9.4 g/dL, while true reference cyanmethemoglobin value is 12.0 g/dL. This device exhibits:",
        opts: [
          "High validity, low reliability",
          "High reliability (precision), low validity (accuracy)",
          "Low reliability, low validity",
          "High validity, high reliability"
        ],
        ans: 1,
        exp: "The measurements are consistent (high reliability) but systematically far from the true value (low validity)."
      },
      {
        q: "If the prevalence of a disease in a population increases, which screening parameter INCREASES correspondingly?",
        opts: [
          "Positive Predictive Value (PPV)",
          "Negative Predictive Value (NPV)",
          "Sensitivity",
          "Specificity"
        ],
        ans: 0,
        exp: "Positive Predictive Value (PPV) rises directly as disease prevalence increases."
      },
      {
        q: "Which of the following statements is/are TRUE regarding the properties of a screening test?",
        opts: [
          "Sensitivity equals 1 minus False Negative Rate",
          "Specificity equals 1 minus False Positive Rate",
          "Positive Predictive Value depends on disease prevalence",
          "All of the above are true"
        ],
        ans: 3,
        exp: "Sensitivity = 1 - False Negative Rate; Specificity = 1 - False Positive Rate; and Positive Predictive Value increases directly with disease prevalence."
      },
      {
        q: "A population of 10,000 has 500 diabetic patients. A new diagnostic test yields 350 True Positives and 1,900 False Positives. Which of the following statements is correct?",
        opts: [
          "Disease prevalence is 5%",
          "Sensitivity of the test is 70%",
          "Specificity of the test is 80%",
          "All of the above statements are correct"
        ],
        ans: 3,
        exp: "Prevalence = 500/10,000 = 5%. Sensitivity = 350/500 = 70%. True Negatives = 9,500 - 1,900 = 7,600. Specificity = 7,600/9,500 = 80%."
      },
      {
        q: "In a 2x2 table (A = True Positives, B = False Positives, C = False Negatives, D = True Negatives), the formula A / (A + B) represents:",
        opts: [
          "Specificity",
          "Sensitivity",
          "Positive Predictive Value (PPV)",
          "Negative Predictive Value (NPV)"
        ],
        ans: 2,
        exp: "A / (A + B) = True Positives / Total Test Positives = Positive Predictive Value (PPV)."
      },
      {
        q: "Sensitivity of a screening test is calculated as:",
        opts: [
          "True Positives / (True Positives + False Negatives)",
          "True Positives / (True Positives + False Positives)",
          "True Negatives / (True Negatives + False Positives)",
          "True Negatives / (True Negatives + False Negatives)"
        ],
        ans: 0,
        exp: "Sensitivity = True Positives / Total Diseased = TP / (TP + FN)."
      },
      {
        q: "A screening test produces the largest number of False Positives when applied in a population with:",
        opts: [
          "High specificity",
          "High sensitivity",
          "High prevalence",
          "Low prevalence"
        ],
        ans: 3,
        exp: "In a low-prevalence population, the overwhelming majority are healthy, generating a higher absolute number of False Positives."
      },
      {
        q: "The capacity of a screening test to correctly identify the percentage of sick individuals who actually have the condition is called:",
        opts: [
          "Sensitivity",
          "Specificity",
          "Positive predictive value",
          "Repeatability"
        ],
        ans: 0,
        exp: "Sensitivity measures the probability of a positive test result in diseased individuals."
      },
      {
        q: "The single most important prerequisite attribute for an effective screening test in community programs is high:",
        opts: [
          "Specificity",
          "Sensitivity",
          "Cost",
          "Technical complexity"
        ],
        ans: 1,
        exp: "A screening test must possess high Sensitivity to minimize false negatives and capture as many early cases as possible."
      },
      {
        q: "Validity (accuracy) of a screening test includes which components?",
        opts: [
          "Sensitivity and Specificity",
          "Precision and Repeatability",
          "Acceptability and Feasibility",
          "Cost and Yield"
        ],
        ans: 0,
        exp: "Validity measures how close a test comes to measuring the true biological state, expressed through Sensitivity and Specificity."
      },
      {
        q: "When disease prevalence increases in a population, which of the following screening metrics increases?",
        opts: [
          "Sensitivity",
          "Specificity",
          "Positive Predictive Value (PPV)",
          "Negative Predictive Value (NPV)"
        ],
        ans: 2,
        exp: "Positive Predictive Value (PPV) rises directly as disease prevalence increases."
      },
      {
        q: "Positive Predictive Value (PPV) is a mathematical function of Sensitivity, Specificity, and:",
        opts: [
          "Incidence rate",
          "Disease Prevalence",
          "Negative predictive value",
          "Sample size alone"
        ],
        ans: 1,
        exp: "PPV depends on Sensitivity, Specificity, and the underlying Prevalence of the disease in the population."
      },
      {
        q: "Which statement regarding Positive Predictive Value (PPV) is TRUE?",
        opts: [
          "It increases directly as disease prevalence increases",
          "It decreases as disease prevalence increases",
          "It is completely independent of disease prevalence",
          "It doubles when disease prevalence drops to zero"
        ],
        ans: 0,
        exp: "PPV has a direct relationship with prevalence; higher prevalence yields higher PPV."
      },
      {
        q: "A screening study of 5,000 subjects (500 diseased, 4,500 healthy) yields 350 True Positives and 3,000 True Negatives. Which statement is correct?",
        opts: [
          "Sensitivity is 70% and Specificity is 66.7%",
          "Sensitivity is 50% and Specificity is 90%",
          "Sensitivity is 80% and Specificity is 70%",
          "Sensitivity is 90% and Specificity is 50%"
        ],
        ans: 0,
        exp: "Sensitivity = 350 / 500 = 70%. Specificity = 3,000 / 4,500 = 66.7%."
      },
      {
        q: "A screening test with Sensitivity = 0.90 and Specificity = 0.80 is applied to a population with 30% disease prevalence. The Positive Predictive Value (PPV) is approximately:",
        opts: [
          "30%",
          "50%",
          "66%",
          "90%"
        ],
        ans: 2,
        exp: "Diseased = 30 (TP = 27, FN = 3). Healthy = 70 (TN = 56, FP = 14). PPV = 27 / (27 + 14) = 27 / 41 ≈ 65.8% (~66%)."
      },
      {
        q: "Sensitivity of a screening test is mathematically defined as:",
        opts: [
          "True Positives / (True Positives + False Positives)",
          "True Negatives / (True Negatives + False Positives)",
          "True Positives / (True Positives + False Negatives)",
          "True Negatives / (True Negatives + False Negatives)"
        ],
        ans: 2,
        exp: "Sensitivity = True Positives / Total Diseased = TP / (TP + FN)."
      },
      {
        q: "Sensitivity measures the capability of a test to detect:",
        opts: [
          "True Positives (actual cases of disease)",
          "True Negatives",
          "False Positives",
          "Healthy individuals"
        ],
        ans: 0,
        exp: "Sensitivity is the proportion of actual diseased individuals who receive a positive test result."
      },
      {
        q: "In screening evaluation, the overall Accuracy (Validity) of a test is calculated as:",
        opts: [
          "True Positives / Total Population",
          "(True Positives + True Negatives) / Total Tested Population",
          "True Negatives / Total Non-Diseased",
          "True Positives / Total Positives"
        ],
        ans: 1,
        exp: "Overall Accuracy = (True Positives + True Negatives) / (TP + FP + FN + TN)."
      },
      {
        q: "Sensitivity of a test refers to its ability to identify:",
        opts: [
          "True positives among diseased individuals",
          "False positives",
          "True negatives",
          "Borderline normal cases"
        ],
        ans: 0,
        exp: "Sensitivity measures true positive identification among diseased individuals."
      },
      {
        q: "A False Negative screening result means that an individual:",
        opts: [
          "Has the disease but tests negative",
          "Does not have the disease but tests positive",
          "Has the disease and tests positive",
          "Does not have the disease and tests negative"
        ],
        ans: 0,
        exp: "False Negative describes a diseased subject falsely identified as negative by the screening test."
      },
      {
        q: "Specificity of a screening test measures the proportion of:",
        opts: [
          "Diseased individuals with positive tests",
          "Non-diseased (healthy) individuals correctly identified as negative (True Negatives)",
          "Non-diseased individuals with positive tests",
          "Diseased individuals with negative tests"
        ],
        ans: 1,
        exp: "Specificity = True Negatives / Total Non-Diseased."
      },
      {
        q: "A screening test is described as highly Sensitive if it yields:",
        opts: [
          "Many false positives",
          "Very few false negatives",
          "Many false negatives",
          "Low predictive value"
        ],
        ans: 1,
        exp: "High sensitivity minimizes false negatives, ensuring almost all cases are detected."
      },
      {
        q: "A high number of False Positive results in a community screening program signifies that the disease in that population has:",
        opts: [
          "High prevalence and high incidence",
          "Low prevalence (or test has low specificity)",
          "High incidence and low prevalence",
          "100% case fatality"
        ],
        ans: 1,
        exp: "When disease prevalence is low, the non-diseased population is huge, generating a high proportion of False Positives relative to True Positives."
      },
      {
        q: "Specificity of a diagnostic or screening test means:",
        opts: [
          "True Positive rate",
          "True Negative rate",
          "False Positive rate",
          "False Negative rate"
        ],
        ans: 1,
        exp: "Specificity represents the True Negative rate among non-diseased individuals."
      },
      {
        q: "An unacceptably high number of False Positive test results in a screening program is caused by:",
        opts: [
          "High test specificity",
          "Low test specificity (or low disease prevalence)",
          "High disease prevalence",
          "High test sensitivity"
        ],
        ans: 1,
        exp: "False Positive Rate = 1 - Specificity. Lower specificity directly increases the false positive count."
      },
      {
        q: "Positive Predictive Value (PPV) of a screening test does NOT depend directly on:",
        opts: [
          "Sensitivity of the test",
          "Specificity of the test",
          "Prevalence of the disease",
          "Incidence rate of the disease"
        ],
        ans: 3,
        exp: "PPV depends on Prevalence, Sensitivity, and Specificity (not directly on incidence rate)."
      },
      {
        q: "The numerator used in calculating Sensitivity is:",
        opts: [
          "False Positives",
          "False Negatives",
          "True Negatives",
          "True Positives"
        ],
        ans: 3,
        exp: "Sensitivity = True Positives / (True Positives + False Negatives). Numerator = True Positives."
      },
      {
        q: "A screening test produces positive results in 50% of diseased subjects and 10% of healthy subjects. What is the Specificity of the test?",
        opts: [
          "50%",
          "90% (0.90)",
          "83%",
          "10%"
        ],
        ans: 1,
        exp: "Healthy subjects testing positive (False Positive Rate) = 10%. Specificity = 100% - 10% = 90% (0.90)."
      },
      {
        q: "True positive cases are correctly detected by which metric of a screening test?",
        opts: [
          "Specificity",
          "Sensitivity",
          "Positive predictive value",
          "Negative predictive value"
        ],
        ans: 1,
        exp: "Sensitivity is the true positive detection rate among diseased subjects."
      },
      {
        q: "The denominator used in calculating Positive Predictive Value (PPV) is:",
        opts: [
          "True Positives + False Negatives",
          "True Positives + True Negatives",
          "True Positives + False Positives (Total Test Positives)",
          "True Negatives + False Positives"
        ],
        ans: 2,
        exp: "PPV = True Positives / (True Positives + False Positives)."
      },
      {
        q: "Specificity of a screening test indicates its ability to detect:",
        opts: [
          "True Positives",
          "True Negatives",
          "False Positives",
          "False Negatives"
        ],
        ans: 1,
        exp: "Specificity measures true negative detection among healthy individuals."
      },
      {
        q: "True positivity in diseased subjects is indicated by test:",
        opts: [
          "Sensitivity",
          "Specificity",
          "Predictive value",
          "Reliability"
        ],
        ans: 0,
        exp: "Sensitivity reflects true positive detection in diseased subjects."
      },
      {
        q: "A highly Sensitive screening test characteristically exhibits:",
        opts: [
          "Increased False Positives",
          "Decreased False Positives",
          "Increased False Negatives",
          "Decreased False Negatives"
        ],
        ans: 3,
        exp: "High sensitivity reduces False Negatives to a minimum (SnNOut)."
      },
      {
        q: "Population-based mass screening is recommended and practiced for early detection of cancers of the:",
        opts: [
          "Breast, Cervix, and Colon",
          "Pancreas",
          "Ovary",
          "Brain"
        ],
        ans: 0,
        exp: "Population screening is recommended for Breast cancer (mammography/BSE), Cervical cancer (Pap smear/VIA), and Colon cancer (colonoscopy/fecal occult blood)."
      },
      {
        q: "Which of the following conditions is NOT targeted under National Screening Programs in India?",
        opts: [
          "Diabetes mellitus",
          "Cervical cancer",
          "Refractive errors in school children",
          "Dental caries"
        ],
        ans: 3,
        exp: "National Health Programs include screening for NCDs (Diabetes, Hypertension, Oral/Breast/Cervical cancers) and Refractive Errors, but not routine mass screening for dental caries."
      },
      {
        q: "Which of the following tumor markers is NOT recommended for routine population screening due to low sensitivity and specificity in early stages?",
        opts: [
          "Pap smear for Cervical cancer",
          "Serum CA-125 for Ovarian cancer screening in general population",
          "Mammography for Breast cancer",
          "Visual inspection with acetic acid (VIA)"
        ],
        ans: 1,
        exp: "CA-125 is elevated in benign gynecological conditions and lacks necessary specificity for screening asymptomatic general populations for ovarian cancer."
      },
      {
        q: "Standard screening modalities for Breast and Genital tract cancers in females include:",
        opts: [
          "CA-125 alone",
          "Mammography, Pap smear, and Visual Inspection with Acetic acid (VIA)",
          "Office endometrial aspiration",
          "Pelvic CT scan"
        ],
        ans: 1,
        exp: "Mammography (breast), Pap smear, and VIA (cervix) are established primary screening modalities."
      },
      {
        q: "The optimal time for a woman to perform monthly Breast Self-Examination (BSE) is:",
        opts: [
          "1 week before menstruation",
          "1 week (7–10 days) after the start of menstruation",
          "During peak ovulation",
          "Any day during active menstrual flow"
        ],
        ans: 1,
        exp: "BSE should be performed 7–10 days after menstruation begins, when breast tissue is least nodular and tender."
      },
      {
        q: "An epidemiological survey designed to identify 'at risk' asymptomatic individuals in a population is termed:",
        opts: [
          "Outbreak investigation",
          "Screening",
          "Active surveillance",
          "Tertiary rehabilitation"
        ],
        ans: 1,
        exp: "Screening consists of epidemiological surveys to identify unrecognized risk or early disease in apparently healthy 'at risk' populations."
      },
      {
        q: "The primary method of choice for mass case-finding and tuberculosis detection in community health programs in India is:",
        opts: [
          "Tuberculin skin testing (Mantoux)",
          "Mass Miniature Radiography (MMR)",
          "Sputum smear examination by direct microscopy",
          "Sputum culture"
        ],
        ans: 2,
        exp: "Direct sputum smear microscopy for Acid-Fast Bacilli (AFB) is the primary diagnostic and screening tool for TB case-finding under NTEP."
      }
    ]
  },
      //------------------------------------------UNIT 5-----------------------------------------------//
  {
    id: 5,
    name: "Communicable and Non-communicable Diseases",
    emoji: "🫀",
    color: "red",
    questions: [
      {
        q: "The period of infectivity (communicability) of Chickenpox lasts for:",
        opts: [
          "Until the last scab falls off",
          "1–2 days before to 5–6 days after the onset of rash",
          "3 days after the onset of rash",
          "Until the fever subsides"
        ],
        ans: 1,
        exp: "Chickenpox is communicable from 1–2 days before the rash appears until 5–6 days after rash onset (scabs themselves are non-infective)."
      },
      {
        q: "Chickenpox (Varicella) is characterized by all of the following EXCEPT:",
        opts: [
          "Scabs contain live infectious virus",
          "Pleomorphic rash (all stages visible simultaneously)",
          "Centripetal dew-drop-like rash distribution",
          "Palms and soles are characteristically spared"
        ],
        ans: 0,
        exp: "Unlike Smallpox, the crusts/scabs of Chickenpox are non-infective because they consist of dead tissue and contain no live virus."
      },
      {
        q: "Smallpox global eradication was successful due to all of the following epidemiological reasons EXCEPT:",
        opts: [
          "Subclinical cases did not transmit the disease",
          "A highly effective freeze-dried vaccine was available",
          "Infection provided lifelong durable immunity",
          "Cross-resistance existed with animal pox viruses"
        ],
        ans: 3,
        exp: "Smallpox eradication succeeded because there was no animal reservoir, subclinical transmission did not occur, cases were easily identifiable, and a potent vaccine existed (not due to animal pox cross-resistance)."
      },
      {
        q: "All of the following statements regarding Varicella zoster virus infection are true EXCEPT:",
        opts: [
          "Causes recurring clinical chickenpox in 10–30% of adults",
          "Pleomorphic rash with all stages visible simultaneously",
          "Secondary attack rate approaches 90%",
          "Rash is centripetal and prominent on flexor surfaces"
        ],
        ans: 0,
        exp: "A single attack of Varicella confers lifelong immunity against chickenpox; reactivation later in life causes Herpes zoster (shingles), not recurring primary chickenpox."
      },
      {
        q: "Which of the following factors contributed to the successful global eradication of Smallpox?",
        opts: [
          "Absence of a human carrier state and animal reservoir",
          "Availability of effective antiviral chemotherapy",
          "High rate of asymptomatic vector transmission",
          "Short duration of vaccine immunity"
        ],
        ans: 0,
        exp: "The absence of non-human animal reservoirs or long-term carrier states made smallpox eradication feasible."
      },
      {
        q: "The World Health Organization (WHO) officially declared the global eradication of Smallpox on:",
        opts: [
          "26th October 1977",
          "5th July 1975",
          "17th May 1975",
          "8th May 1980"
        ],
        ans: 3,
        exp: "The 33rd World Health Assembly officially declared global eradication of smallpox on 8th May 1980."
      },
      {
        q: "The Secondary Attack Rate (SAR) of Chickenpox among susceptible household contacts is approximately:",
        opts: [
          "60%",
          "50%",
          "90%",
          "40%"
        ],
        ans: 2,
        exp: "Chickenpox is highly contagious with a high household Secondary Attack Rate of approximately 90%."
      },
      {
        q: "The Chickenpox (Varicella) vaccine is classified as a:",
        opts: [
          "Live attenuated vaccine (Oka strain)",
          "Killed viral vaccine",
          "Conjugate vaccine",
          "Toxoid vaccine"
        ],
        ans: 0,
        exp: "Varicella vaccine is a live attenuated viral vaccine prepared from the Oka strain."
      },
      {
        q: "Chickenpox is communicable to contacts during which period relative to rash appearance?",
        opts: [
          "2 days before and 2 days after rash appearance",
          "1–2 days before and up to 5 days after rash appearance",
          "4 days before and 4 days after rash appearance",
          "7 days after rash appearance only"
        ],
        ans: 1,
        exp: "Period of communicability for chickenpox is from 1–2 days before rash onset until 5 days after rash appearance."
      },
      {
        q: "Infectivity of a patient with Chickenpox ceases when:",
        opts: [
          "Fever subsides",
          "All lesions turn into dry scabs/crusts (around 6 days after rash onset)",
          " vesicles turn into pustules",
          "Koplik spots disappear"
        ],
        ans: 1,
        exp: "Once all lesions have crusted over into dry scabs (typically 6 days after rash appearance), the patient is no longer infectious."
      },
      {
        q: "All of the following statements regarding Chickenpox are true EXCEPT:",
        opts: [
          "Crusts/scabs contain live infectious virus",
          "Rash is centripetal in distribution",
          "Pleomorphic rash (macules, papules, vesicles, crusts present simultaneously)",
          "Rapid progression of lesions from macules to vesicles"
        ],
        ans: 0,
        exp: "Crusts and scabs of chickenpox do NOT contain live virus and are completely non-infectious."
      },
      {
        q: "Regarding Chickenpox rash, all of the following are characteristic features EXCEPT:",
        opts: [
          "Lesions appear in successive crops",
          "Centripetal distribution (mainly on trunk)",
          "Dew-drop on a rose petal appearance",
          "Crusts remain infectious until they fall off"
        ],
        ans: 3,
        exp: "Scabs/crusts in chickenpox are non-infectious."
      },
      {
        q: "Which of the following statements is NOT true regarding Measles (Rubeola)?",
        opts: [
          "High secondary attack rate (~80%)",
          "Single serotype causes infection (lifelong immunity)",
          "Not infectious during the prodromal stage",
          "Airborne droplet transmission"
        ],
        ans: 2,
        exp: "Measles IS highly infectious during the prodromal catarrhal stage (4 days before to 5 days after rash onset)."
      },
      {
        q: "Which of the following is a rare, severe late neurological complication of Measles occurring years after primary infection?",
        opts: [
          "Otitis media",
          "Diarrhea",
          "Pneumonia",
          "Subacute Sclerosing Panencephalitis (SSPE / Dawson's encephalitis)"
        ],
        ans: 3,
        exp: "SSPE (Dawson's disease) is a rare fatal neurodegenerative complication of Measles developing 7–10 years after primary infection (7 cases per million)."
      },
      {
        q: "Which statement is correct regarding the epidemiological determinants of Measles?",
        opts: [
          "Measles virus survives outside the human body for weeks",
          "Healthy carriers are important reservoirs of infection",
          "Secondary attack rate of Measles (~80%) is slightly lower than Rubella (~90%)",
          "Incidence is significantly higher in males than females"
        ],
        ans: 2,
        exp: "Measles has a Secondary Attack Rate of 80%, compared to Rubella which has a SAR of 90%. Measles has no human carrier state."
      },
      {
        q: "All of the following statements regarding Measles are true EXCEPT:",
        opts: [
          "Koplik spots appear as the skin rash disappears",
          "Prevented by active and passive immunization",
          "Otitis media is the most common respiratory complication in children",
          "Post-measles state causes cell-mediated immunosuppression that can reactivate TB"
        ],
        ans: 0,
        exp: "Koplik spots appear in the prodromal stage (opposite upper 2nd molars) BEFORE the rash appears, and fade 1–2 days after rash onset."
      },
      {
        q: "All of the following are true regarding the Measles vaccine EXCEPT:",
        opts: [
          "Freeze-dried live attenuated vaccine (Edmonston-Zagreb strain)",
          "Administered as a single intramuscular dose of 0.5 ml",
          "Reconstituted vaccine must be used within 4 hours",
          "Associated with Toxic Shock Syndrome if reconstituted open vials are kept past 4 hours"
        ],
        ans: 1,
        exp: "Measles vaccine (0.5 ml) is administered strictly SUBCUTANEOUSLY (not intramuscularly)."
      },
      {
        q: "The sole natural reservoir of infection for Measles virus is:",
        opts: [
          "Human beings (cases only; no carrier state)",
          "Monkeys",
          "Soil",
          "Poultry"
        ],
        ans: 0,
        exp: "Humans are the only natural host and reservoir for Measles. Asymptomatic carrier states do not exist."
      },
      {
        q: "Which of the following clinical features is pathognomonic of Measles?",
        opts: [
          "Koplik spots on buccal mucosa during the prodromal stage",
          "Centripetal dew-drop vesicles",
          "Forchheimer's spots on soft palate",
          "Parotid swelling"
        ],
        ans: 0,
        exp: "Koplik spots (bluish-white specks surrounded by red aerola on buccal mucosa opposite upper 2nd molar) are pathognomonic of Measles."
      },
      {
        q: "Under WHO Measles Elimination strategy, a one-time nationwide campaign targeting all children aged 9 months to 14 years regardless of vaccination status is termed:",
        opts: [
          "Keep up strategy",
          "Follow up strategy",
          "Mop up strategy",
          "Catch up strategy"
        ],
        ans: 3,
        exp: "The 3-part WHO elimination strategy comprises Catch up (one-time mass campaign targeting 9m–14y), Keep up (routine 95%+ coverage), and Follow up (periodic campaigns every 2–4y)."
      },
      {
        q: "Koplik spots in Measles characteristically appear during which stage of illness?",
        opts: [
          "Prodromal (pre-eruptive) catarrhal stage",
          "Eruptive (rash) stage",
          "Post-measles stage",
          "Convalescent stage"
        ],
        ans: 0,
        exp: "Koplik spots appear 1–2 days before rash during the prodromal catarrhal stage."
      },
      {
        q: "The most common complication of Measles in young children is:",
        opts: [
          "Diarrhea / Otitis Media",
          "SSPE",
          "Encephalitis",
          "Myocarditis"
        ],
        ans: 0,
        exp: "Otitis media is the most common middle ear complication, and diarrhea is the most common general complication in young children."
      },
      {
        q: "The leading cause of mortality following Measles infection in developing countries is:",
        opts: [
          "SSPE",
          "Secondary bacterial infections (Pneumonia and Diarrhea)",
          "Acute encephalitis",
          "Febrile fits"
        ],
        ans: 1,
        exp: "Pneumonia and severe diarrhea resulting from post-measles immunosuppression account for the majority of measles-related deaths."
      },
      {
        q: "To achieve population herd immunity and eliminate Measles transmission, immunization coverage must reach at least:",
        opts: [
          "60%",
          "75%",
          "85%",
          "95%"
        ],
        ans: 3,
        exp: "Herd Immunity Threshold for Measles is high (92–95%), requiring at least 95% immunization coverage to interrupt endemic transmission."
      },
      {
        q: "Under India's Universal Immunization Programme (UIP), the 1st dose of Measles / MR vaccine is administered at:",
        opts: [
          "9 completed months of age",
          "6 weeks of age",
          "12 months of age",
          "15 months of age"
        ],
        ans: 0,
        exp: "1st dose of Measles / MR vaccine is given subcutaneously at 9 completed months of age (up to 12 months)."
      },
      {
        q: "To effectively block Measles transmission and prevent outbreaks, population immunity threshold must exceed:",
        opts: [
          "50%",
          "70%",
          "85%",
          "95%"
        ],
        ans: 3,
        exp: "Measles requires a herd immunity threshold of ~95% to prevent outbreak propagation."
      },
      {
        q: "All of the following statements regarding Measles epidemiology are true EXCEPT:",
        opts: [
          "Caused by an RNA Paramyxovirus",
          "Secondary attack rate is ~80%",
          "Transmitted via respiratory droplet nuclei",
          "Second clinical attacks occur frequently in adults"
        ],
        ans: 3,
        exp: "Measles infection provides solid, lifelong immunity; true second attacks are extremely rare."
      },
      {
        q: "Microscopically, pathognomonic multinucleated giant cells seen in lymphoid tissue during Measles infection are known as:",
        opts: [
          "Warthin-Finkeldey giant cells",
          "Reed-Sternberg cells",
          "Aschoff cells",
          "Langerhans giant cells"
        ],
        ans: 0,
        exp: "Warthin-Finkeldey cells (multinucleated syncytial giant cells) are pathognomonic microscopic findings in Measles."
      },
      {
        q: "Which nutritional deficiency is characteristically aggravated by Measles, leading to corneal ulceration and post-measles blindness?",
        opts: [
          "Vitamin A deficiency",
          "Vitamin C deficiency",
          "Iron deficiency",
          "Niacin deficiency"
        ],
        ans: 0,
        exp: "Measles rapidly depletes Vitamin A stores; routine high-dose Vitamin A (1 lakh IU at 9 months) prevents post-measles blindness."
      },
      {
        q: "The period of communicability for Measles extends from:",
        opts: [
          "1 day before to 1 day after rash",
          "2 days before to 2 days after rash",
          "4 days before to 5 days after the appearance of rash",
          "Until all scabs fall off"
        ],
        ans: 2,
        exp: "Measles is communicable from 4 days before to 5 days after the appearance of the rash."
      },
      {
        q: "The average Incubation Period of Measles (from exposure to appearance of rash) is approximately:",
        opts: [
          "3–5 days",
          "10–14 days (10 days to fever, 14 days to rash)",
          "21 days",
          "30 days"
        ],
        ans: 1,
        exp: "Incubation period of Measles is 10–14 days (10 days to fever onset, 14 days to rash eruption)."
      },
      {
        q: "All of the following are true regarding Measles EXCEPT:",
        opts: [
          "Prevented by active vaccine and passive immunoglobulin",
          "Koplik spots appear on buccal mucosa opposite upper 2nd molar",
          "Diarrhea is a frequent post-infection complication",
          "Subclinical cases contribute significantly to community transmission"
        ],
        ans: 3,
        exp: "Subclinical / inapparent cases of measles are virtually non-existent; nearly all infected individuals manifest overt clinical disease."
      },
      {
        q: "If a child receives Measles vaccine at 6 months of age during an outbreak, what is the correct subsequent immunization protocol?",
        opts: [
          "No further doses are required",
          "Repeat the standard dose at 9 completed months of age",
          "Give MMR vaccine at 5 years of age only",
          "Administer Vitamin A without re-vaccination"
        ],
        ans: 1,
        exp: "Doses given before 9 months may be neutralized by maternal antibodies; the valid 1st UIP dose must be repeated at 9 completed months."
      },
      {
        q: "The primary recommended strategy for Rubella control in India targets which priority group first and foremost?",
        opts: [
          "Women of reproductive age (15–49 years)",
          "Infants under 1 year",
          "Adolescent boys",
          "Elderly individuals"
        ],
        ans: 0,
        exp: "To prevent Congenital Rubella Syndrome (CRS), the 1st priority group for Rubella vaccination is females of reproductive age (15–49 years)."
      },
      {
        q: "The risk of severe congenital malformations in Congenital Rubella Syndrome (CRS) is HIGHEST if maternal infection occurs during:",
        opts: [
          "1st trimester (6–12 weeks of pregnancy)",
          "20–24 weeks of pregnancy",
          "24–28 weeks of pregnancy",
          "32–36 weeks of pregnancy"
        ],
        ans: 0,
        exp: "Maternal rubella infection during the 1st trimester (especially <11–12 weeks) carries up to a 90% risk of major fetal damage."
      },
      {
        q: "The classical clinical triad of Congenital Rubella Syndrome (CRS) consists of:",
        opts: [
          "Sensorineural deafness, Congenital heart defects (PDA), and Cataracts",
          "Microcephaly, Hydrocephalus, and Spina bifida",
          "Cleft lip, Cleft palate, and Polydactyly",
          "Hepatomegaly, Jaundice, and Renal agenesis"
        ],
        ans: 0,
        exp: "Gregg's triad of CRS includes Sensorineural Deafness (MC), Congenital Heart Defects (Patent Ductus Arteriosus), and Eye lesions (Cataracts)."
      },
      {
        q: "All of the following statements regarding Congenital Rubella Syndrome (CRS) are true EXCEPT:",
        opts: [
          "Diagnosed if infant has IgM rubella antibodies shortly after birth",
          "Diagnosed if IgG antibodies persist beyond 6 months of age",
          "Blueberry muffin skin lesions may occur due to extramedullary hematopoiesis",
          "Maternal infection after 16 weeks of gestation causes severe major structural malformations"
        ],
        ans: 3,
        exp: "Rubella infection acquired after 16 weeks of gestation causes virtually no major structural congenital malformations."
      },
      {
        q: "MMR (Measles-Mumps-Rubella) combination vaccine is routinely administered at what age?",
        opts: [
          "9–12 months",
          "15–18 months",
          "2–3 years",
          "5–6 years"
        ],
        ans: 1,
        exp: "MMR vaccine is recommended at 15–18 months of age."
      },
      {
        q: "All of the following are recognized clinical features of Rubella (German Measles) EXCEPT:",
        opts: [
          "Tender post-auricular and sub-occipital lymphadenopathy",
          "Forchheimer's spots on soft palate",
          "Short incubation period of < 10 days",
          "Transient arthralgia / arthritis in adult females"
        ],
        ans: 2,
        exp: "Incubation period of Rubella is 14–21 days (2–3 weeks), not < 10 days."
      },
      {
        q: "In an outbreak setting, the diagnosis of active Congenital Rubella Syndrome in a newborn is laboratory confirmed by detecting:",
        opts: [
          "Rubella-specific IgM antibodies in infant serum shortly after birth",
          "Maternal IgG antibodies alone at birth",
          "High serum IgE levels",
          "Positive tuberculin skin test"
        ],
        ans: 0,
        exp: "IgM does not cross the placenta; presence of Rubella-specific IgM in newborn serum indicates active fetal infection."
      },
      {
        q: "Which of the following statements regarding Congenital Rubella Syndrome (CRS) is FALSE?",
        opts: [
          "Maternal IgG alone in a newborn at birth confirms active fetal infection",
          "Sensorineural hearing loss is the single most common manifestation",
          "Patent Ductus Arteriosus (PDA) is the most common cardiac lesion",
          "Thrombocytopenic purpura produces blueberry muffin lesions"
        ],
        ans: 0,
        exp: "Maternal IgG passively crosses the placenta to all infants; persistent IgG after 6 months or infant IgM at birth is required to confirm CRS."
      },
      {
        q: "The most common complication of Mumps in young children is:",
        opts: [
          "Pneumonia",
          "Pancreatitis",
          "Aseptic meningitis",
          "Orchitis and epididymitis"
        ],
        ans: 2,
        exp: "Aseptic meningitis is the most common complication of Mumps in pediatric populations (whereas Orchitis is common in post-pubertal males)."
      },
      {
        q: "The average Incubation Period of Mumps is approximately:",
        opts: [
          "7 days",
          "10 days",
          "14 days",
          "18 days (range 12–24 days)"
        ],
        ans: 3,
        exp: "Average incubation period of Mumps is 18 days (range 12–24 days)."
      },
      {
        q: "Which of the following statements is NOT true regarding Influenza virus epidemiology?",
        opts: [
          "Influenza A virus undergoes frequent antigenic variations",
          "Antigenic drift is a gradual point mutation over time",
          "Antigenic shift is due to genetic reassortment of viral RNA segments",
          "Major worldwide pandemics are caused by antigenic drift"
        ],
        ans: 3,
        exp: "Major worldwide Pandemics are caused by Antigenic SHIFT (genetic reassortment), whereas Antigenic DRIFT causes local seasonal epidemics."
      },
      {
        q: "Formulations of Influenza vaccines include:",
        opts: [
          "Split-virus (subvirion) inactivated vaccine",
          "Live attenuated intra-nasal spray vaccine (LAIV)",
          "Recombinant hemagglutinin vaccine",
          "All of the above"
        ],
        ans: 3,
        exp: "Influenza vaccines are available as inactivated subvirion/split vaccines, recombinant subunit vaccines, and live attenuated nasal spray vaccines."
      },
      {
        q: "Which of the following statements is TRUE regarding Influenza epidemiology?",
        opts: [
          "Asymptomatic cases are extremely rare",
          "Incubation period is 10–12 hours",
          "Pandemics are rare events",
          "All age groups and both sexes are susceptible and affected"
        ],
        ans: 3,
        exp: "Influenza attacks all age groups and sexes indiscriminately during epidemic waves."
      },
      {
        q: "Characteristics of Influenza infection include:",
        opts: [
          "Affects all age groups and sexes",
          "Short incubation period of 18–72 hours (1–3 days)",
          "Caused by Orthomyxovirus (Types A, B, C)",
          "All of the above"
        ],
        ans: 3,
        exp: "Influenza is an Orthomyxovirus infection characterized by a very short incubation period (18–72 hours) affecting all population groups."
      },
      {
        q: "Which strain of Avian Influenza virus caused an outbreak of human infections in China in 2013?",
        opts: [
          "H1N1",
          "H3N2",
          "H2N2",
          "H7N9"
        ],
        ans: 3,
        exp: "Avian Influenza A (H7N9) caused human outbreaks in China in 2013."
      },
      {
        q: "The incubation period of Swine Flu (H1N1 Influenza) is approximately:",
        opts: [
          "1–3 days (1–7 days)",
          "2–3 weeks",
          "10–15 days",
          "5 weeks"
        ],
        ans: 0,
        exp: "Incubation period of H1N1 Swine Flu is short, ranging from 1 to 3 days (up to 7 days)."
      },
      {
        q: "In the epidemiology of H1N1 Swine Influenza, pigs act as a(n):",
        opts: [
          "Innocuous carrier",
          "Amplifying host and 'mixing vessel' for genetic reassortment",
          "Dead-end host",
          "Mechanical vector"
        ],
        ans: 1,
        exp: "Pigs serve as amplifying hosts and biological 'mixing vessels' where avian, human, and swine influenza viruses undergo genetic reassortment."
      },
      { q: "What is the primary epidemiological reason why Avian Influenza A (H5N1) has NOT become a global pandemic?",
        opts: [
          "Route of transmission is not respiratory",
          "Human-to-human (man-to-man) transmission is extremely rare",
          "Does not cause severe disease in humans",
          "Geographically restricted to a single country"
        ],
        ans: 1,
        exp: "The major constraint preventing H5N1 from causing a global pandemic is the absence of efficient human-to-human transmission."
      },
      {
        q: "All of the following statements regarding Diphtheria epidemiology are true EXCEPT:",
        opts: [
          "Asymptomatic carriers are a more common source of infection than clinical cases",
          "Incubation period ranges between 2 and 6 days",
          "Standard DPT vaccine contains 25 Lf of diphtheria toxoid per ml",
          "Diphtheria remains an endemic disease in India"
        ],
        ans: 2,
        exp: "Standard DPT vaccine contains 25 Lf of Diphtheria toxoid per DOSE (0.5 ml), which equals 50 Lf per ml."
      },
      {
        q: "A Positive Schick Test result indicates:",
        opts: [
          "Immunity to diphtheria",
          "Susceptibility to diphtheria (lack of protective antitoxin)",
          "Hypersensitivity to diphtheria toxin alone",
          "Active diphtheria infection"
        ],
        ans: 1,
        exp: "A positive Schick test (red flush at 4 days) indicates absence of protective circulating antitoxin (<0.03 units/ml), signifying susceptibility to diphtheria."
      },
      {
        q: "What herd immunity threshold is required to prevent epidemic spread of Diphtheria in a community?",
        opts: [
          "50%",
          "55%",
          "60%",
          "70%"
        ],
        ans: 3,
        exp: "A minimum herd immunity threshold of 70% (or 70–85%) is necessary to prevent epidemic diphtheria outbreaks."
      },
      {
        q: "Management of unimmunized close contacts of a confirmed Diphtheria case includes all of the following EXCEPT:",
        opts: [
          "Prophylactic antibiotic therapy (Erythromycin / Penicillin)",
          "Administration of Diphtheria Antitoxin (1,000–2,000 units) plus active immunization",
          "Daily physical and throat examination for 7 days",
          "Weekly throat swab cultures for several weeks"
        ],
        ans: 1,
        exp: "Unimmunized contacts require combined passive (1,000–2,000 units Antitoxin) and active (Toxoid) immunization plus prophylactic antibiotics."
      },
      {
        q: "To prevent epidemic transmission of Diphtheria, community herd immunity coverage must reach at least:",
        opts: [
          "50%",
          "55%",
          "60%",
          "65%",
          "70%"
        ],
        ans: 4,
        exp: "Diphtheria requires at least 70% herd immunity coverage to block epidemic transmission."
      },
      {
        q: "The antimicrobial drug of choice for treating Diphtheria carriers to eradicate organism shedding is:",
        opts: [
          "Erythromycin (oral for 14 days)",
          "Tetracycline",
          "Chloramphenicol",
          "Gentamicin"
        ],
        ans: 0,
        exp: "Erythromycin (oral for 14 days) or single IM Benzathine Penicillin is the first-line treatment of choice to clear diphtheria carrier states."
      },
      {
        q: "The Schick intradermal test evaluates all of the following EXCEPT:",
        opts: [
          "Immunity status against diphtheria",
          "Susceptibility to diphtheria",
          "Hypersensitivity to diphtheria toxoid",
          "Identification of diphtheria carrier state"
        ],
        ans: 3,
        exp: "Schick test measures circulating antitoxin immunity and hypersensitivity; it cannot diagnose or identify a diphtheria carrier (which requires throat culture)."
      },
      {
        q: "Confirmation of a Diphtheria carrier state is established by:",
        opts: [
          "Throat swab culture on Löffler's serum / Tellurite medium",
          "Gram's stain alone",
          "Albert's stain alone",
          "Schick test"
        ],
        ans: 0,
        exp: "Isolating Corynebacterium diphtheriae by throat culture on Löffler's serum slope or potassium tellurite medium is essential to confirm carrier status."
      },
      {
        q: "A Negative Schick Test result indicates:",
        opts: [
          "Immunity to Diphtheria (antitoxin level > 0.03 IU/ml)",
          "Susceptibility to Diphtheria",
          "Immunity to Pertussis",
          "Immunity to Mumps"
        ],
        ans: 0,
        exp: "A negative Schick test (no skin reaction) indicates adequate circulating antitoxin (>0.03 IU/ml), conferring immunity against diphtheria."
      },
      {
        q: "The average Incubation Period of Pertussis (Whooping Cough) is:",
        opts: [
          "7–14 days (range 7–21 days)",
          "3–5 days",
          "21–25 days",
          "Less than 3 days"
        ],
        ans: 0,
        exp: "Pertussis has an incubation period averaging 7–14 days."
      },
      {
        q: "Which statement regarding Pertussis (Whooping Cough) epidemiology and management is TRUE?",
        opts: [
          "Neurological complication rate of DPT is 1 in 5,000",
          "DPT vaccine efficacy exceeds 95%",
          "Erythromycin administration to cases and contacts prevents secondary spread",
          "Absolute lymphocytosis correlates directly with severe paroxysmal coughing"
        ],
        ans: 2,
        exp: "Erythromycin given early during the catarrhal stage clears Bordetella pertussis from the nasopharynx and stops disease transmission to contacts."
      },
      {
        q: "All of the following statements regarding Pertussis are true EXCEPT:",
        opts: [
          "Characterized by severe paroxysmal cough with an inspiratory whoop",
          "Transmitted by respiratory droplet infection",
          "Bordetella parapertussis causes a more severe clinical disease than Bordetella pertussis",
          "Bronchopneumonia is the most common fatal complication"
        ],
        ans: 2,
        exp: "Bordetella parapertussis causes a much MILDER clinical illness than true Bordetella pertussis."
      },
      {
        q: "Which of the following statements regarding Pertussis epidemiology is/are TRUE?",
        opts: [
          "Incubation period is 7–14 days",
          "Can affect individuals of any age group",
          "Secondary attack rate in unimmunized household contacts approaches 90%",
          "All of the above"
        ],
        ans: 3,
        exp: "Pertussis affects all ages, has an incubation period of 7–14 days, and exhibits a high secondary attack rate (~90%) among susceptible contacts."
      },
      {
        q: "Chemoprophylaxis for pediatric contacts exposed to Pertussis consists of oral Erythromycin for:",
        opts: [
          "10 days",
          "14 days",
          "12 days",
          "5 days"
        ],
        ans: 0,
        exp: "Prophylactic Erythromycin (40 mg/kg/day in 4 divided doses) for 10 to 14 days is recommended for exposed contacts."
      },
      {
        q: "A child diagnosed with clinical Pertussis should be isolated for a minimum duration of:",
        opts: [
          "1–2 weeks",
          "2–3 weeks",
          "3–4 weeks (or until 5 days of antibiotic therapy)",
          "4–6 weeks"
        ],
        ans: 2,
        exp: "Isolation of pertussis patients is advised for 3–4 weeks from onset of paroxysms, or until 5 days after starting effective erythromycin therapy."
      },
      {
        q: "Regarding Pertussis, which of the following statements is TRUE?",
        opts: [
          "Secondary attack rate in susceptible contacts is ~90%",
          "No cross-immunity exists between B. pertussis and B. parapertussis",
          "Bordetella pertussis exclusively infects human hosts",
          "All of the above"
        ],
        ans: 3,
        exp: "Pertussis has a 90% SAR, no cross-immunity with parapertussis, and humans are the sole natural reservoir."
      },
      {
        q: "Which statement regarding Meningococcal Meningitis (Neisseria meningitidis) is TRUE?",
        opts: [
          "Causative agent is a Gram-negative diplococcus",
          "Clinical cases are the main source of infection",
          "Penicillin treatment reliably eradicates nasopharyngeal carrier states",
          "Meningococcal vaccine is contraindicated in pregnancy"
        ],
        ans: 0,
        exp: "Neisseria meningitidis is a Gram-negative intra/extracellular diplococcus. Asymptomatic carriers (not cases) are the primary reservoir of infection."
      },
      {
        q: "All of the following statements regarding Meningococcal Meningitis epidemiology are true EXCEPT:",
        opts: [
          "Clinical cases are the main source of epidemic spread",
          "Incidence increases during cold, dry winter months",
          "Chemoprophylaxis is indicated for close household contacts",
          "Polysaccharide vaccine is poorly immunogenic in children under 2 years"
        ],
        ans: 0,
        exp: "Nasopharyngeal CARRIERS (not clinical cases) are the chief source of infection, outnumbering clinical cases by up to 100:1."
      },
      {
        q: "Xavier develops Group B meningococcal meningitis, while roommate Yogender develops Group C meningococcal meningitis. Which preventive measure is INCORRECT?",
        opts: [
          "Provide health education regarding respiratory transmission",
          "Administer chemoprophylaxis to close contacts",
          "Administer Meningococcal vaccine to close contacts of Xavier",
          "Administer Meningococcal vaccine to close contacts of Yogender"
        ],
        ans: 2,
        exp: "Group B meningococcal polysaccharide is poorly immunogenic (resembles human neural cell adhesion molecules); no standard polysaccharide vaccine exists for Group B."
      },
      {
        q: "Under revised guidelines, Meningococcal vaccine is routinely recommended for which target population?",
        opts: [
          "Laboratory personnel working with N. meningitidis isolates and high-risk travelers/adolescents",
          "All infants at birth",
          "All children aged 4–8 years",
          "Elderly population >65 years"
        ],
        ans: 0,
        exp: "Meningococcal vaccination is recommended for high-risk travelers (e.g. Hajj pilgrims), lab workers handling isolates, and adolescent risk groups."
      },
      {
        q: "First-line chemoprophylaxis for close contacts of a patient with Meningococcal Meningitis is:",
        opts: [
          "Rifampicin (or Ciprofloxacin / Ceftriaxone)",
          "Penicillin G",
          "Gentamicin",
          "Cotrimoxazole"
        ],
        ans: 0,
        exp: "Rifampicin (600 mg BD for 2 days) or Ciprofloxacin (500 mg single dose) eradicates nasopharyngeal meningococcal carriage."
      },
      {
        q: "WHO defines a high endemicity threshold for Meningococcal disease when the annual incidence exceeds:",
        opts: [
          "10 cases per 100,000 population (0.01%)",
          "100 cases per 100,000 population (0.1%)",
          "1 case per 100,000 population (0.001%)",
          "1,000 cases per 100,000 population (1.0%)"
        ],
        ans: 0,
        exp: "WHO defines high endemicity for meningococcal disease as an annual incidence > 10 per 100,000 population (>0.01%)."
      },
      {
        q: "The standard quadrivalent Meningococcal vaccine formulation protects against which serogroups?",
        opts: [
          "Serogroups A, C, W-135, and Y (ACW135Y)",
          "Serogroups A, B, C, and W-135",
          "Serogroups C, Y, W-135, and B",
          "Serogroups A, B, C, and Y"
        ],
        ans: 0,
        exp: "The quadrivalent meningococcal vaccine covers serogroups A, C, W-135, and Y."
      },
      {
        q: "Severe neurological reactions (such as post-vaccinal encephalopathy) following DPT administration are attributed to:",
        opts: [
          "Whole-cell Pertussis component",
          "Diphtheria toxoid",
          "Tetanus toxoid",
          "Aluminum adjuvant"
        ],
        ans: 0,
        exp: "The whole-cell pertussis component in DPT is responsible for rare neurotoxic complications."
      },
      {
        q: "Recommended chemoprophylactic agent for close contacts exposed to Meningococcal Meningitis is:",
        opts: [
          "Rifampicin",
          "Ampicillin",
          "Tetracycline",
          "Erythromycin"
        ],
        ans: 2,
        exp: "Oral Rifampicin is the drug of choice for chemoprophylaxis of meningococcal meningitis contacts."
      },
      {
        q: "A 2-year-old child presents to PHC with cough and fever for 4 days, respiratory rate 45/min, and inability to drink. Under IMCI guidelines, this child is classified as having:",
        opts: [
          "Very Severe Disease",
          "Severe Pneumonia",
          "Pneumonia",
          "No Pneumonia (Cough & Cold)"
        ],
        ans: 0,
        exp: "Inability to drink / feed is a general danger sign classifying the child under Very Severe Disease requiring immediate hospital admission."
      },
      {
        q: "A 24-month-old child presents with cough, respiratory rate of 45/minute, and lower chest wall indrawing. Under IMCI guidelines, this is classified as:",
        opts: [
          "No Pneumonia",
          "Severe Pneumonia",
          "Pneumonia (non-severe)",
          "Very Severe Disease"
        ],
        ans: 1,
        exp: "Lower chest indrawing in a child with ARI defines Severe Pneumonia under WHO IMCI guidelines."
      },
      {
        q: "Under WHO IMCI ARI management guidelines, the single most important clinical sign identifying SEVERE PNEUMONIA in a child is:",
        opts: [
          "Fever > 102°F",
          "Chest indrawing (lower chest wall retraction)",
          "Stridor when calm",
          "Cyanosis"
        ],
        ans: 1,
        exp: "Chest indrawing signifies severe respiratory distress and categorizes ARI as Severe Pneumonia."
      },
      {
        q: "A 10-month-old infant is brought to PHC with cough. What cutoff for Respiratory Rate defines 'Fast Breathing' in an infant aged 2 to 12 months?",
        opts: [
          "50 breaths/minute or more",
          "40 breaths/minute or more",
          "60 breaths/minute or more",
          "30 breaths/minute or more"
        ],
        ans: 0,
        exp: "Under WHO ARI guidelines: Age 2–12 months: Fast breathing is ≥ 50 breaths/min. Age 12–60 months: Fast breathing is ≥ 40 breaths/min."
      },
      {
        q: "In an infant aged 2 to 12 months, 'Fast Breathing' under WHO ARI case management is diagnosed when the respiratory rate is at least:",
        opts: [
          "60 breaths/minute",
          "50 breaths/minute",
          "40 breaths/minute",
          "30 breaths/minute"
        ],
        ans: 1,
        exp: "In infants 2–12 months of age, RR ≥ 50/minute indicates fast breathing."
      },
      {
        q: "Fast breathing in a 3-year-old child (12–60 months) is defined under WHO ARI guidelines as a respiratory rate of at least:",
        opts: [
          "30 breaths/minute",
          "40 breaths/minute",
          "50 breaths/minute",
          "60 breaths/minute"
        ],
        ans: 1,
        exp: "For children aged 12–60 months, fast breathing is defined as RR ≥ 40 breaths/minute."
      },
      {
        q: "Under the global STOP TB Strategy, the target for 2015 was to:",
        opts: [
          "Reduce TB prevalence and deaths by 20%",
          "Eliminate TB completely by 2010",
          "Eliminate Tuberculosis as a public health problem (< 1 case per million population)",
          "Achieve 50% BCG coverage"
        ],
        ans: 2,
        exp: "The STOP TB 2015 target was to eliminate TB as a public health problem (<1 case per million population)."
      },
      {
        q: "The Annual Risk of Tuberculosis Infection (ARI / Tuberculin conversion rate) in a community is measured by identifying:",
        opts: [
          "Sputum-positive cases in adults",
          "Total deaths due to TB",
          "New tuberculin converters among previously non-vaccinated young children",
          "Chest X-ray lesions"
        ],
        ans: 2,
        exp: "ARI measures the percentage of population newly infected with TB over 1 year, estimated by tuberculin test conversion rates in non-vaccinated children."
      },
      {
        q: "The primary point of epidemiological intervention to break Tuberculosis transmission in a community is:",
        opts: [
          "Early detection and treatment of infectious sputum smear-positive cases",
          "Mass BCG vaccination of adults",
          "Prophylactic INH for all children",
          "Disinfection of patient clothing"
        ],
        ans: 0,
        exp: "Prompt diagnosis and curing of sputum smear-positive pulmonary cases cuts the chain of transmission in the community."
      },
      {
        q: "Which statement regarding the Tuberculin (Mantoux) Test is TRUE?",
        opts: [
          "Directly measures active clinical disease status",
          "Indicates cell-mediated delayed hypersensitivity due to prior M. tuberculosis exposure",
          "Distinguishes between past infection and active disease",
          "Remains strongly positive in post-measles state"
        ],
        ans: 1,
        exp: "Tuberculin test measures Type IV delayed hypersensitivity indicating prior infection/exposure, but cannot distinguish past infection from active disease."
      },
      {
        q: "The most appropriate epidemiological indicator to assess the PREVALENCE of Tuberculosis infection in a community is:",
        opts: [
          "Mass Miniature Radiography",
          "Sputum smear microscopy survey",
          "Tuberculin (Mantoux) Survey",
          "Clinical symptom survey"
        ],
        ans: 2,
        exp: "Tuberculin skin testing surveys estimate the prevalence of TB infection in a community."
      },
      {
        q: "The National Tuberculosis Institute (NTI) of India is located at:",
        opts: [
          "New Delhi",
          "Chennai",
          "Bangalore",
          "Kolkata"
        ],
        ans: 2,
        exp: "National Tuberculosis Institute (NTI) is located in Bangalore, Karnataka."
      },
      {
        q: "A decline in the overall Tuberculosis problem in a population is best indicated by a decrease in:",
        opts: [
          "Annual Risk of Tuberculosis Infection (ARI / Incidence of infection)",
          "Prevalence of chest symptoms",
          "Number of hospital beds",
          "Sales of anti-TB drugs"
        ],
        ans: 0,
        exp: "The Annual Risk of Tuberculosis Infection (ARI) is the best indicator to evaluate the trend of the TB problem over time."
      },
      {
        q: "As per nationwide longitudinal surveys, the overall prevalence of Tuberculosis infection (Mantoux positive) in India is approximately:",
        opts: [
          "10%",
          "20%",
          "40%",
          "70%"
        ],
        ans: 2,
        exp: "Approximately 40% of the total Indian population (2 out of 5 Indians) is infected with M. tuberculosis."
      },
      {
        q: "The proportion of Mantoux positivity (tuberculin reactor rate) in the Indian population aged 20–40 years is approximately:",
        opts: [
          "< 5%",
          "5–10%",
          "20–30%",
          "> 70%"
        ],
        ans: 2,
        exp: "In the 20–40 year age group in India, tuberculin reactor prevalence ranges from 20% to 30% (and exceeds 50–80% in older age cohorts)."
      },
      {
        q: "A village has a population of 16,500. Over a 6-month period, 22 new TB cases were detected among 220 total registered cases. What is the incidence of TB?",
        opts: [
          "133 per 100,000 population",
          "121 per 100,000 population",
          "111 per 100,000 population",
          "100 per 100,000 population"
        ],
        ans: 0,
        exp: "Incidence = (New Cases / Total Population) × 100,000 = (22 / 16,500) × 100,000 = 133.3 per 100,000 population."
      },
      {
        q: "Which statement regarding the Annual Risk of Tuberculosis Infection (ARI) is CORRECT?",
        opts: [
          "1% ARI corresponds to ~50 new sputum-positive cases per 100,000 population",
          "Current ARI in India is approximately 1.5%",
          "Assessed by tuberculin conversion in previously non-vaccinated young children",
          "All of the above"
        ],
        ans: 3,
        exp: "ARI is measured by tuberculin conversion in non-vaccinated children; 1% ARI equals 50 SS+ cases per 100k, and India's ARI is ~1.5%."
      },
      {
        q: "McKeown's Theory attributes the historical decline of Tuberculosis in Western countries primarily to:",
        opts: [
          "Discovery of Streptomycin and INH",
          "Mass BCG vaccination",
          "Broad social and environmental improvements (nutrition, housing)",
          "Sanatorium isolation"
        ],
        ans: 3,
        exp: "Thomas McKeown demonstrated that TB mortality fell dramatically due to economic growth, improved nutrition, and living standards well before specific medical therapies existed."
      },
      {
        q: "A lactating mother has active sputum-positive Pulmonary Tuberculosis. Her 3-month-old infant is asymptomatic. Recommended chemoprophylaxis for the infant is:",
        opts: [
          "INH 3 mg/kg for 3 months",
          "INH 5 mg/kg for 3 months",
          "INH 3 mg/kg for 6 months",
          "INH 5 mg/kg for 6 months"
        ],
        ans: 3,
        exp: "Child contacts (<6 years) of sputum-positive cases should receive Isoniazid (INH) chemoprophylaxis at 5 mg/kg daily for 6 months."
      },
      {
        q: "Which essential anti-tubercular drug characteristically causes retrobulbar optic neuritis (decreased visual acuity and red-green color blindness)?",
        opts: [
          "Ethambutol",
          "Rifampicin",
          "Isoniazid",
          "Pyrazinamide"
        ],
        ans: 0,
        exp: "Ethambutol causes dose-dependent retrobulbar optic neuritis, leading to visual loss and loss of green-red color discrimination."
      },
      {
        q: "Under standard RNTCP / NTEP grading of sputum smear microscopy, finding > 10 Acid-Fast Bacilli (AFB) per oil immersion field is reported as:",
        opts: [
          "1+",
          "2+",
          "3+",
          "Scanty"
        ],
        ans: 2,
        exp: "AFB Grading: >10 AFB per oil immersion field = 3+; 1–10 AFB per oil field = 2+; 10–99 AFB per 100 oil fields = 1+."
      },
      {
        q: "On average, one untreated, active sputum smear-positive Pulmonary Tuberculosis case can infect how many healthy individuals per year?",
        opts: [
          "2 to 3 people",
          "5 to 9 people",
          "10 to 15 people",
          "30 to 50 people"
        ],
        ans: 2,
        exp: "An untreated sputum smear-positive TB patient infects an average of 10 to 15 close contacts per year."
      },
      {
        q: "The INCIDENCE of Tuberculosis disease in a community is directly measured by:",
        opts: [
          "Bacteriologically confirmed new sputum smear-positive cases per unit population over 1 year",
          "Total Tuberculin positive cases",
          "Mass chest X-ray surveys",
          "Total registered old cases"
        ],
        ans: 0,
        exp: "Incidence of TB disease represents the rate of new smear-positive cases diagnosed over a 1-year period."
      },
      {
        q: "The most appropriate epidemiological test to estimate the PREVALENCE of Tuberculosis infection in a population is:",
        opts: [
          "Mass Miniature Radiography (MMR)",
          "Sputum smear microscopy survey",
          "Tuberculin (Mantoux) skin test survey",
          "Clinical history survey"
        ],
        ans: 2,
        exp: "Tuberculin skin testing surveys measure the prevalence of M. tuberculosis infection in a community."
      },
      {
q: "Mycobacterium tuberculosis infection in humans occurs most commonly through which route?",
        opts: [
          "Direct skin contact",
          "Inhalation of airborne droplet nuclei",
          "Infiltration through mucous membranes",
          "Cutaneous inoculation"
        ],
        ans: 1,
        exp: "Transmission of Mycobacterium tuberculosis occurs primarily via inhalation of droplet nuclei generated by sputum-positive pulmonary tuberculosis cases during coughing, sneezing, or speaking."
      },
      {
        q: "Which of the following is known as the Tuberculin Conversion Index in epidemiological studies?",
        opts: [
          "Annual Risk of Tuberculosis Infection (ARI / Incidence of infection)",
          "Prevalence of infection",
          "Incidence of disease",
          "Prevalence of disease"
        ],
        ans: 0,
        exp: "Annual Risk of Tuberculosis Infection (ARI), or Tuberculin Conversion Index, measures the incidence of new infection in a community, determined by tuberculin test conversions in previously uninfected, unvaccinated children."
      },
      {
        q: "The automated Xpert MTB/RIF assay is used primarily to detect:",
        opts: [
          "Resistance to Isoniazid",
          "Multi-drug resistant TB (MDR-TB)",
          "Rifampicin resistance and rapid direct diagnosis of M. tuberculosis",
          "Drug response monitoring during therapy"
        ],
        ans: 2,
        exp: "Xpert MTB/RIF is an automated real-time PCR assay that simultaneously detects M. tuberculosis DNA and Rifampicin resistance within 2 hours."
      },
      {
        q: "Multi-drug anti-tubercular chemotherapy regimens are prescribed primarily to:",
        opts: [
          "Prevent the development of drug-resistant mutant strains",
          "Provide broad-spectrum antibacterial coverage",
          "Prevent drug side effects",
          "Reduce total cost of treatment"
        ],
        ans: 0,
        exp: "Combining multiple anti-tubercular drugs prevents the emergence and selective multiplication of drug-resistant mutant strains of Mycobacterium tuberculosis."
      },
      {
        q: "Under revised WHO/NTEP guidelines, a patient is classified as a Sputum-Positive Pulmonary Tuberculosis case if:",
        opts: [
          "At least 1 out of 2 initial diagnostic sputum smear samples is positive for AFB",
          "2 out of 3 sputum samples are positive for AFB",
          "BACTEC blood culture is positive",
          "Mantoux test is positive"
        ],
        ans: 0,
        exp: "Under revised guidelines, a single positive sputum smear (out of 2 samples examined) is sufficient to classify and treat a patient as a Sputum-Positive Pulmonary TB case."
      },
      {
        q: "A positive Tuberculin (Mantoux) skin test result indicates that the patient:",
        opts: [
          "Is severely immunodeficient",
          "Has developed resistance to tuberculin protein",
          "Is infected with Mycobacterium tuberculosis (has Type IV delayed hypersensitivity from past or present exposure)",
          "Is suffering from active clinical disease requiring chemotherapy"
        ],
        ans: 2,
        exp: "A positive tuberculin skin test indicates delayed-type hypersensitivity resulting from prior or present M. tuberculosis infection; it cannot distinguish between latent infection and active clinical disease."
      },
      {
        q: "Sputum smear-positive tuberculosis patients starting effective anti-tubercular chemotherapy should be isolated for at least:",
        opts: [
          "2 weeks (14 days)",
          "3 weeks",
          "4 weeks",
          "6 weeks"
        ],
        ans: 0,
        exp: "Effective anti-TB chemotherapy rapidly reduces sputum bacillary load, rendering most patients non-infectious after 2 weeks (14 days) of treatment."
      },
      {
        q: "Chemoprophylaxis (Isoniazid preventive therapy) is specifically indicated for which group of contacts exposed to a sputum-positive TB case?",
        opts: [
          "All pregnant women",
          "Elderly contacts",
          "Asymptomatic children above 6 years",
          "Asymptomatic children under 6 years of age"
        ],
        ans: 3,
        exp: "Asymptomatic pediatric contacts under 6 years of age exposed to a sputum-positive pulmonary TB case should receive INH preventive chemoprophylaxis (5 mg/kg daily for 6 months)."
      },
      {
        q: "In tuberculosis epidemiology, a bacteriologically confirmed 'case' of pulmonary tuberculosis is defined by WHO as an individual with:",
        opts: [
          "Chronic cough alone",
          "Sputum smear positive for Acid-Fast Bacilli (AFB)",
          "Positive Mantoux test alone",
          "Abnormal chest X-ray alone"
        ],
        ans: 1,
        exp: "A bacteriologically confirmed 'case' of pulmonary TB is defined by a sputum smear positive for Acid-Fast Bacilli (AFB)."
      },
      {
        q: "The National Tuberculosis Institute (NTI) of India is situated at:",
        opts: [
          "Bombay (Mumbai)",
          "Calcutta (Kolkata)",
          "Bangalore (Bengaluru)",
          "Delhi"
        ],
        ans: 2,
        exp: "The National Tuberculosis Institute (NTI) is located in Bangalore, Karnataka."
      },
      {
        q: "One Tuberculin Unit (1 TU) of Purified Protein Derivative (PPD RT-23 with Tween-80) contains:",
        opts: [
          "0.0001 mg",
          "0.00002 mg of PPD RT-23",
          "0.1 mg BCG",
          "1.0 mg old tuberculin"
        ],
        ans: 1,
        exp: "1 Tuberculin Unit (1 TU) equals 0.00002 mg of PPD RT-23 with Tween-80."
      },
      {
        q: "The most appropriate epidemiological test to assess the PREVALENCE of Tuberculosis infection in a community is the:",
        opts: [
          "Mass miniature radiography survey",
          "Sputum smear microscopy survey",
          "Tuberculin (Mantoux) skin test survey",
          "Clinical symptom survey"
        ],
        ans: 2,
        exp: "Tuberculin skin testing surveys measure the prevalence of M. tuberculosis infection in a community."
      },
      {
        q: "According to WHO guidelines, the best definitive criterion for diagnosing pulmonary tuberculosis is:",
        opts: [
          "Sputum smear positivity for Acid-Fast Bacilli (AFB)",
          "Chest pain",
          "Cough lasting > 3 weeks",
          "Apical chest X-ray infiltrates"
        ],
        ans: 0,
        exp: "Demonstration of Acid-Fast Bacilli in sputum by direct microscopy is the gold standard diagnostic criterion."
      },
      {
        q: "A confirmed case of Tuberculosis under WHO guidelines is detected primarily by:",
        opts: [
          "Sputum smear examination",
          "Mass Miniature Radiography",
          "Mantoux test",
          "ELISA serology"
        ],
        ans: 0,
        exp: "Sputum smear microscopy remains the primary, definitive tool for detecting infectious pulmonary TB cases."
      },
      {
        q: "Which of the following statements regarding Tuberculosis diagnosis and bacteriology is TRUE?",
        opts: [
          "More than 10,000 (10^4) bacilli per mL of expectorated sputum are required for microscopic detection",
          "Mantoux test reliably distinguishes BCG vaccination from natural infection",
          "Mycobacterium tuberculosis grows readily on ordinary agar media",
          "Drug sensitivity is tested by Schick test"
        ],
        ans: 0,
        exp: "Direct microscopic detection of AFB in sputum requires a minimum threshold of approximately 10,000 (10^4) bacilli per mL of sputum."
      },
      {
        q: "In Tuberculosis therapy, a combination of multiple anti-microbial drugs is prescribed to:",
        opts: [
          "Delay or prevent the emergence of drug resistance",
          "Reduce individual drug toxicity",
          "Broaden the anti-bacterial spectrum",
          "Prevent toxin release from dying bacilli"
        ],
        ans: 0,
        exp: "Combination anti-TB therapy prevents the selection and proliferation of drug-resistant mutant bacilli."
      },
      {
        q: "The average number of sputum smear-positive cases of Tuberculosis per 100,000 population in India is approximately:",
        opts: [
          "75 per 100,000",
          "50 per 100,000",
          "40 per 100,000",
          "10 per 100,000"
        ],
        ans: 0,
        exp: "Every 1% Annual Risk of Tuberculosis Infection (ARI) corresponds to ~50–75 sputum smear-positive cases per 100,000 general population (Indian average ~75/100,000)."
      },
      {
        q: "BCG (Bacille Calmette-Guérin) vaccine is classified as a:",
        opts: [
          "Live attenuated bacterial vaccine",
          "Killed bacterial vaccine",
          "Toxoid",
          "Immunosuppressive agent"
        ],
        ans: 0,
        exp: "BCG is a live attenuated bacterial vaccine derived from Mycobacterium bovis (Danish-1331 strain)."
      },
      {
        q: "For a sputum sample to test positive for Acid-Fast Bacilli (AFB) on direct microscopy, 1 mL of expectorated sputum must contain at least how many bacilli?",
        opts: [
          "100",
          "1,000",
          "10,000 bacilli",
          "100,000"
        ],
        ans: 2,
        exp: "A threshold of ~10,000 tubercle bacilli per mL of sputum is necessary for microscopic visualization by Ziehl-Neelsen staining."
      },
      {
        q: "In India, a sputum-positive tubercular lactating mother is advised to do all of the following EXCEPT:",
        opts: [
          "Administer BCG vaccine to the newborn at birth",
          "Administer full anti-tubercular therapy (ATT) to the mother",
          "Withhold breastfeeding from the newborn",
          "Provide INH chemoprophylaxis to the infant"
        ],
        ans: 2,
        exp: "Breastfeeding should NOT be withheld from the newborn; the mother can safely nurse while taking anti-TB drugs, provided the infant receives INH prophylaxis and BCG."
      },
      {
        q: "Which clinical specimen is recommended as the primary specimen for laboratory confirmation of paralytic Poliomyelitis?",
        opts: [
          "Stool sample (two samples collected 24–48 hours apart)",
          "Blood sample",
          "Throat swab",
          "Cerebrospinal fluid (CSF)"
        ],
        ans: 0,
        exp: "Isolation of wild poliovirus from stool (2 samples collected within 14 days of paralysis onset) is the gold standard for laboratory confirmation of Acute Flaccid Paralytic (AFP) polio."
      },
      {
        q: "A recognized rare adverse event associated with Oral Polio Vaccine (OPV) administration is:",
        opts: [
          "Vaccine-Associated Paralytic Poliomyelitis (VAPP) in recipients and close contacts",
          "Guillain-Barré Syndrome",
          "Aseptic meningitis",
          "Permanent optic atrophy"
        ],
        ans: 0,
        exp: "OPV can rarely cause Vaccine-Associated Paralytic Poliomyelitis (VAPP) in 1 per million vaccinees and 1 per 5 million close contacts (most commonly due to Type 3 and Type 2 strains)."
      },
      {
        q: "Which statement is TRUE regarding the status of Poliomyelitis eradication in India?",
        opts: [
          "Vaccine-associated cases are frequently reported",
          "The last case of wild poliovirus in India was reported on 13th January 2011",
          "Poliomyelitis has not been eliminated from India",
          "IPV has completely replaced OPV in routine immunization"
        ],
        ans: 1,
        exp: "India reported its last case of wild poliovirus (in Howrah, West Bengal) on 13th January 2011 and was certified Polio-free by WHO in March 2014."
      },
      {
        q: "Regarding poliovirus serotypes responsible for poliomyelitis, all of the following statements are true EXCEPT:",
        opts: [
          "Type 3 was historically the most common type in India",
          "Type 1 is the most common cause of clinical paralytic epidemics",
          "Type 1 was the predominant wild strain in India",
          "Wild Type 2 poliovirus was globally eradicated in 1999"
        ],
        ans: 0,
        exp: "Type 1 poliovirus (not Type 3) was the most common strain causing paralytic disease and epidemics in India."
      },
      {
        q: "For every single clinical paralytic case of Poliomyelitis, the estimated number of subclinical (inapparent) infections is approximately:",
        opts: [
          "500 in children and 75 in adults",
          "1,000 in children and 75 in adults",
          "250 in children and 25 in adults",
          "100 in children and 10 in adults"
        ],
        ans: 1,
        exp: "For every paralytic case of polio, there are an estimated 1,000 subclinical cases in young children and 75 to 100 subclinical cases in adults."
      },
      {
        q: "Vaccine-Derived Polioviruses (VDPV) include all of the following recognized categories EXCEPT:",
        opts: [
          "cVDPV (circulating VDPV)",
          "iVDPV (immunodeficiency-associated VDPV)",
          "aVDPV (ambiguous VDPV)",
          "mVDPV (maternal VDPV)"
        ],
        ans: 3,
        exp: "WHO categorizes VDPVs into circulating (cVDPV), immunodeficiency-associated (iVDPV), and ambiguous (aVDPV); 'mVDPV' does not exist."
      },
      {
        q: "Poliovirus is shed in highest concentration in the stool of an infected person for up to how many weeks after infection?",
        opts: [
          "2 weeks",
          "4 weeks",
          "6 to 8 weeks",
          "12 weeks"
        ],
        ans: 2,
        exp: "Poliovirus shedding in stool is maximal during the first 2 weeks after paralysis onset and can persist for up to 6–8 weeks."
      },
      {
        q: "As of recent WHO global update data, Wild Poliomyelitis virus transmission remains endemic in:",
        opts: [
          "Pakistan, Afghanistan, and Nigeria",
          "India and Sri Lanka",
          "Bangladesh and Nepal",
          "Thailand and Myanmar"
        ],
        ans: 0,
        exp: "Historically, the three remaining endemic countries for wild poliovirus transmission were Pakistan, Afghanistan, and Nigeria."
      },
      {
        q: "Zero dose of Oral Polio Vaccine (OPV) is administered at:",
        opts: [
          "Before giving 1st DPT dose",
          "Birth (within 14 days)",
          "When child has diarrhea",
          "When child develops paralysis"
        ],
        ans: 1,
        exp: "OPV Zero dose is given at birth to establish early intestinal immunity."
      },
      {
        q: "Poliomyelitis is an acute infectious disease caused by a(n):",
        opts: [
          "RNA Enterovirus (Poliovirus)",
          "Gram-negative bacterium",
          "Protozoan parasite",
          "Fungus"
        ],
        ans: 0,
        exp: "Poliomyelitis is caused by Poliovirus, an RNA virus belonging to the Enterovirus genus of Picornaviridae."
      },
      {
        q: "For every clinical paralytic case of Poliomyelitis, the estimated ratio of subclinical cases is:",
        opts: [
          "500 children and 50 adults",
          "750 children and 75 adults",
          "1,000 in children and 75–100 in adults",
          "100 children and 10 adults"
        ],
        ans: 2,
        exp: "In epidemiological studies, for each clinical case of paralytic polio, approximately 1,000 subclinical cases occur in children and 75–100 in adults."
      },
      {
        q: "Magnesium chloride (MgCl2) is added to Oral Polio Vaccine (OPV) formulations as a:",
        opts: [
          "Thermal stabilizer",
          "Adjuvant",
          "Preservative",
          "Vehicle"
        ],
        ans: 0,
        exp: "Molar MgCl2 acts as a thermal stabilizer to protect OPV against heat degradation."
      },
      {
        q: "Which statement regarding Poliomyelitis in India is correct?",
        opts: [
          "It has not been eliminated",
          "India achieved zero wild poliovirus cases (last case Jan 2011) and was certified polio-free",
          "Confined only to UP and Bihar",
          "Clinical cases outnumber subclinical cases"
        ],
        ans: 1,
        exp: "India reported its last wild poliovirus case in January 2011 and was official certified Polio-Free by WHO in March 2014."
      },
      {
        q: "The Killed / Inactivated Polio Vaccine (IPV) administered by injection was developed by:",
        opts: [
          "Jonas Salk",
          "Albert Sabin",
          "Max Theiler",
          "Edward Jenner"
        ],
        ans: 0,
        exp: "Inactivated Polio Vaccine (IPV) was developed by Jonas Salk (1954); Sabin developed live attenuated oral polio vaccine (OPV, 1961)."
      },
      {
        q: "Regarding a patient with paralytic Poliomyelitis, all of the following are true EXCEPT:",
        opts: [
          "Type 1 poliovirus is the most common cause of paralytic epidemics",
          "Subclinical infection is far more common than paralytic illness",
          "The patient can transmit poliovirus via nasal discharges during the late paralytic stage",
          "Routine OPV can still be administered"
        ],
        ans: 2,
        exp: "Nasal shedding of poliovirus occurs briefly only during the acute prodromal phase; long-term transmission occurs via fecal-oral excretion."
      },
      {
        q: "All of the following statements regarding Salk Inactivated Polio Vaccine (IPV) are true EXCEPT:",
        opts: [
          "It prevents paralytic poliomyelitis",
          "OPV can be given as a booster following IPV",
          "It is contraindicated in immunocompromised patients",
          "It can be easily transported without heat degradation"
        ],
        ans: 2,
        exp: "Salk IPV is a killed/inactivated vaccine and is SAFER for immunocompromised individuals (unlike live Sabin OPV, which is contraindicated)."
      },
      {
        q: "Which of the following Hepatitis viruses is NOT transmitted through the sexual route?",
        opts: [
          "Hepatitis A",
          "Hepatitis E",
          "Both Hepatitis A and Hepatitis E",
          "Hepatitis D"
        ],
        ans: 2,
        exp: "Hepatitis A and Hepatitis E are transmitted via the fecal-oral route. Hepatitis B, C, and D are parenterally and sexually transmitted."
      },
      {
        q: "The serum serological marker that specifically indicates active viral replication and high infectivity in Hepatitis B is:",
        opts: [
          "HBsAg",
          "Anti-HBc",
          "HBeAg (Hepatitis B e-Antigen)",
          "Anti-HBs"
        ],
        ans: 2,
        exp: "HBeAg is a secretory antigen indicating active viral replication and high degree of infectivity in Hepatitis B."
      },
      {
        q: "Which serological marker provides the FIRST evidence of Hepatitis B virus infection in serum?",
        opts: [
          "Anti-HBs",
          "Anti-HBc",
          "HBeAg",
          "HBsAg (Hepatitis B surface antigen)"
        ],
        ans: 3,
        exp: "HBsAg (Australia antigen) is the first marker to appear in serum (2–6 weeks post-exposure), serving as the primary diagnostic marker."
      },
      {
        q: "Which statement is TRUE regarding Hepatitis C Virus (HCV) infection?",
        opts: [
          "Medical students are routinely screened before joining",
          "IV drug abusers are at high risk of parenteral transmission",
          "Blood products prior to 1997 require screening",
          "Pegylated Interferon plus Antivirals are used in treatment"
        ],
        ans: 1,
        exp: "HCV is primarily parenterally transmitted, placing IV drug abusers and multi-transfused patients at highest risk."
      },
      {
        q: "Which statement is TRUE regarding the epidemiology of Hepatitis A Virus (HAV) infection?",
        opts: [
          "It causes mild or subclinical illness in children",
          "It has a 3% chronic carrier rate",
          "Sexual route is the primary mode of transmission",
          "10% of cases transform into hepatocellular carcinoma"
        ],
        ans: 0,
        exp: "Hepatitis A infection in young children is mostly asymptomatic or mild/anicteric. HAV does NOT cause chronic carrier states or liver carcinoma."
      },
      {
        q: "Which of the following serological markers are detected in serum during Acute Hepatitis B infection?",
        opts: [
          "HBsAg, HBeAg, and IgM Anti-HBc",
          "Anti-HBs alone",
          "IgG Anti-HBc alone",
          "Anti-HBe alone"
        ],
        ans: 0,
        exp: "Acute Hepatitis B is characterized by the presence of HBsAg, HBeAg (active replication), and IgM Anti-HBc."
      },
      {
        q: "Presence of both HBsAg and HBeAg in serum indicates:",
        opts: [
          "Acute infectious Hepatitis B or Chronic HBV with active viral replication and high infectivity",
          "Recovery phase from Hepatitis B",
          "Successful vaccination against Hepatitis B",
          "Past cleared Hepatitis B infection"
        ],
        ans: 0,
        exp: "HBsAg establishes HBV infection, while concurrent HBeAg positivity indicates active viral replication and high infectivity."
      },
      {
        q: "The massive epidemic of infectious viral hepatitis in Delhi in 1955 was caused by waterborne contamination with:",
        opts: [
          "Hepatitis A virus",
          "Hepatitis B virus",
          "Hepatitis C virus",
          "Hepatitis E virus"
        ],
        ans: 3,
        exp: "The 1955 Delhi epidemic (30,000 cases of jaundice due to sewage contamination of water) was historically the first identified outbreak of Hepatitis E."
      },
      {
        q: "The period of isolation for a patient diagnosed with Hepatitis A is recommended for:",
        opts: [
          "1 week after onset of jaundice (or 2 weeks before to 1 week after jaundice)",
          "3 weeks",
          "4 weeks",
          "6 weeks"
        ],
        ans: 0,
        exp: "Hepatitis A virus shedding in stool declines rapidly after jaundice appears; isolation is recommended for 1 week after onset of jaundice."
      },
      {
        q: "In a patient presenting with acute jaundice, the diagnostic serological marker that confirms Acute Hepatitis B infection is:",
        opts: [
          "IgM Anti-HBc",
          "Anti-HBs",
          "IgG Anti-HBc",
          "Anti-HBe"
        ],
        ans: 0,
        exp: "IgM Anti-HBc is the definitive serological marker for Acute Hepatitis B infection and fills the 'window period'."
      },
      {
        q: "A pregnant woman at 32 weeks of gestation tests positive for HBsAg. To prevent vertical transmission, the newborn should be administered:",
        opts: [
          "Hepatitis B vaccine plus Hepatitis B Immunoglobulin (HBIG) within 12 hours of birth",
          "HBIG alone",
          "Hepatitis B vaccine alone",
          "HBIG followed by vaccine at 1 month"
        ],
        ans: 0,
        exp: "Infants born to HBsAg-positive mothers must receive HBIG (0.5 ml IM) AND 1st dose of Hepatitis B vaccine within 12 hours of birth at different injection sites."
      },
      {
        q: "The single most specific serological marker for diagnosing Acute Hepatitis B infection (especially during the window period) is:",
        opts: [
          "IgG Anti-HBc",
          "IgM Anti-HBc",
          "Anti-HBs",
          "HBsAg"
        ],
        ans: 1,
        exp: "IgM Anti-HBc is the hallmark marker for Acute Hepatitis B and is present even during the serological window period."
      },
      {
        q: "A healthcare worker presents with positive HBsAg and HBeAg in serum. This indicates:",
        opts: [
          "Chronic inactive carrier state",
          "HBV and HDV co-infection",
          "Active and highly infectious Hepatitis B infection",
          "Recovery phase following vaccination"
        ],
        ans: 2,
        exp: "Concurrent HBsAg and HBeAg positivity indicates active viral replication and high risk of transmitting HBV."
      },
      {
        q: "Hepatitis A Virus (HAV) shedding in faeces occurs during which time window relative to clinical symptoms/jaundice?",
        opts: [
          "1 week before symptoms appear",
          "2 weeks after symptoms appear",
          "2 weeks before symptoms/jaundice to 1 week after onset",
          "Only during the chronic convalescent phase"
        ],
        ans: 2,
        exp: "Faecal excretion of HAV is highest during the 2 weeks preceding jaundice and ceases about 1 week after clinical jaundice appears."
      },
      {
        q: "Which serological marker is recognized as the primary epidemiological marker for Hepatitis B virus infection?",
        opts: [
          "HBsAg (Hepatitis B Surface Antigen)",
          "Anti-HBs",
          "Anti-HBc",
          "HBeAg"
        ],
        ans: 0,
        exp: "HBsAg (Australia antigen) is the primary diagnostic and epidemiological marker indicating presence of Hepatitis B infection."
      },
      {
        q: "What is the probability of acute Viral Hepatitis C (HCV) infection progressing to chronic infection?",
        opts: [
          "10%",
          "20%",
          "30%",
          "50% or more (50–80%)"
        ],
        ans: 3,
        exp: "Hepatitis C exhibits a high propensity for chronicity, progressing to chronic infection in 50% to 80% of infected individuals."
      },
      {
        q: "A freshly prepared packet of Oral Rehydration Solution (ORS) dissolved in 1 liter of clean water must be used within:",
        opts: [
          "6 hours",
          "12 hours",
          "18 hours",
          "24 hours"
        ],
        ans: 3,
        exp: "Reconstituted ORS must be discarded after 24 hours to prevent bacterial contamination."
      },
      {
        q: "A 5-year-old child passed 18 loose watery stools in 24 hours and vomited twice. He is irritable but drinking fluids eagerly. What is the optimal rehydration therapy?",
        opts: [
          "Intravenous fluids",
          "Oral Rehydration Therapy (ORT) with low-osmolarity ORS",
          "Intravenous fluids initially for 4 hours followed by oral fluids",
          "Plain water ad libitum"
        ],
        ans: 1,
        exp: "The child can drink fluids and is not in hypovolemic shock; IV fluids are indicated only for severe dehydration/shock. ORT is the treatment of choice for mild-to-moderate dehydration."
      },
      {
        q: "According to public health principles (Pettenkofer's principle), the single best approach to prevent Cholera epidemics in a community is:",
        opts: [
          "Mass chemoprophylaxis with tetracycline",
          "Mass vaccination of the entire population",
          "Health education alone",
          "Provision of safe drinking water and environmental sanitation"
        ],
        ans: 3,
        exp: "Improving water safety and environmental sanitation (Pettenkofer's principle) is the single most effective long-term measure to control and prevent cholera epidemics."
      },
      {
        q: "The classical antibiotic of choice for chemoprophylaxis of Cholera contacts is:",
        opts: [
          "Tetracycline (or Doxycycline for adults)",
          "Ampicillin",
          "Furazolidone",
          "Co-trimoxazole"
        ],
        ans: 0,
        exp: "Tetracycline (or single-dose Doxycycline 300 mg in adults) is the antibiotic of choice for cholera chemoprophylaxis."
      },
      {
        q: "The average Incubation Period for Typhoid fever (Enteric fever) is:",
        opts: [
          "10–14 days (range 7–21 days)",
          "3–5 days",
          "21–25 days",
          "Less than 3 days"
        ],
        ans: 0,
        exp: "Incubation period of Typhoid fever is typically 10–14 days (range 7–21 days)."
      },
      {
        q: "The antimicrobial drug of choice for treating Cholera in pregnant women is:",
        opts: [
          "Tetracycline",
          "Doxycycline",
          "Furazolidone (or Azithromycin in modern guidelines)",
          "Co-trimoxazole"
        ],
        ans: 2,
        exp: "Tetracyclines are contraindicated in pregnancy; Furazolidone (or Azithromycin) is the safe antimicrobial choice for pregnant women with cholera."
      },
      {
        q: "The antibiotic of choice for treating Cholera in pediatric patients is:",
        opts: [
          "Tetracycline",
          "Doxycycline",
          "Furazolidone (or Azithromycin / Erythromycin)",
          "Co-trimoxazole"
        ],
        ans: 2,
        exp: "Furazolidone (or Azithromycin) is preferred in young children to avoid tetracycline-induced dental discoloration."
      },
      {
        q: "The main rationale for replacing sodium bicarbonate with Trisodium Citrate in the WHO ORS formulation is that citrate:",
        opts: [
          "Increases product shelf-life and stability in warm humid climates",
          "Provides nutritional calories",
          "Is significantly cheaper",
          "Improves taste dramatically"
        ],
        ans: 0,
        exp: "Trisodium citrate makes ORS packets far more stable in tropical climates and extends shelf-life, while also promoting intestinal sodium absorption."
      },
      {
        q: "The Sodium concentration in ReSoMal (Rehydration Solution for Malnourished Children) is:",
        opts: [
          "90 mmol/L",
          "60 mmol/L",
          "45 mmol/L",
          "30 mmol/L"
        ],
        ans: 2,
        exp: "ReSoMal contains a reduced sodium concentration of 45 mmol/L (and higher potassium 40 mmol/L) to prevent heart failure and fluid overload in severely malnourished children."
      },
      {
        q: "For controlling a Cholera outbreak in a community, all of the following measures are recommended EXCEPT:",
        opts: [
          "Mass chemoprophylaxis of the entire community",
          "Sanitary disposal of human excreta",
          "Super-chlorination of drinking water supplies",
          "Early case detection and prompt rehydration"
        ],
        ans: 0,
        exp: "WHO strongly advises AGAINST mass chemoprophylaxis for cholera control because it induces drug resistance, wastes resources, and fails to stop disease transmission."
      },
      {
        q: "Which serological finding provides strong evidence of a chronic Salmonella typhi carrier state?",
        opts: [
          "Isolation of Core antigen",
          "Isolation of Vi antigen",
          "High or persistent titers of Vi antibodies (Vi antibody > 1:10)",
          "Demonstration of bacilli in a single stool sample"
        ],
        ans: 2,
        exp: "High or persistent anti-Vi antibody titers (≥ 1:10) strongly correlate with chronic gallbladder or urinary carriage of Salmonella typhi."
      },
      {
        q: "During a community Cholera outbreak, which intervention is NOT recommended by WHO?",
        opts: [
          "Mass chemoprophylaxis of the general population",
          "Safe disposal of infective excreta",
          "Chlorination of drinking water",
          "Early case identification and oral rehydration"
        ],
        ans: 0,
        exp: "Mass chemoprophylaxis is ineffective and not recommended for cholera control."
      },
      {
        q: "The first-line antimicrobial treatment for Cholera in an adult patient is a single dose of:",
        opts: [
          "Tetracycline 500 mg",
          "Co-trimoxazole",
          "Doxycycline (300 mg single oral dose)",
          "Furazolidone 100 mg"
        ],
        ans: 2,
        exp: "A single oral dose of Doxycycline (300 mg) is the standard antimicrobial treatment for cholera in adults."
      },
      {
        q: "A convalescent case of Cholera typically continues shedding Vibrio cholerae in stools for:",
        opts: [
          "Less than 3 days",
          "7 to 14 days (1–2 weeks)",
          "14 to 21 days",
          "21 to 28 days"
        ],
        ans: 1,
        exp: "Convalescent cholera carriers excrete Vibrio cholerae in feces for 7 to 14 days following clinical recovery."
      },
      {
        q: "In the original standard WHO ORS formulation, the concentration of Sodium ions was:",
        opts: [
          "60 mEq/L",
          "50 mEq/L",
          "40 mEq/L",
          "90 mEq/L"
        ],
        ans: 3,
        exp: "The original WHO ORS contained 90 mEq/L of Sodium (whereas the WHO Reduced Osmolarity ORS contains 75 mEq/L)."
      },
      {
        q: "The revised WHO/UNICEF Low-Osmolarity ORS formulation contains which composition?",
        opts: [
          "Sodium 75 mmol/L, Potassium 20 mmol/L, Glucose 75 mmol/L",
          "Sodium 90 mmol/L, Potassium 30 mmol/L, Glucose 110 mmol/L",
          "Sodium 45 mmol/L, Potassium 40 mmol/L, Glucose 50 mmol/L",
          "Sodium 100 mmol/L, Potassium 10 mmol/L, Glucose 90 mmol/L"
        ],
        ans: 0,
        exp: "WHO Reduced Osmolarity ORS: Sodium 75 mmol/L, Potassium 20 mmol/L, Chloride 65 mmol/L, Citrate 10 mmol/L, Glucose 75 mmol/L (Total Osmolarity = 245 mOsm/L)."
      },
      {
        q: "A packet of WHO Reduced Osmolarity ORS contains how much Sodium Chloride per liter of water?",
        opts: [
          "2.6 grams",
          "3.5 grams",
          "1.5 grams",
          "2.9 grams"
        ],
        ans: 0,
        exp: "WHO Low-Osmolarity ORS contains 2.6 g Sodium Chloride per liter (compared to 3.5 g in the old formula)."
      },
      {
        q: "A packet of WHO Reduced Osmolarity ORS contains how much Potassium Chloride per liter of water?",
        opts: [
          "1.5 grams",
          "2.6 grams",
          "2.9 grams",
          "13.5 grams"
        ],
        ans: 0,
        exp: "WHO ORS contains 1.5 g Potassium Chloride per liter of solution."
      },
      {
        q: "A packet of WHO Reduced Osmolarity ORS contains how much Anhydrous Glucose per liter of water?",
        opts: [
          "13.5 grams",
          "20.0 grams",
          "2.6 grams",
          "2.9 grams"
        ],
        ans: 0,
        exp: "WHO Low-Osmolarity ORS contains 13.5 g Anhydrous Glucose per liter (compared to 20 g in the old formula)."
      },
      {
        q: "A packet of WHO Reduced Osmolarity ORS contains how much Trisodium Citrate per liter of water?",
        opts: [
          "2.9 grams",
          "1.5 grams",
          "2.6 grams",
          "13.5 grams"
        ],
        ans: 0,
        exp: "WHO ORS contains 2.9 g Trisodium Citrate dihydrate per liter."
      },
      {
        q: "The total osmolarity of the WHO Reduced Osmolarity ORS solution is:",
        opts: [
          "245 mOsm/L",
          "311 mOsm/L",
          "290 mOsm/L",
          "150 mOsm/L"
        ],
        ans: 0,
        exp: "WHO Reduced Osmolarity ORS has a total osmolarity of 245 mOsm/L, which reduces stool output by 20% and vomiting by 30%."
      },
      {
        q: "The volume of ORS required for initial rehydration over 4 hours in a child with Moderate Dehydration is approximately:",
        opts: [
          "75 mL per kg body weight",
          "100 mL per kg body weight",
          "20 mL per kg body weight",
          "150 mL per kg body weight"
        ],
        ans: 0,
        exp: "Under WHO Plan B, the estimated volume of ORS required for moderate dehydration is 75 mL/kg body weight given over 4 hours."
      },
      {
        q: "Which intravenous fluid is recommended by WHO as the first choice for rapid rehydration of patients in Severe Dehydration / Cholera Shock?",
        opts: [
          "Ringer's Lactate (Hartmann's Solution) or Diarrhea Treatment Solution (DTS)",
          "5% Dextrose in water",
          "Half Normal Saline (0.45% NaCl)",
          "10% Dextrose"
        ],
        ans: 0,
        exp: "Ringer's Lactate (Hartmann's Solution) is the best commercially available IV fluid for rapid volume replacement in severe cholera dehydration."
      },
      {
        q: "Which ABO blood group is statistically associated with an increased susceptibility to severe Cholera infection?",
        opts: [
          "Blood Group O",
          "Blood Group A",
          "Blood Group B",
          "Blood Group AB"
        ],
        ans: 0,
        exp: "Individuals with Blood Group O have a significantly higher risk of developing severe, life-threatening cholera upon exposure."
      },
      {
        q: "The Incubation Period of Vibrio cholerae ranges from:",
        opts: [
          "A few hours up to 5 days (median 1–2 days)",
          "10 to 14 days",
          "21 to 28 days",
          "6 weeks"
        ],
        ans: 0,
        exp: "Cholera has a very short incubation period, ranging from a few hours to 5 days (typically 1–2 days)."
      },
      {
        q: "The characteristic diarrhea of severe Cholera is described clinically as:",
        opts: [
          "Rice-watery stools with a sweetish fishy odor",
          "Pea-soup diarrhea",
          "Red-currant jelly stools",
          "Steatorrheic greasy stools"
        ],
        ans: 0,
        exp: "Cholera produces effortless, voluminous, painless 'rice-watery' diarrhea containing mucus flakes."
      },
      {
        q: "Persistence of Salmonella typhi Vi antibody titers (> 1:10) beyond what duration confirms a chronic Typhoid carrier state?",
        opts: [
          "1 year (12 months)",
          "1 week",
          "2 weeks",
          "1 month"
        ],
        ans: 0,
        exp: "Excretion of S. typhi in stools/urine or persistence of Vi antibodies for > 1 year defines a chronic typhoid carrier."
      },
      {
        q: "The principal anatomical reservoir harboring Salmonella typhi bacilli in chronic female typhoid carriers is the:",
        opts: [
          "Gallbladder (biliary tract)",
          "Urinary bladder",
          "Spleen",
          "Liver parenchyma"
        ],
        ans: 0,
        exp: "The gallbladder (especially in patients with gallstones or chronic cholecystitis) is the chief anatomical reservoir in chronic female typhoid carriers."
      },
      {
        q: "In chronic urinary carriers of Salmonella typhi, bacterial persistence is most commonly associated with co-existing:",
        opts: [
          "Urinary tract abnormalities or Schistosoma haematobium infection",
          "Urethral strictures alone",
          "Prostatic hypertrophy alone",
          "Renal cysts"
        ],
        ans: 0,
        exp: "Chronic urinary carriage of S. typhi is strongly associated with structural urinary lesions or urinary schistosomiasis."
      },
      {
        q: "The pharmacological regimen of choice to eradicate a chronic Typhoid carrier state in an individual without gallstones is:",
        opts: [
          "Oral Ciprofloxacin (750 mg BD for 28 days) or Ampicillin + Probenecid",
          "Tetracycline for 7 days",
          "Erythromycin for 10 days",
          "Streptomycin IM"
        ],
        ans: 0,
        exp: "Ciprofloxacin (750 mg BD for 4 weeks) achieves high biliary concentrations and eradicates chronic Typhoid carriage in non-calculous gallbladders."
      },
      {
        q: "Under Indian public health guidelines, a single dose of injectable Vi capsular polysaccharide Typhoid vaccine confers immunity for:",
        opts: [
          "3 years",
          "1 year",
          "10 years",
          "Lifelong"
        ],
        ans: 0,
        exp: "Subcutaneous/IM Vi polysaccharide typhoid vaccine provides protective immunity lasting 3 years (booster required every 3 years)."
      },
      {
        q: "The oral live attenuated Typhoid vaccine (Ty21a) primary immunization series consists of:",
        opts: [
          "3 enteric-coated capsules taken on alternate days (Days 1, 3, and 5)",
          "A single oral capsule",
          "2 capsules taken 1 month apart",
          "5 consecutive daily capsules"
        ],
        ans: 0,
        exp: "Oral Ty21a vaccine is administered as 3 capsules taken on alternate days (Days 1, 3, 5) with cold liquids."
      },
      {
        q: "Release of a recovering Typhoid patient from public health isolation / food-handling restriction requires:",
        opts: [
          "3 consecutive negative stool cultures collected at least 24 hours apart",
          "1 negative stool culture",
          "Resolution of fever alone",
          "Completion of 7 days of antibiotics"
        ],
        ans: 0,
        exp: "Public health clearance requires 3 consecutive negative stool cultures obtained at 24-hour intervals after stopping antibiotics."
      },
      {
        q: "The chemical disinfectant of choice for treating liquid Cholera stools prior to hospital sewage disposal is:",
        opts: [
          "Bleaching powder (50 grams per liter of stool) or 5% Cresol",
          "Plain hot water",
          "70% Ethyl alcohol",
          "Chlorhexidine solution"
        ],
        ans: 0,
        exp: "Choleric liquid stools are disinfected using 50 g of bleaching powder per liter of stool left in contact for 2 hours."
      },
      {
        q: "In the WHO Reduced Osmolarity ORS formulation, which chemical component is present in the LOWEST amount by weight per liter?",
        opts: [
          "Potassium Chloride (1.5 grams)",
          "Sodium Chloride (2.6 grams)",
          "Trisodium Citrate (2.9 grams)",
          "Anhydrous Glucose (13.5 grams)"
        ],
        ans: 0,
        exp: "Potassium chloride (1.5 g/L) is present in the smallest weight per liter in WHO ORS."
      },
      {
        q: "In the WHO Reduced Osmolarity ORS, what is the molar ratio of Glucose to Sodium?",
        opts: [
          "1 : 1 (75 mmol/L Glucose : 75 mmol/L Sodium)",
          "2 : 1",
          "1 : 2",
          "3 : 1"
        ],
        ans: 0,
        exp: "WHO Low-Osmolarity ORS maintains an optimal 1:1 molar ratio between Glucose (75 mmol/L) and Sodium (75 mmol/L) to maximize coupled intestinal transport."
      },
      {
        q: "The antibiotic of choice for chemoprophylaxis among close contacts during a Typhoid outbreak is:",
        opts: [
          "Ciprofloxacin or Ampicillin",
          "Tetracycline",
          "Erythromycin",
          "Metronidazole"
        ],
        ans: 0,
        exp: "Ciprofloxacin or Ampicillin is used for chemoprophylaxis of typhoid contacts when indicated."
      },
      {
        q: "Which of the following statements regarding Typhoid carriers is INCORRECT?",
        opts: [
          "The gallbladder is the most common anatomical site of carriage",
          "Male chronic carriers are significantly more common than female carriers",
          "Persistence of Vi antibodies indicates chronic carriage",
          "Ciprofloxacin for 4 weeks is effective treatment"
        ],
        ans: 1,
        exp: "Female chronic carriers outnumber male carriers by 3:1 to 4:1 due to the higher prevalence of gallstones in women."
      },
      {
        q: "A patient recovering from Salmonellosis (Typhoid fever) is kept under isolation/work restriction until:",
        opts: [
          "3 consecutive stool cultures collected 24 hours apart are negative",
          "Blood culture is negative",
          "Fever subsides completely",
          "Spleen size normalizes"
        ],
        ans: 0,
        exp: "Three negative stool cultures collected at 24-hour intervals are required before clearing salmonellosis patients."
      },
      {
        q: "In the WHO Reduced Osmolarity ORS, the concentration of Sodium Chloride is:",
        opts: [
          "2.6 grams per liter",
          "3.5 grams per liter",
          "2.9 grams per liter",
          "1.5 grams per liter"
        ],
        ans: 0,
        exp: "WHO Reduced Osmolarity ORS contains 2.6 g Sodium Chloride per liter."
      },
      {
        q: "The antibiotic of choice for chemoprophylaxis of Cholera in adult contacts is:",
        opts: [
          "Tetracycline (or Doxycycline 300 mg single dose)",
          "Ampicillin",
          "Erythromycin",
          "Metronidazole"
        ],
        ans: 0,
        exp: "Tetracycline or single-dose Doxycycline (300 mg) is the agent of choice for cholera chemoprophylaxis in adults."
      },
      {
        q: "The oral live attenuated Typhoid vaccine (Ty21a) is administered according to which schedule?",
        opts: [
          "3 capsules on Days 1, 3, and 5",
          "3 consecutive daily capsules (Days 1, 2, 3)",
          "Capsules on Days 1, 7, and 14",
          "Single oral capsule"
        ],
        ans: 0,
        exp: "Ty21a oral vaccine is administered as 3 capsules taken on alternate days (Days 1, 3, and 5)."
      },
      {
        q: "Discharge from public health isolation for a patient with Typhoid fever requires:",
        opts: [
          "3 consecutive negative stool cultures",
          "Widal test becoming negative",
          "48 hours after starting Ciprofloxacin",
          "Resolution of fever alone"
        ],
        ans: 0,
        exp: "Three negative stool cultures are required for public health clearance of typhoid cases."
      },
      {
        q: "The most effective chemical disinfectant for decontaminating liquid Cholera stools prior to disposal is:",
        opts: [
          "Bleaching powder (50 g/L) or 5% Cresol",
          "Formalin 1%",
          "Dettol 1%",
          "Normal saline"
        ],
        ans: 0,
        exp: "Bleaching powder (50 g per liter of stool) or 5% Cresol is recommended for cholera stool disinfection."
      },
      {
        q: "In WHO Reduced Osmolarity ORS, which chemical ingredient is present in the LOWEST weight per liter?",
        opts: [
          "Potassium Chloride (1.5 g)",
          "Sodium Chloride (2.6 g)",
          "Trisodium Citrate (2.9 g)",
          "Glucose (13.5 g)"
        ],
        ans: 0,
        exp: "Potassium chloride (1.5 g) has the lowest weight per liter in WHO ORS."
      },
      {
        q: "All of the following statements regarding Dracunculiasis (Guinea Worm disease) are true EXCEPT:",
        opts: [
          "India has successfully eliminated Dracunculiasis",
          "Niridazole administration prevents disease transmission",
          "Transmitted by drinking water containing infected Cyclops copepods",
          "No animal reservoir has been identified"
        ],
        ans: 1,
        exp: "Niridazole aids worm extraction but does NOT prevent disease transmission; filtration of drinking water and Cyclops control prevent transmission."
      },
      {
        q: "Chandler's Index (Endemicity Index) is an epidemiological metric used to evaluate community infection load of:",
        opts: [
          "Roundworms (Ascaris lumbricoides)",
          "Hookworms (Ancylostoma duodenale / Necator americanus)",
          "Guinea worms (Dracunculus medinensis)",
          "Pinworms (Enterobius vermicularis)"
        ],
        ans: 1,
        exp: "Chandler's Index measures average hookworm egg count per gram of stool across a community to assess hookworm endemicity."
      },
      {
        q: "The intermediate host harboring hydatid cysts in Echinococcus granulosus (Hydatid disease) is:",
        opts: [
          "Man and sheep (herbivores)",
          "Dog (definitive host)",
          "Cat",
          "Fox"
        ],
        ans: 0,
        exp: "Humans and sheep serve as intermediate hosts harboring larval hydatid cysts; dogs are definitive hosts harboring adult worms."
      },
      {
        q: "Under Chandler's Index for Hookworm, an average egg count exceeding which threshold signifies an important community public health problem?",
        opts: [
          "> 300 eggs per gram of stool",
          "> 200 eggs per gram of stool",
          "> 100 eggs per gram of stool",
          "> 50 eggs per gram of stool"
        ],
        ans: 0,
        exp: "Chandler's Index > 300 eggs per gram of stool indicates an important public health problem (<200: not significant; 200–250: potential danger; 250–300: minor public health problem)."
      },
      {
        q: "Chandler's Index is an epidemiological metric specifically utilized to assess infection intensity and endemicity of:",
        opts: [
          "Ancylostoma duodenale (Hookworm)",
          "Ascaris lumbricoides (Roundworm)",
          "Strongyloides stercoralis",
          "Trichuris trichiura (Whipworm)"
        ],
        ans: 0,
        exp: "Chandler's Index measures average hookworm egg count per gram of stool across a community to evaluate hookworm endemicity."
      },
      {
        q: "Uses of Chandler's Index for hookworm include all of the following EXCEPT:",
        opts: [
          "Assessment of community endemicity",
          "Monitoring individual clinical treatment efficacy",
          "Monitoring mass chemotherapy programs in communities",
          "Comparison of worm load across different populations"
        ],
        ans: 1,
        exp: "Chandler's Index is a community-level epidemiological index (average eggs/g stool across the population), not an individual patient monitoring tool."
      },
      {
        q: "Under global WHO guidelines for Dracunculiasis (Guinea Worm) eradication, recommended measures include all EXCEPT:",
        opts: [
          "Provision of safe piped water and hand pumps",
          "Widespread application of DDT powder to natural water bodies",
          "Public health education and community awareness",
          "Chemical control of Cyclops vector populations using Abate (Temephos)"
        ],
        ans: 1,
        exp: "DDT is an insecticide for mosquito control, not a larvicide for aquatic Cyclops (Temephos/Abate is used for Cyclops control)."
      },
      {
        q: "Dracunculiasis (Guinea Worm) infection was historically prevalent among individuals drawing water from:",
        opts: [
          "Step wells (Baolis)",
          "Ponds",
          "Irrigation fields",
          "Deep tube wells"
        ],
        ans: 0,
        exp: "Step wells (Baolis) allowed infected individuals with lower leg ulcers to step directly into water, shedding larvae and perpetuating the transmission cycle."
      },
      {
        q: "Chandler's Index measures the population burden of:",
        opts: [
          "Ancylostoma duodenale (Hookworm)",
          "Ascaris lumbricoides",
          "Strongyloides stercoralis",
          "Trichuris trichiura"
        ],
        ans: 0,
        exp: "Chandler's Index is the classic endemicity index for hookworm (Ancylostoma duodenale / Necator americanus)."
      },
      {
        q: "According to Chandler's Index interpretation, a water/stool sample containing 200–250 hookworm eggs per gram indicates:",
        opts: [
          "Not of much significance",
          "Potential danger",
          "Minor public health problem",
          "Important public health problem"
        ],
        ans: 1,
        exp: "Interpretation of Chandler's Index: <200 = insignificant; 200–250 = Potential danger; 250–300 = Minor public health problem; >300 = Important public health problem."
      },
      {
        q: "Chandler's Index is defined mathematically as:",
        opts: [
          "Average number of hookworm eggs per gram of stool across the entire community",
          "Number of hookworm larvae per gram of stool",
          "Number of contraception failures per 100 woman-years",
          "Coliform count per 100 mL of water"
        ],
        ans: 0,
        exp: "Chandler's Index = total hookworm eggs counted in sample divided by total grams of stool evaluated for the community."
      },
      {
        q: "Prior to global elimination, Dracunculiasis (Guinea worm disease) in India was most heavily endemic in the state of:",
        opts: [
          "Orissa",
          "Rajasthan",
          "Tamil Nadu",
          "Uttar Pradesh"
        ],
        ans: 1,
        exp: "Rajasthan harbored the largest endemic focus of Guinea worm disease in India prior to eradication."
      },
      {
        q: "Cysticercosis (Cysticercosis cellulosae) in humans results from larval infection by:",
        opts: [
          "Taenia saginata (Beef tapeworm)",
          "Taenia solium (Pork tapeworm)",
          "Echinococcus granulosus",
          "Diphyllobothrium latum"
        ],
        ans: 1,
        exp: "Ingesting eggs of Taenia solium (Pork tapeworm) leads to human Cysticercosis, where larval encystment occurs in muscles and brain."
      },
      {
        q: "Chandler's Index is calculated as the:",
        opts: [
          "Number of hookworm eggs in 100 grams of soil",
          "Number of hookworm eggs per gram of soil",
          "Average number of hookworm eggs per gram of stool across the community",
          "Percentage of stool specimens positive for hookworms"
        ],
        ans: 2,
        exp: "Chandler's Index is the average number of hookworm eggs per gram of stool in a community."
      },
      {
        q: "The specialized medical care provided at multi-specialty regional tertiary medical centers represents which level of healthcare?",
        opts: [
          "Primary health care",
          "Tertiary level care",
          "Child care",
          "Secondary level care"
        ],
        ans: 1,
        exp: "Tertiary healthcare provides specialized, highly complex diagnostic and therapeutic interventions (e.g. medical colleges, apex institutes)."
      },
      {
        q: "Dengue Shock Syndrome (DSS) is clinically characterized by all of the following EXCEPT:",
        opts: [
          "Hepatomegaly",
          "Pleural effusion and ascites",
          "Thrombocytopenia (< 100,000/mm3)",
          "Decreased hemoglobin / hemoconcentration failure"
        ],
        ans: 3,
        exp: "Dengue Shock Syndrome features hemoconcentration with INCREASED hemoglobin/hematocrit (>20% rise), not decreased hemoglobin."
      },
      {
        q: "All of the following statements regarding Yellow Fever are true EXCEPT:",
        opts: [
          "Incubation period is 3 to 6 days",
          "Validity of International Certificate of Vaccination against Yellow Fever begins 10 days post-vaccination and lasts for 10 years (or lifetime under revised WHO rules)",
          "Urban yellow fever is controlled by 17D live attenuated vaccine",
          "Aedes aegypti index must not exceed 10% to guarantee freedom from yellow fever"
        ],
        ans: 3,
        exp: "To ensure freedom from Yellow Fever transmission, the Aedes aegypti index must NOT exceed 1% (not 10%)."
      },
      {
        q: "Classical Dengue Fever is transmitted to humans by the bite of infected:",
        opts: [
          "Aedes aegypti mosquito",
          "Anopheles stephensi mosquito",
          "Mansonoides mosquito",
          "Culex quinquefasciatus mosquito"
        ],
        ans: 0,
        exp: "Aedes aegypti (and Aedes albopictus) is the principal vector transmitting Dengue virus."
      },
      {
        q: "Which of the following clinical and laboratory findings are characteristically seen in Dengue Hemorrhagic Fever (DHF)?",
        opts: [
          "Increased Hematocrit (> 20% rise)",
          "Thrombocytopenia (< 100,000/mm3)",
          "Positive Tourniquet Test (> 20 petechiae/sq inch)",
          "All of the above"
        ],
        ans: 3,
        exp: "DHF diagnostic criteria require fever, hemorrhagic manifestations (positive tourniquet test), thrombocytopenia (<100,000), and plasma leakage (increased hematocrit >20%)."
      },
      {
        q: "In endemic areas like India, the primary mechanism of Dengue virus survival during inter-epidemic periods is:",
        opts: [
          "Non-human primate reservoir",
          "Dormant latent infection in humans",
          "Transovarial transmission of virus in Aedes mosquitoes",
          "Poor environmental sanitation alone"
        ],
        ans: 2,
        exp: "Transovarial (vertical) transmission of Dengue virus from female Aedes mosquitoes to their offspring enables viral survival across inter-epidemic dry seasons."
      },
      {
        q: "Which statements regarding the epidemiology of Dengue fever are TRUE?",
        opts: [
          "It is the most common arboviral infection globally",
          "Can occur as both epidemic outbreaks and endemic infection",
          "Transmitted primarily by Aedes aegypti",
          "All of the above"
        ],
        ans: 3,
        exp: "Dengue is the most prevalent arboviral infection worldwide, transmitted principally by Aedes aegypti in endemic and epidemic forms."
      },
      {
        q: "The primary vector mosquito responsible for transmitting Dengue fever in urban environments is:",
        opts: [
          "Aedes aegypti",
          "Aedes albopictus",
          "Aedes polynesiensis",
          "Aedes scutellaris"
        ],
        ans: 0,
        exp: "Aedes aegypti is the major urban vector for Dengue, Chikungunya, and Yellow fever."
      },
      {
        q: "Which statement regarding Dengue Fever is INCORRECT?",
        opts: [
          "Aedes aegypti is a nocturnal night-biting mosquito",
          "Caused by a Flavivirus (Serotypes 1, 2, 3, 4)",
          "Characterized by severe retro-orbital pain and arthralgia",
          "Platelet count drops below 100,000/mm3 in DHF"
        ],
        ans: 0,
        exp: "Aedes aegypti is characteristically a DAY-BITING mosquito (biting mainly during dawn and dusk), not nocturnal."
      },
      {
        q: "The incubation period of Yellow Fever in humans is:",
        opts: [
          "3 to 6 days",
          "10 to 14 days",
          "14 to 21 days",
          "1 to 2 days"
        ],
        ans: 0,
        exp: "Yellow Fever has a short incubation period of 3 to 6 days."
      },
      {
        q: "The validity of the International Certificate of Vaccination against Yellow Fever becomes effective after how many days following 17D vaccine administration?",
        opts: [
          "10 days",
          "7 days",
          "14 days",
          "21 days"
        ],
        ans: 0,
        exp: "The International Certificate of Vaccination against Yellow Fever becomes valid 10 days after vaccination."
      },
      {
        q: "In Dengue Hemorrhagic Fever, a Positive Tourniquet Test is defined as the presence of at least how many petechiae per square inch?",
        opts: [
          "> 20 petechiae per square inch",
          "> 5 petechiae per square inch",
          "> 10 petechiae per square inch",
          "> 50 petechiae per square inch"
        ],
        ans: 0,
        exp: "A tourniquet test is positive when 20 or more petechiae per 2.5 cm x 2.5 cm (1 square inch) appear after inflating the BP cuff midway between systolic and diastolic for 5 minutes."
      },
      {
        q: "Which vector mosquito transmits Chikungunya fever?",
        opts: [
          "Aedes aegypti",
          "Anopheles stephensi",
          "Culex tritaeniorhynchus",
          "Mansonia annulifera"
        ],
        ans: 0,
        exp: "Chikungunya fever is an Alphavirus infection transmitted by Aedes aegypti and Aedes albopictus."
      },
      {
        q: "Japanese Encephalitis (JE) virus is primarily transmitted to humans by vector mosquitoes of which genus?",
        opts: [
          "Culex species (Culex tritaeniorhynchus and Culex vishnui)",
          "Aedes aegypti",
          "Anopheles stephensi",
          "Mansonia"
        ],
        ans: 0,
        exp: "Culex tritaeniorhynchus and Culex vishnui (paddy-field breeding mosquitoes) are the main vectors of Japanese Encephalitis."
      },
      {
        q: "In the transmission cycle of Japanese Encephalitis (JE), pigs act as the:",
        opts: [
          "Amplifying host",
          "Definitive host",
          "Dead-end host",
          "Vector"
        ],
        ans: 0,
        exp: "Pigs (and ardeid wading birds) act as amplifying hosts for Japanese Encephalitis virus; humans are dead-end hosts."
      },
      {
        q: "Humans infective with Japanese Encephalitis (JE) virus act as:",
        opts: [
          "Dead-end hosts (viremia is too transient to infect mosquitoes)",
          "Amplifying hosts",
          "Definitive hosts",
          "Primary reservoirs"
        ],
        ans: 0,
        exp: "Human viremia in JE is low and transient, making humans dead-end hosts unable to transmit virus back to mosquitoes."
      },
      {
        q: "The primary natural reservoir birds harboring Japanese Encephalitis virus are:",
        opts: [
          "Ardeid wading birds (herons and egrets)",
          "Pigeons",
          "Poultry chickens",
          "Ducks"
        ],
        ans: 0,
        exp: "Ardeid birds (herons and egrets) are the primary natural reservoir hosts for JE virus."
      },
      {
        q: "In India, live attenuated cell-culture-derived Japanese Encephalitis vaccine is prepared from which strain?",
        opts: [
          "SA 14-14-2 strain",
          "Nakayama strain",
          "Beijing strain",
          "17D strain"
        ],
        ans: 0,
        exp: "SA 14-14-2 is the live attenuated cell-culture-derived JE vaccine strain used in endemic districts under India's Universal Immunization Programme."
      },
      {
        q: "Radical cure of Plasmodium vivax malaria to prevent late relapses requires administration of Primaquine for:",
        opts: [
          "14 days at a daily dose of 0.25 mg/kg body weight",
          "3 days",
          "7 days",
          "28 days"
        ],
        ans: 0,
        exp: "Radical cure of P. vivax requires Primaquine (0.25 mg/kg daily) for 14 days to eradicate hypnozoites in the liver."
      },
      {
        q: "The single most sensitive index for detecting RECENT malaria transmission in a community is the:",
        opts: [
          "Infant Parasite Rate (IPR)",
          "Spleen Rate",
          "Annual Parasite Incidence (API)",
          "Slide Positivity Rate (SPR)"
        ],
        ans: 0,
        exp: "Infant Parasite Rate (IPR) measures malaria acquired by infants born within the past year; an IPR > 0 proves ongoing recent transmission."
      },
      {
        q: "In malaria epidemiology, the most sensitive indicator of recent malaria transmission in an endemic area is:",
        opts: [
          "Infant Parasite Rate (IPR)",
          "Annual Parasite Incidence (API)",
          "Spleen Rate",
          "Annual Examination Rate (ABER)"
        ],
        ans: 0,
        exp: "Infant Parasite Rate is the most sensitive metric for measuring recent transmission."
      },
      {
        q: "The classic epidemiological indicator traditionally used to measure overall malaria PREVALENCE in a community is the:",
        opts: [
          "Spleen Rate (in children aged 2–10 years)",
          "Infant parasite rate",
          "Annual parasite incidence",
          "Adult parasite rate"
        ],
        ans: 0,
        exp: "Spleen Rate (percentage of children aged 2–10 years with palpable splenomegaly) is the standard index of endemic malaria prevalence."
      },
      {
        q: "Which antimalarial drug eliminates dormant hypnozoites in the liver to achieve RADICAL CURE of P. vivax and P. ovale malaria?",
        opts: [
          "Primaquine",
          "Chloroquine",
          "Quinine",
          "Pyrimethamine"
        ],
        ans: 0,
        exp: "Primaquine is an 8-aminoquinoline that destroys tissue schizonts and hypnozoites in the liver, effecting radical cure."
      },
      {
        q: "The principal vector species transmitting Malaria in URBAN areas of India is:",
        opts: [
          "Anopheles stephensi",
          "Anopheles culicifacies",
          "Anopheles minimus",
          "Anopheles fluviatilis"
        ],
        ans: 0,
        exp: "Anopheles stephensi breeds in artificial water containers, wells, and overhead tanks, serving as the major urban malaria vector."
      },
      {
        q: "The characteristic periodic paroxysmal fever spikes in Malaria coincide precisely with the:",
        opts: [
          "Release of successive broods of Merozoites into the bloodstream following RBC rupture",
          "Invasion of hepatocytes by sporozoites",
          "Formation of gametocytes",
          "Release of hypnozoites"
        ],
        ans: 0,
        exp: "Rupture of infected RBCs and release of merozoites and pyrogenic malarial toxins into circulation triggers paroxysmal fever spikes."
      },
      {
        q: "Urban malaria transmission in India is primarily maintained by:",
        opts: [
          "Anopheles stephensi",
          "Anopheles culicifacies",
          "Phlebotomus argentipes",
          "Culex vishnui"
        ],
        ans: 0,
        exp: "Anopheles stephensi is the key urban malaria vector."
      },
      {
        q: "In the life cycle of the Malaria parasite (Plasmodium species):",
        opts: [
          "Female Anopheles mosquito acts as the Definitive Host (sexual sporogony occurs in mosquito)",
          "Man acts as the definitive host",
          "Extrinsic incubation period is 0–14 hours",
          "Malaria is absent in urban areas"
        ],
        ans: 0,
        exp: "The mosquito is the Definitive Host because the sexual cycle (sporogony) takes place within it; humans are Intermediate Hosts (asexual schizogony)."
      },
      {
        q: "Which Anopheles mosquito species serve as primary malaria vectors in India?",
        opts: [
          "Anopheles stephensi and Anopheles culicifacies",
          "Culex quinquefasciatus",
          "Phlebotomus argentipes",
          "Aedes aegypti"
        ],
        ans: 0,
        exp: "An. culicifacies (rural, 65-70% cases) and An. stephensi (urban, 15% cases) are primary vectors in India."
      },
      {
        q: "All of the following factors contribute to the resurgence of Malaria EXCEPT:",
        opts: [
          "Use of Insecticide-Treated Bed Nets (ITNs)",
          "Drug resistance in Plasmodium falciparum",
          "Insecticide resistance in Anopheles vectors",
          "Genetic mutations in parasites"
        ],
        ans: 0,
        exp: "Use of insecticide-treated bed nets is a primary preventive intervention that REDUCES malaria transmission, not a cause of resurgence."
      },
      {
        q: "In India, Plasmodium ovale malaria cases have been documented in which states?",
        opts: [
          "Gujarat and Orissa",
          "Maharashtra alone",
          "Madhya Pradesh alone",
          "Manipur alone"
        ],
        ans: 0,
        exp: "P. ovale cases in India have been documented in Gujarat (Baroda) and Orissa (Koraput)."
      },
      {
        q: "Which of the following statements regarding Malaria in India are TRUE?",
        opts: [
          "India reports approximately 1.5 million cases annually",
          "Quinine is the drug of choice for severe malaria in pregnancy",
          "Plasmodium falciparum accounts for over 50% of total cases",
          "All of the above"
        ],
        ans: 3,
        exp: "In India, ~1.5 million cases occur annually, P. falciparum causes >50% of cases, and Quinine is used for severe malaria in pregnancy."
      },
      {
        q: "Which antimalarial drug is NOT used for Chemoprophylaxis of Malaria?",
        opts: [
          "Artesunate",
          "Doxycycline",
          "Chloroquine",
          "Mefloquine"
        ],
        ans: 0,
        exp: "Artesunate is an artemisinin derivative used for TREATMENT of acute malaria, never for chemoprophylaxis."
      },
      {
        q: "Which antimalarial drug is NOT recommended for Chemoprophylaxis of Malaria due to risk of severe toxicity?",
        opts: [
          "Primaquine",
          "Chloroquine",
          "Mefloquine",
          "Doxycycline"
        ],
        ans: 0,
        exp: "Primaquine is used for radical cure and gametocytocidal action; it is not used as a routine causal/suppressive prophylactic due to hemolysis risk in G6PD deficiency."
      },
      {
        q: "Malaria Recrudescence refers to the:",
        opts: [
          "Reappearance of asexual blood-stage parasitemia from surviving erythrocytic forms after inadequate treatment",
          "Relapse from hypnozoites in liver",
          "Reinspection from a new mosquito bite",
          "Reappearance of gametocytes alone"
        ],
        ans: 0,
        exp: "Recrudescence is the recurrence of blood-stage infection in P. falciparum or P. malariae due to survival of erythrocytic parasites after sub-optimal treatment."
      },
      {
        q: "The asexual developmental cycle of Plasmodium within human red blood cells is termed:",
        opts: [
          "Erythrocytic Schizogony (Endogenous cycle)",
          "Exo-erythrocytic schizogony",
          "Sporogony (Exogenous cycle)",
          "Gametogony"
        ],
        ans: 0,
        exp: "Erythrocytic schizogony occurs inside human RBCs (endogenous asexual cycle)."
      },
      {
        q: "All of the following Plasmodium species cause human malaria in India EXCEPT:",
        opts: [
          "Plasmodium knowlesi (primarily simian, rare in India)",
          "Plasmodium vivax",
          "Plasmodium falciparum",
          "Plasmodium malariae"
        ],
        ans: 0,
        exp: "P. vivax, P. falciparum, P. malariae, and P. ovale are all documented in India; P. knowlesi is a simian malaria species of Southeast Asia."
      },
      {
        q: "The average Incubation Period of Plasmodium vivax malaria in humans is:",
        opts: [
          "10 to 14 days (typically 14 days)",
          "5 to 7 days",
          "28 to 30 days",
          "6 months"
        ],
        ans: 0,
        exp: "P. vivax has an average incubation period of 10–14 days."
      },
      {
        q: "Under National Health Programs in India, Anti-Malaria Month is observed every year during the month of:",
        opts: [
          "June",
          "April",
          "May",
          "September"
        ],
        ans: 0,
        exp: "June is observed as Anti-Malaria Month across India to generate public awareness prior to the monsoon vector-breeding season."
      },
      {
        q: "Under NVBDCP guidelines, if API > 2 and vectors demonstrate resistance to DDT, indoor residual spraying with Malathion should be carried out as:",
        opts: [
          "3 rounds of Malathion spray every 3 months",
          "1 round every month",
          "2 rounds every month",
          "1 round every year"
        ],
        ans: 0,
        exp: "Where API > 2 and vectors are DDT-resistant, 3 rounds of Malathion spraying (at 6–8 week intervals) are recommended during the transmission season."
      },
      {
        q: "A malaria survey is conducted in 50 villages with a total population of 100,000 (1 lakh). Out of 20,000 blood slides examined, 500 turned out to be positive for malaria. The Annual Parasite Incidence (API) per 1,000 population is:",
        opts: [
          "20",
          "5 per 1,000 population",
          "0.5",
          "0.4"
        ],
        ans: 1,
        exp: "API = (Confirmed positive cases / Total population under surveillance) × 1,000 = (500 / 100,000) × 1,000 = 5 per 1,000 population."
      },
      {
        q: "The most sensitive indicator of recent malaria transmission in a community is:",
        opts: [
          "Infant Parasite Rate (IPR)",
          "Parasite density",
          "Proportional case rate",
          "Spleen rate"
        ],
        ans: 0,
        exp: "Infant Parasite Rate (IPR) measures malaria infection acquired by infants born within the last year; a positive IPR is the most sensitive proof of ongoing recent transmission."
      },
      {
        q: "The causative protozoan parasite responsible for Malaria in humans belongs to the genus:",
        opts: [
          "Plasmodium",
          "Anopheles",
          "Culex",
          "Yersinia"
        ],
        ans: 0,
        exp: "Human malaria is caused by protozoan parasites of the genus Plasmodium (P. vivax, P. falciparum, P. malariae, P. ovale)."
      },
      {
        q: "Under national global malaria control targets for 2010, the targeted reduction in malaria morbidity and mortality was:",
        opts: [
          "25% reduction",
          "50% reduction",
          "75% reduction",
          "100% reduction"
        ],
        ans: 1,
        exp: "Global Roll Back Malaria targets aimed for a 50% reduction in malaria burden by 2010 relative to 2000 levels."
      },
      {
        q: "Human malaria is biologically transmitted by the bite of infected:",
        opts: [
          "Female Anopheles mosquito",
          "Male Anopheles mosquito",
          "Culex mosquito",
          "Aedes mosquito"
        ],
        ans: 0,
        exp: "Only female Anopheles mosquitoes require blood meals to mature eggs, acting as vectors and definitive hosts for human Plasmodium species."
      },
      {
        q: "Among Anopheles species in India, which vector is highly anthropophilic, breeds in hill streams/forests, and maintains transmission even at very low vector density?",
        opts: [
          "Anopheles sundaicus",
          "Anopheles fluviatilis",
          "Anopheles stephensi",
          "Anopheles culicifacies"
        ],
        ans: 1,
        exp: "Anopheles fluviatilis is a highly anthropophilic, hyper-efficient vector in rural/hilly areas capable of transmitting malaria even at extremely low densities."
      },
      {
        q: "The single best determinant metric for detecting recent active malaria transmission in a community is:",
        opts: [
          "Infant Parasite Rate (IPR)",
          "Annual Examination Rate (ABER)",
          "Splenic rate",
          "Annual Parasite Index (API)"
        ],
        ans: 0,
        exp: "Infant Parasite Rate (IPR) is the best and most sensitive indicator of recent ongoing transmission in a community."
      },
      {
        q: "Diethylcarbamazine (DEC) is widely used in the chemotherapy of Lymphatic Filariasis. DEC is MOST effective in killing:",
        opts: [
          "Microfilariae circulating in blood",
          "Adult filarial worms in lymphatics",
          "Infective Stage III larvae",
          "All of the above equally"
        ],
        ans: 0,
        exp: "DEC rapidly clears circulating Microfilariae (microfilaricidal); its action against adult worms is partial/uncertain, and it has no effect on infective Stage III larvae."
      },
      {
        q: "The predominant parasitic organism causing genital filariasis (hydrocele) in Eastern UP and Bihar is:",
        opts: [
          "Wuchereria bancrofti",
          "Brugia malayi",
          "Onchocerca volvulus",
          "Dirofilaria"
        ],
        ans: 0,
        exp: "Wuchereria bancrofti accounts for > 95% of lymphatic filariasis in India (including genital manifestations like hydrocele)."
      },
      {
        q: "The standard recommended oral regimen of DEC for treatment of Bancroftian Filariasis is:",
        opts: [
          "DEC 6 mg/kg/day for 21 days",
          "DEC 6 mg/kg/day for 12 days (total 72 mg/kg)",
          "DEC 100 mg/day for 21 days",
          "DEC 100 mg/day for 12 days"
        ],
        ans: 1,
        exp: "Standard treatment for Bancroftian filariasis is oral DEC 6 mg/kg/day for 12 days (total cumulative dose of 72 mg/kg)."
      },
      {
        q: "The principal vector transmitting Bancroftian Filariasis in urban and peri-urban India is:",
        opts: [
          "Culex quinquefasciatus (Culex fatigans)",
          "Aedes aegypti",
          "Mansonia annulifera",
          "Anopheles stephensi"
        ],
        ans: 0,
        exp: "Culex quinquefasciatus (Culex fatigans), which breeds in organically polluted dirty water, is the main vector for Bancroftian filariasis."
      },
      {
        q: "Mass administration of DEC-medicated cooking salt (1–4 g DEC/kg salt) for 6–9 months was successfully demonstrated to eliminate lymphatic filariasis in:",
        opts: [
          "Goa",
          "Daman and Diu",
          "Andaman and Nicobar islands",
          "Lakshadweep islands"
        ],
        ans: 3,
        exp: "DEC-fortified common salt mass prophylaxis was field-tested and proved highly effective in Lakshadweep islands."
      },
      {
        q: "Biological factors favoring global elimination of Lymphatic Filariasis include all of the following EXCEPT:",
        opts: [
          "Microfilariae do not multiply within the mosquito vector",
          "Humans are the sole reservoir for Wuchereria bancrofti",
          "Deposited Stage III larvae on human skin cannot survive drying",
          "Microfilariae undergo binary fission inside human erythrocytes"
        ],
        ans: 3,
        exp: "Microfilariae do NOT multiply inside erythrocytes or vectors; they merely develop into Stage III infective larvae in the vector without multiplication."
      },
      {
        q: "Regarding the morphology of Microfilaria bancrofti (Wuchereria bancrofti), which feature is INCORRECT?",
        opts: [
          "It possesses a protective hyaline sheath",
          "The tail end is unsheathed and contains nuclei up to the tip",
          "Exhibits nocturnal periodicity (appearing in peripheral blood at night)",
          "Resides deep inside visceral lymphatics during daytime"
        ],
        ans: 1,
        exp: "Microfilaria bancrofti is sheathed and its tail tip is free from nuclei (whereas Brugia malayi has terminal nuclei at the tail tip)."
      },
      {
        q: "The developmental cycle of filarial parasites inside the mosquito vector is classified as:",
        opts: [
          "Cyclo-propagative",
          "Cyclo-developmental (development occurs without numerical multiplication)",
          "Propagative",
          "Transovarial"
        ],
        ans: 1,
        exp: "In Cyclo-developmental transmission, the parasite undergoes essential developmental morphologic changes in the vector without increasing in number."
      },
      {
        q: "The average clinical Incubation Period (from infective mosquito bite to clinical filarial fever/lymphangitis) for Filariasis is:",
        opts: [
          "10 to 20 days",
          "3 to 6 months",
          "6 to 12 months",
          "8 to 16 months"
        ],
        ans: 3,
        exp: "Clinical incubation period of Lymphatic Filariasis is long, averaging 8 to 16 months."
      },
      {
        q: "The original target year set for Global Elimination of Lymphatic Filariasis as a public health problem was:",
        opts: [
          "2010",
          "2015 (India target) / 2020 (Global target)",
          "2025",
          "2005"
        ],
        ans: 1,
        exp: "India set a national goal for elimination of lymphatic filariasis by 2015 (Global elimination target was 2020)."
      },
      {
        q: "Pre-exposure immunization schedule for intramuscular Cell Culture Rabies Vaccine (CCRV) in high-risk individuals is administered on:",
        opts: [
          "Days 0, 3, 7, 14, 28",
          "Days 0, 3, 7, 28, 90",
          "Days 0, 3, 7",
          "Days 0, 7, and 21 (or 28)"
        ],
        ans: 3,
        exp: "Pre-exposure rabies prophylaxis consists of 3 full IM doses (0.5/1.0 ml) given on Days 0, 7, and 21 or 28."
      },
      {
        q: "Under WHO rabies guidelines, Category II exposure includes:",
        opts: [
          "Minor scratches or abrasions without bleeding, or nibbling of uncovered skin",
          "Licks on broken skin or fresh wounds",
          "Scratches with active oozing of blood",
          "Bites from wild carnivorous mammals"
        ],
        ans: 0,
        exp: "Category II exposure includes minor scratches or abrasions without bleeding, or nibbling of uncovered skin (requires immediate vaccination)."
      },
      {
        q: "In the management of Category III severe dog bite exposures, which intervention is CONTRAINDICATED immediately post-bite?",
        opts: [
          "Infiltrating Rabies Immunoglobulin (RIG) into and around the wound",
          "Administering full post-exposure Anti-Rabies Vaccine (ARV) series",
          "Immediate primary suturing / stitching of the wound under antibiotic cover",
          "Immediate thorough washing of all wound bites with soap and running water for 15 minutes"
        ],
        ans: 2,
        exp: "Immediate primary suturing of rabies wounds is contraindicated because it forces viral particles deeper into tissues. If suturing is essential, it must be delayed for 1.5–2 hours after RIG infiltration."
      },
      {
        q: "Which of the following clinical and pathological statements regarding Rabies is TRUE?",
        opts: [
          "Generalized convulsions are never seen",
          "Presence of meningitis rules out rabies",
          "Pathognomonic Negri bodies (intracytoplasmic inclusion bodies) are found in brain neurons",
          "Incubation period is fixed at 7 days"
        ],
        ans: 2,
        exp: "Negri bodies (eosinophilic intracytoplasmic inclusion bodies in hippocampal Pyramidal cells and Purkinje cells) are pathognomonic of Rabies."
      },
      {
        q: "In Category III Rabies exposure, which biological agent MUST be infiltrated directly into and around the bite wound(s)?",
        opts: [
          "Tetanus toxoid alone",
          "Topical antibiotic ointment",
          "Rabies Immunoglobulin (RIG / Anti-Rabies Serum)",
          "Normal saline only"
        ],
        ans: 2,
        exp: "Category III exposures require passive immunization with Rabies Immunoglobulin (RIG) infiltrated into and around all wound margins."
      },
      {
        q: "Rabies is naturally ABSENT (Rabies-free area) in which of the following Indian territories?",
        opts: [
          "Lakshadweep Islands and Andaman & Nicobar Islands",
          "Rajasthan",
          "Meghalaya",
          "Orissa"
        ],
        ans: 0,
        exp: "The island territories of Lakshadweep and Andaman & Nicobar are historically free from rabies."
      },
      {
        q: "Bites from which of the following animals do NOT transmit Rabies to humans?",
        opts: [
          "Dog",
          "Domestic rodents (Mouse, Rat, Squirrel)",
          "Horse",
          "Cat"
        ],
        ans: 1,
        exp: "Bites from small domestic rodents (mice, rats, squirrels, guinea pigs) and lagomorphs (rabbits) virtually never transmit rabies to humans."
      },
      {
        q: "Characteristic features of Rabies infection include all of the following EXCEPT:",
        opts: [
          "Can manifest as dumb/paralytic ascending paralysis (Landry type)",
          "Virus spreads to brain via blood circulation (hematogenous spread)",
          "Transmitted by bites of dogs, cats, jackals, and bats",
          "Invariably fatal once clinical encephalitis develops"
        ],
        ans: 1,
        exp: "Rabies virus does NOT spread hematogenously; it travels exclusively via retrograde axoplasmic transport along peripheral motor/sensory nerves to the CNS."
      },
      {
        q: "Under the WHO-updated Thai Red Cross Intradermal (ID) post-exposure rabies schedule (2-2-2-0-2), intradermal doses are administered on which days?",
        opts: [
          "2-2-0-1-0-1",
          "2-2-2-0-2 (2 sites on Days 0, 3, 7, and 28)",
          "8-4-4-1-0-1",
          "1-1-1-1-1"
        ],
        ans: 1,
        exp: "The updated 2-site Intradermal rabies schedule (Thai Red Cross) administers 0.1 mL ID at 2 sites (deltoids) on Days 0, 3, 7, and 28."
      },
      {
        q: "How many doses of Cell Culture Rabies Vaccine (CCRV) are required for Pre-Exposure Prophylaxis?",
        opts: [
          "5 doses",
          "2 doses",
          "3 doses (Days 0, 7, 21/28)",
          "1 dose"
        ],
        ans: 2,
        exp: "Pre-exposure rabies prophylaxis requires 3 doses (given on Days 0, 7, and 21 or 28)."
      },
      {
        q: "Which virus strain is used to manufacture modern rabies vaccines?",
        opts: [
          "Wild rabies virus",
          "Street rabies virus",
          "Fixed rabies virus (stable fixed incubation period, non-neuroinvasive via peripheral route)",
          "Recombinant chimera"
        ],
        ans: 2,
        exp: "Fixed rabies virus strains (e.g. Pasteur, Pitman-Moore, PM-1503) attenuated by serial brain passages are used to produce rabies vaccines."
      },
      {
        q: "The primary domestic reservoir and vector responsible for >97% of human rabies cases in India is the:",
        opts: [
          "Man",
          "Dog",
          "Cow",
          "Rat"
        ],
        ans: 1,
        exp: "Domestic dogs account for over 96–97% of all animal bite exposures and human rabies deaths in India."
      },
      {
        q: "Which of the following countries is officially declared Rabies-Free?",
        opts: [
          "China",
          "Russia",
          "Australia (and New Zealand / United Kingdom)",
          "France"
        ],
        ans: 2,
        exp: "Australia, the United Kingdom, New Zealand, and Japan are recognized rabies-free countries."
      },
      {
        q: "Which island nation is internationally recognized as free from Rabies?",
        opts: [
          "China",
          "Russia",
          "Great Britain (UK)",
          "France"
        ],
        ans: 2,
        exp: "Great Britain (UK) is historically free from terrestrial rabies."
      },
      {
        q: "Commercially available modern rabies vaccines in India include all EXCEPT:",
        opts: [
          "Purified Vero Cell Rabies Vaccine (PVRV)",
          "Human Diploid Cell Vaccine (HDCV)",
          "Purified Chick Embryo Cell Vaccine (PCECV)",
          "Recombinant glycoprotein viral vector vaccine"
        ],
        ans: 3,
        exp: "Cell-culture rabies vaccines (PVRV, HDCV, PCECV) are widely used; recombinant viral vector vaccines are not commercially licensed for humans."
      },
      {
        q: "A patient presents with dog bites on palm fingers accompanied by bleeding wounds on the neck. This exposure is classified as:",
        opts: [
          "Category I exposure",
          "Category II exposure",
          "Category III exposure (severe risk requiring vaccine + RIG)",
          "Category IV exposure"
        ],
        ans: 2,
        exp: "Transdermal bites, scratches with bleeding, or bites on highly innervated areas (head, neck, hand, fingers) define Category III rabies exposure."
      },
      {
        q: "All of the following statements regarding Rabies virus are true EXCEPT:",
        opts: [
          "It is a double-stranded DNA virus",
          "Fixed vaccine virus has a short, fixed incubation period (4–7 days)",
          "Incubation period depends on bite location and nerve supply",
          "Lacerated finger bites with bleeding are Category III injuries"
        ],
        ans: 0,
        exp: "Rabies virus is a single-stranded negative-sense RNA Lyssavirus (Rhabdoviridae family), NOT a DNA virus."
      },
      {
        q: "The legacy nerve-tissue Rabies vaccine (Semple vaccine) was manufactured from the brain tissue of infected:",
        opts: [
          "Sheep / Goats",
          "Human diploid cells",
          "Duck embryos",
          "Chick embryos"
        ],
        ans: 0,
        exp: "Semple nervous tissue vaccine (now banned due to neuro-paralytic accidents) was prepared from 5% sheep/goat brain suspension."
      },
      {
        q: "Rabies does NOT occur in which island territory of India?",
        opts: [
          "Daman and Diu",
          "Andaman and Nicobar Islands (and Lakshadweep)",
          "Dadra and Nagar Haveli",
          "Puducherry"
        ],
        ans: 1,
        exp: "Andaman & Nicobar Islands and Lakshadweep are free from terrestrial rabies."
      },
      {
        q: "Following a dog bite, if the biting dog is alive and healthy, it should be kept under quarantine and observed for at least:",
        opts: [
          "5 days",
          "10 days",
          "15 days",
          "3 weeks"
        ],
        ans: 1,
        exp: "A biting dog/cat should be observed for 10 days; if it remains healthy throughout 10 days, rabies risk is excluded and prophylaxis can be discontinued."
      },
      {
        q: "Which territory in India is officially designated a 'Rabies-Free' zone?",
        opts: [
          "Goa",
          "Lakshadweep",
          "Sikkim",
          "Nagaland"
        ],
        ans: 1,
        exp: "Lakshadweep is designated a rabies-free zone in India."
      },
      {
        q: "The Incubation Period of Yellow Fever in humans is:",
        opts: [
          "3 to 6 days",
          "3 to 4 weeks",
          "1 to 2 weeks",
          "8 to 10 weeks"
        ],
        ans: 0,
        exp: "Yellow Fever has a short incubation period of 3 to 6 days."
      },
      {
        q: "All of the following are clinical and epidemiological features of Yellow Fever EXCEPT:",
        opts: [
          "Subclinical cases occur frequently",
          "Case fatality rate in severe toxic jaundice exceeds 90%",
          "A single natural attack confers solid lifelong immunity",
          "Severe cases exhibit hepatic necrosis (Councilman bodies) and renal failure"
        ],
        ans: 1,
        exp: "Overall case fatality rate of yellow fever is 20% to 50% in severe cases (not > 90%)."
      },
      {
        q: "Under International Health Regulations (IHR), to guarantee freedom from Yellow Fever transmission, the Aedes aegypti index in ports/airports must remain below:",
        opts: [
          "1%",
          "5%",
          "8%",
          "10%"
        ],
        ans: 0,
        exp: "To prevent Yellow Fever introduction and spread, WHO IHR requires the Aedes aegypti index to be maintained strictly below 1%."
      },
      {
        q: "All of the following statements regarding Yellow Fever are true EXCEPT:",
        opts: [
          "Causative agent is a Flavivirus (Flavivirus febricis)",
          "Severe yellow fever causes jaundice and hemorrhages",
          "International Certificate of Vaccination becomes valid 10 days post-vaccination",
          "Incubation period ranges from 16 to 46 days"
        ],
        ans: 3,
        exp: "Yellow Fever incubation period is 3 to 6 days (not 16–46 days)."
      },
      {
        q: "The live attenuated freeze-dried vaccine strain used worldwide for Yellow Fever immunization is:",
        opts: [
          "4D strain",
          "5D strain",
          "2D strain",
          "17D strain (grown in chick embryos)"
        ],
        ans: 3,
        exp: "Yellow Fever vaccine is prepared from the live attenuated 17D strain cultivated in chick embryos."
      },
      {
        q: "Which of the following statements regarding Yellow Fever epidemiology is TRUE?",
        opts: [
          "Incubation period is 10–14 days",
          "Transmitted by Aedes mosquito vectors and caused by a Flavivirus",
          "Endemic throughout South Asia and India",
          "Transmitted by Anopheles mosquitoes"
        ],
        ans: 1,
        exp: "Yellow Fever is caused by a Flavivirus and transmitted by Aedes mosquitoes (absent in Asia, present in tropical Africa and South America)."
      },
      {
        q: "Under traditional WHO IHR rules, an International Certificate of Vaccination against Yellow Fever remains valid for:",
        opts: [
          "1 year",
          "10 years (or lifetime under 2016 revised IHR annex)",
          "35 years",
          "5 years"
        ],
        ans: 1,
        exp: "Historically, the Yellow Fever vaccination certificate was valid for 10 years starting 10 days after vaccination (revised by WHO to lifetime validity)."
      },
      {
        q: "After receiving the 17D Yellow Fever vaccine, protective immunity begins and the international certificate becomes valid after:",
        opts: [
          "5 days",
          "10 days",
          "15 days",
          "20 days"
        ],
        ans: 1,
        exp: "Yellow Fever vaccine protection begins 10 days after injection, which is when the international certificate becomes valid."
      },
      {
        q: "Which of the following statements regarding Yellow Fever is INCORRECT?",
        opts: [
          "It is an exotic disease in India",
          "Incubation period is 3–6 days",
          "Vaccination certificate validity is only 6 years",
          "Uses live attenuated 17D strain vaccine"
        ],
        ans: 2,
        exp: "The certificate validity is 10 years (or lifetime), NOT 6 years."
      },
      {
        q: "To ensure a seaport or airport is free from Yellow Fever transmission, the Breteau / Aedes aegypti index must be less than:",
        opts: [
          "0.5%",
          "1%",
          "2%",
          "5%"
        ],
        ans: 1,
        exp: "The Aedes aegypti index must be kept below 1% in seaports and airports."
      },
      {
        q: "The International Certificate of Vaccination against Yellow Fever is valid for:",
        opts: [
          "6 years starting from 6 days after vaccination",
          "10 years, starting 10 days after vaccination",
          "10 years, starting 6 days after vaccination",
          "6 years, starting 10 days after vaccination"
        ],
        ans: 1,
        exp: "The Yellow Fever certificate becomes valid 10 days after vaccination and lasts for 10 years (or lifetime)."
      },
      {
        q: "Protective immunity and international validity following Yellow Fever vaccination commences how many days after injection?",
        opts: [
          "5 days",
          "10 days",
          "15 days",
          "20 days"
        ],
        ans: 1,
        exp: "Protective immunity starts 10 days after administration of the 17D vaccine."
      },
      //here--
    ]
  },
      //------------------------------------------UNIT 6-----------------------------------------------//
  {
    id: 6,
    name: "National Health Programmes, Policies and Legislations in India",
    emoji: "🤰",
    color: "emerald",
    questions: [
      {
        q: "The most suitable water purification method for a small household/field use is:",
        opts: ["Slow sand filtration", "Chlorination", "Boiling", "Reverse osmosis"],
        ans: 2,
        exp: "Boiling is the MOST RELIABLE household water purification method — destroys all pathogens including viruses. Chlorination is used for community-level water supply. Slow sand filtration is used at municipal level."
      },
      {
        q: "The WHO permissible limit of fluoride in drinking water is:",
        opts: ["0.5 mg/L", "1.0 mg/L", "1.5 mg/L", "2.0 mg/L"],
        ans: 1,
        exp: "WHO: Fluoride permissible limit = 1.5 mg/L. Optimal level for dental health = 0.5–1.0 mg/L. <0.5 mg/L = dental caries risk. >1.5 mg/L = dental fluorosis. >3 mg/L = skeletal fluorosis."
      },
      {
        q: "Residual chlorine in treated drinking water should be at least:",
        opts: ["0.1 mg/L at source", "0.2 mg/L at consumer's tap", "0.5 mg/L at source", "1.0 mg/L throughout"],
        ans: 1,
        exp: "Residual chlorine: At distribution (consumer's tap/point of delivery) = minimum 0.2 mg/L free residual chlorine. At source/treatment = higher (0.5–1 mg/L) to allow for decay during distribution."
      },
      {
        q: "Biological Oxygen Demand (BOD) is a measure of:",
        opts: ["Oxygen content of water", "Chemical pollutants in water", "Organic pollution (microbial oxygen demand)", "pH of sewage"],
        ans: 2,
        exp: "BOD (Biochemical/Biological Oxygen Demand) = oxygen required by microorganisms to decompose organic matter in water at 20°C over 5 days. High BOD = high organic pollution. Clean river water BOD: <2 mg/L."
      },
      {
        q: "Sulphur dioxide (SO₂) air pollution primarily causes:",
        opts: ["Mesothelioma", "Chronic bronchitis and aggravation of respiratory disease", "Carbon monoxide poisoning", "Lead encephalopathy"],
        ans: 1,
        exp: "SO₂ (from combustion of fossil fuels) causes respiratory irritation, aggravates asthma, chronic bronchitis, and is a major component of acid rain. It is the main pollutant in London smog."
      }
    ]
  },
//------------------------------------------UNIT 7-----------------------------------------------//
  {
    id: 7,
    name: "Demography, Family Planning and Contraception",
    emoji: "📈",
    color: "orange",
    questions: [
      {
        q: "Infant Mortality Rate (IMR) is defined as deaths per 1000:",
        opts: ["Total population per year", "Live births — deaths under 1 year", "Live births — deaths under 5 years", "Registered births"],
        ans: 1,
        exp: "IMR = (Deaths of infants <1 year / Live births in same year) × 1000. It is the most sensitive indicator of the health status of a community and quality of healthcare."
      },
      {
        q: "The Census of India is conducted every:",
        opts: ["5 years", "7 years", "10 years", "15 years"],
        ans: 2,
        exp: "India conducts a decennial (10-yearly) census since 1872. The last census was in 2011 (2021 census delayed due to COVID-19). Census provides demographic data on population size, age, sex, literacy, etc."
      },
      {
        q: "Total Fertility Rate (TFR) of 2.1 is considered as:",
        opts: ["High fertility rate", "Replacement level fertility", "Sub-replacement fertility", "Below poverty level indicator"],
        ans: 1,
        exp: "TFR of 2.1 = Replacement level fertility (each couple 'replaces' themselves). India's TFR target under NHP 2017 is 2.1 by 2025. Current India TFR ≈ 2.0 (NFHS-5, 2019-21)."
      },
      {
        q: "Maternal Mortality Ratio (MMR) is expressed as deaths per:",
        opts: ["1,000 total population", "1,000 women of reproductive age", "100,000 live births", "10,000 deliveries"],
        ans: 2,
        exp: "MMR = (Maternal deaths / Live births) × 100,000. India MMR: 97 per 100,000 live births (SRS 2018-20). Sustainable Development Goal: MMR < 70 per 100,000 live births by 2030."
      },
      {
        q: "Which measure of central tendency is most affected by extreme values?",
        opts: ["Mode", "Median", "Mean", "Geometric mean"],
        ans: 2,
        exp: "Mean (arithmetic average) is most affected by extreme/outlier values. Median is resistant to outliers (divides data into two equal halves). Mode = most frequently occurring value."
      }
    ]
  },
//------------------------------------------UNIT 8-----------------------------------------------//
  {
    id: 8,
    name: "Preventive Obstetrics, Paediatrics and Geriatrics",
    emoji: "🧑‍🧑‍🧒",
    color: "orange",
    questions: [
      {
        q: "Infant Mortality Rate (IMR) is defined as deaths per 1000:",
        opts: ["Total population per year", "Live births — deaths under 1 year", "Live births — deaths under 5 years", "Registered births"],
        ans: 1,
        exp: "IMR = (Deaths of infants <1 year / Live births in same year) × 1000. It is the most sensitive indicator of the health status of a community and quality of healthcare."
      },
      {
        q: "The Census of India is conducted every:",
        opts: ["5 years", "7 years", "10 years", "15 years"],
        ans: 2,
        exp: "India conducts a decennial (10-yearly) census since 1872. The last census was in 2011 (2021 census delayed due to COVID-19). Census provides demographic data on population size, age, sex, literacy, etc."
      },
      {
        q: "Total Fertility Rate (TFR) of 2.1 is considered as:",
        opts: ["High fertility rate", "Replacement level fertility", "Sub-replacement fertility", "Below poverty level indicator"],
        ans: 1,
        exp: "TFR of 2.1 = Replacement level fertility (each couple 'replaces' themselves). India's TFR target under NHP 2017 is 2.1 by 2025. Current India TFR ≈ 2.0 (NFHS-5, 2019-21)."
      },
      {
        q: "Maternal Mortality Ratio (MMR) is expressed as deaths per:",
        opts: ["1,000 total population", "1,000 women of reproductive age", "100,000 live births", "10,000 deliveries"],
        ans: 2,
        exp: "MMR = (Maternal deaths / Live births) × 100,000. India MMR: 97 per 100,000 live births (SRS 2018-20). Sustainable Development Goal: MMR < 70 per 100,000 live births by 2030."
      },
      {
        q: "Which measure of central tendency is most affected by extreme values?",
        opts: ["Mode", "Median", "Mean", "Geometric mean"],
        ans: 2,
        exp: "Mean (arithmetic average) is most affected by extreme/outlier values. Median is resistant to outliers (divides data into two equal halves). Mode = most frequently occurring value."
      }
    ]
  },
  //------------------------------------------UNIT 9-----------------------------------------------//
  {
    id: 9,
    name: "Nutrition and Health",
    emoji: "🥕",
    color: "orange",
    questions: [
      {
        q: "Infant Mortality Rate (IMR) is defined as deaths per 1000:",
        opts: ["Total population per year", "Live births — deaths under 1 year", "Live births — deaths under 5 years", "Registered births"],
        ans: 1,
        exp: "IMR = (Deaths of infants <1 year / Live births in same year) × 1000. It is the most sensitive indicator of the health status of a community and quality of healthcare."
      },
      {
        q: "The Census of India is conducted every:",
        opts: ["5 years", "7 years", "10 years", "15 years"],
        ans: 2,
        exp: "India conducts a decennial (10-yearly) census since 1872. The last census was in 2011 (2021 census delayed due to COVID-19). Census provides demographic data on population size, age, sex, literacy, etc."
      },
      {
        q: "Total Fertility Rate (TFR) of 2.1 is considered as:",
        opts: ["High fertility rate", "Replacement level fertility", "Sub-replacement fertility", "Below poverty level indicator"],
        ans: 1,
        exp: "TFR of 2.1 = Replacement level fertility (each couple 'replaces' themselves). India's TFR target under NHP 2017 is 2.1 by 2025. Current India TFR ≈ 2.0 (NFHS-5, 2019-21)."
      },
      {
        q: "Maternal Mortality Ratio (MMR) is expressed as deaths per:",
        opts: ["1,000 total population", "1,000 women of reproductive age", "100,000 live births", "10,000 deliveries"],
        ans: 2,
        exp: "MMR = (Maternal deaths / Live births) × 100,000. India MMR: 97 per 100,000 live births (SRS 2018-20). Sustainable Development Goal: MMR < 70 per 100,000 live births by 2030."
      },
      {
        q: "Which measure of central tendency is most affected by extreme values?",
        opts: ["Mode", "Median", "Mean", "Geometric mean"],
        ans: 2,
        exp: "Mean (arithmetic average) is most affected by extreme/outlier values. Median is resistant to outliers (divides data into two equal halves). Mode = most frequently occurring value."
      }
    ]
  },
  //------------------------------------------UNIT 10-----------------------------------------------//
  {
    id: 10,
    name: "Social Sciences and Health",
    emoji: "◎",
    color: "pink",
    questions: [
      {
        q: "Infant Mortality Rate (IMR) is defined as deaths per 1000:",
        opts: ["Total population per year", "Live births — deaths under 1 year", "Live births — deaths under 5 years", "Registered births"],
        ans: 1,
        exp: "IMR = (Deaths of infants <1 year / Live births in same year) × 1000. It is the most sensitive indicator of the health status of a community and quality of healthcare."
      },
      {
        q: "The Census of India is conducted every:",
        opts: ["5 years", "7 years", "10 years", "15 years"],
        ans: 2,
        exp: "India conducts a decennial (10-yearly) census since 1872. The last census was in 2011 (2021 census delayed due to COVID-19). Census provides demographic data on population size, age, sex, literacy, etc."
      },
      {
        q: "Total Fertility Rate (TFR) of 2.1 is considered as:",
        opts: ["High fertility rate", "Replacement level fertility", "Sub-replacement fertility", "Below poverty level indicator"],
        ans: 1,
        exp: "TFR of 2.1 = Replacement level fertility (each couple 'replaces' themselves). India's TFR target under NHP 2017 is 2.1 by 2025. Current India TFR ≈ 2.0 (NFHS-5, 2019-21)."
      },
      {
        q: "Maternal Mortality Ratio (MMR) is expressed as deaths per:",
        opts: ["1,000 total population", "1,000 women of reproductive age", "100,000 live births", "10,000 deliveries"],
        ans: 2,
        exp: "MMR = (Maternal deaths / Live births) × 100,000. India MMR: 97 per 100,000 live births (SRS 2018-20). Sustainable Development Goal: MMR < 70 per 100,000 live births by 2030."
      },
      {
        q: "Which measure of central tendency is most affected by extreme values?",
        opts: ["Mode", "Median", "Mean", "Geometric mean"],
        ans: 2,
        exp: "Mean (arithmetic average) is most affected by extreme/outlier values. Median is resistant to outliers (divides data into two equal halves). Mode = most frequently occurring value."
      }
    ]
  },
  //------------------------------------------UNIT 11-----------------------------------------------//
  {
    id: 11,
    name: "Environment and Health",
    emoji: "🏡",
    color: "green",
    questions: [
      {
        q: "Infant Mortality Rate (IMR) is defined as deaths per 1000:",
        opts: ["Total population per year", "Live births — deaths under 1 year", "Live births — deaths under 5 years", "Registered births"],
        ans: 1,
        exp: "IMR = (Deaths of infants <1 year / Live births in same year) × 1000. It is the most sensitive indicator of the health status of a community and quality of healthcare."
      },
      {
        q: "The Census of India is conducted every:",
        opts: ["5 years", "7 years", "10 years", "15 years"],
        ans: 2,
        exp: "India conducts a decennial (10-yearly) census since 1872. The last census was in 2011 (2021 census delayed due to COVID-19). Census provides demographic data on population size, age, sex, literacy, etc."
      },
      {
        q: "Total Fertility Rate (TFR) of 2.1 is considered as:",
        opts: ["High fertility rate", "Replacement level fertility", "Sub-replacement fertility", "Below poverty level indicator"],
        ans: 1,
        exp: "TFR of 2.1 = Replacement level fertility (each couple 'replaces' themselves). India's TFR target under NHP 2017 is 2.1 by 2025. Current India TFR ≈ 2.0 (NFHS-5, 2019-21)."
      },
      {
        q: "Maternal Mortality Ratio (MMR) is expressed as deaths per:",
        opts: ["1,000 total population", "1,000 women of reproductive age", "100,000 live births", "10,000 deliveries"],
        ans: 2,
        exp: "MMR = (Maternal deaths / Live births) × 100,000. India MMR: 97 per 100,000 live births (SRS 2018-20). Sustainable Development Goal: MMR < 70 per 100,000 live births by 2030."
      },
      {
        q: "Which measure of central tendency is most affected by extreme values?",
        opts: ["Mode", "Median", "Mean", "Geometric mean"],
        ans: 2,
        exp: "Mean (arithmetic average) is most affected by extreme/outlier values. Median is resistant to outliers (divides data into two equal halves). Mode = most frequently occurring value."
      }
    ]
  },
  //------------------------------------------UNIT 12-----------------------------------------------//
  {
    id: 12,
    name: "Biomedical Waste Management, Disaster Management, Occupational Health, Genetics and Health, Mental Health",
    emoji: "♻️",
    color: "red",
    questions: [
      {
        q: "Infant Mortality Rate (IMR) is defined as deaths per 1000:",
        opts: ["Total population per year", "Live births — deaths under 1 year", "Live births — deaths under 5 years", "Registered births"],
        ans: 1,
        exp: "IMR = (Deaths of infants <1 year / Live births in same year) × 1000. It is the most sensitive indicator of the health status of a community and quality of healthcare."
      },
      {
        q: "The Census of India is conducted every:",
        opts: ["5 years", "7 years", "10 years", "15 years"],
        ans: 2,
        exp: "India conducts a decennial (10-yearly) census since 1872. The last census was in 2011 (2021 census delayed due to COVID-19). Census provides demographic data on population size, age, sex, literacy, etc."
      },
      {
        q: "Total Fertility Rate (TFR) of 2.1 is considered as:",
        opts: ["High fertility rate", "Replacement level fertility", "Sub-replacement fertility", "Below poverty level indicator"],
        ans: 1,
        exp: "TFR of 2.1 = Replacement level fertility (each couple 'replaces' themselves). India's TFR target under NHP 2017 is 2.1 by 2025. Current India TFR ≈ 2.0 (NFHS-5, 2019-21)."
      },
      {
        q: "Maternal Mortality Ratio (MMR) is expressed as deaths per:",
        opts: ["1,000 total population", "1,000 women of reproductive age", "100,000 live births", "10,000 deliveries"],
        ans: 2,
        exp: "MMR = (Maternal deaths / Live births) × 100,000. India MMR: 97 per 100,000 live births (SRS 2018-20). Sustainable Development Goal: MMR < 70 per 100,000 live births by 2030."
      },
      {
        q: "Which measure of central tendency is most affected by extreme values?",
        opts: ["Mode", "Median", "Mean", "Geometric mean"],
        ans: 2,
        exp: "Mean (arithmetic average) is most affected by extreme/outlier values. Median is resistant to outliers (divides data into two equal halves). Mode = most frequently occurring value."
      }
    ]
  },
  //------------------------------------------UNIT 13-----------------------------------------------//
  {
    id: 13,
    name: "Health Education and Communication",
    emoji: "📚",
    color: "neon",
    questions: [
      {
        q: "Infant Mortality Rate (IMR) is defined as deaths per 1000:",
        opts: ["Total population per year", "Live births — deaths under 1 year", "Live births — deaths under 5 years", "Registered births"],
        ans: 1,
        exp: "IMR = (Deaths of infants <1 year / Live births in same year) × 1000. It is the most sensitive indicator of the health status of a community and quality of healthcare."
      },
      {
        q: "The Census of India is conducted every:",
        opts: ["5 years", "7 years", "10 years", "15 years"],
        ans: 2,
        exp: "India conducts a decennial (10-yearly) census since 1872. The last census was in 2011 (2021 census delayed due to COVID-19). Census provides demographic data on population size, age, sex, literacy, etc."
      },
      {
        q: "Total Fertility Rate (TFR) of 2.1 is considered as:",
        opts: ["High fertility rate", "Replacement level fertility", "Sub-replacement fertility", "Below poverty level indicator"],
        ans: 1,
        exp: "TFR of 2.1 = Replacement level fertility (each couple 'replaces' themselves). India's TFR target under NHP 2017 is 2.1 by 2025. Current India TFR ≈ 2.0 (NFHS-5, 2019-21)."
      },
      {
        q: "Maternal Mortality Ratio (MMR) is expressed as deaths per:",
        opts: ["1,000 total population", "1,000 women of reproductive age", "100,000 live births", "10,000 deliveries"],
        ans: 2,
        exp: "MMR = (Maternal deaths / Live births) × 100,000. India MMR: 97 per 100,000 live births (SRS 2018-20). Sustainable Development Goal: MMR < 70 per 100,000 live births by 2030."
      },
      {
        q: "Which measure of central tendency is most affected by extreme values?",
        opts: ["Mode", "Median", "Mean", "Geometric mean"],
        ans: 2,
        exp: "Mean (arithmetic average) is most affected by extreme/outlier values. Median is resistant to outliers (divides data into two equal halves). Mode = most frequently occurring value."
      }
    ]
  },
  //------------------------------------------UNIT 14-----------------------------------------------//
  {
    id: 14,
    name: "Health Care in India, Health Planning and Management",
    emoji: "H",
    color: "orange",
    questions: [
      {
        q: "Infant Mortality Rate (IMR) is defined as deaths per 1000:",
        opts: ["Total population per year", "Live births — deaths under 1 year", "Live births — deaths under 5 years", "Registered births"],
        ans: 1,
        exp: "IMR = (Deaths of infants <1 year / Live births in same year) × 1000. It is the most sensitive indicator of the health status of a community and quality of healthcare."
      },
      {
        q: "The Census of India is conducted every:",
        opts: ["5 years", "7 years", "10 years", "15 years"],
        ans: 2,
        exp: "India conducts a decennial (10-yearly) census since 1872. The last census was in 2011 (2021 census delayed due to COVID-19). Census provides demographic data on population size, age, sex, literacy, etc."
      },
      {
        q: "Total Fertility Rate (TFR) of 2.1 is considered as:",
        opts: ["High fertility rate", "Replacement level fertility", "Sub-replacement fertility", "Below poverty level indicator"],
        ans: 1,
        exp: "TFR of 2.1 = Replacement level fertility (each couple 'replaces' themselves). India's TFR target under NHP 2017 is 2.1 by 2025. Current India TFR ≈ 2.0 (NFHS-5, 2019-21)."
      },
      {
        q: "Maternal Mortality Ratio (MMR) is expressed as deaths per:",
        opts: ["1,000 total population", "1,000 women of reproductive age", "100,000 live births", "10,000 deliveries"],
        ans: 2,
        exp: "MMR = (Maternal deaths / Live births) × 100,000. India MMR: 97 per 100,000 live births (SRS 2018-20). Sustainable Development Goal: MMR < 70 per 100,000 live births by 2030."
      },
      {
        q: "Which measure of central tendency is most affected by extreme values?",
        opts: ["Mode", "Median", "Mean", "Geometric mean"],
        ans: 2,
        exp: "Mean (arithmetic average) is most affected by extreme/outlier values. Median is resistant to outliers (divides data into two equal halves). Mode = most frequently occurring value."
      }
    ]
  },
  //------------------------------------------UNIT 15-----------------------------------------------//
  {
    id: 15,
    name: "International Health",
    emoji: "🌎",
    color: "orange",
    questions: [
      {
        q: "Infant Mortality Rate (IMR) is defined as deaths per 1000:",
        opts: ["Total population per year", "Live births — deaths under 1 year", "Live births — deaths under 5 years", "Registered births"],
        ans: 1,
        exp: "IMR = (Deaths of infants <1 year / Live births in same year) × 1000. It is the most sensitive indicator of the health status of a community and quality of healthcare."
      },
      {
        q: "The Census of India is conducted every:",
        opts: ["5 years", "7 years", "10 years", "15 years"],
        ans: 2,
        exp: "India conducts a decennial (10-yearly) census since 1872. The last census was in 2011 (2021 census delayed due to COVID-19). Census provides demographic data on population size, age, sex, literacy, etc."
      },
      {
        q: "Total Fertility Rate (TFR) of 2.1 is considered as:",
        opts: ["High fertility rate", "Replacement level fertility", "Sub-replacement fertility", "Below poverty level indicator"],
        ans: 1,
        exp: "TFR of 2.1 = Replacement level fertility (each couple 'replaces' themselves). India's TFR target under NHP 2017 is 2.1 by 2025. Current India TFR ≈ 2.0 (NFHS-5, 2019-21)."
      },
      {
        q: "Maternal Mortality Ratio (MMR) is expressed as deaths per:",
        opts: ["1,000 total population", "1,000 women of reproductive age", "100,000 live births", "10,000 deliveries"],
        ans: 2,
        exp: "MMR = (Maternal deaths / Live births) × 100,000. India MMR: 97 per 100,000 live births (SRS 2018-20). Sustainable Development Goal: MMR < 70 per 100,000 live births by 2030."
      },
      {
        q: "Which measure of central tendency is most affected by extreme values?",
        opts: ["Mode", "Median", "Mean", "Geometric mean"],
        ans: 2,
        exp: "Mean (arithmetic average) is most affected by extreme/outlier values. Median is resistant to outliers (divides data into two equal halves). Mode = most frequently occurring value."
      }
    ]
  },
  //------------------------------------------UNIT 16-----------------------------------------------//
  {
    id: 16,
    name: "Biostatistics",
    emoji: "📈",
    color: "pale",
    questions: [
      {
        q: "Infant Mortality Rate (IMR) is defined as deaths per 1000:",
        opts: ["Total population per year", "Live births — deaths under 1 year", "Live births — deaths under 5 years", "Registered births"],
        ans: 1,
        exp: "IMR = (Deaths of infants <1 year / Live births in same year) × 1000. It is the most sensitive indicator of the health status of a community and quality of healthcare."
      },
      {
        q: "The Census of India is conducted every:",
        opts: ["5 years", "7 years", "10 years", "15 years"],
        ans: 2,
        exp: "India conducts a decennial (10-yearly) census since 1872. The last census was in 2011 (2021 census delayed due to COVID-19). Census provides demographic data on population size, age, sex, literacy, etc."
      },
      {
        q: "Total Fertility Rate (TFR) of 2.1 is considered as:",
        opts: ["High fertility rate", "Replacement level fertility", "Sub-replacement fertility", "Below poverty level indicator"],
        ans: 1,
        exp: "TFR of 2.1 = Replacement level fertility (each couple 'replaces' themselves). India's TFR target under NHP 2017 is 2.1 by 2025. Current India TFR ≈ 2.0 (NFHS-5, 2019-21)."
      },
      {
        q: "Maternal Mortality Ratio (MMR) is expressed as deaths per:",
        opts: ["1,000 total population", "1,000 women of reproductive age", "100,000 live births", "10,000 deliveries"],
        ans: 2,
        exp: "MMR = (Maternal deaths / Live births) × 100,000. India MMR: 97 per 100,000 live births (SRS 2018-20). Sustainable Development Goal: MMR < 70 per 100,000 live births by 2030."
      },
      {
        q: "Which measure of central tendency is most affected by extreme values?",
        opts: ["Mode", "Median", "Mean", "Geometric mean"],
        ans: 2,
        exp: "Mean (arithmetic average) is most affected by extreme/outlier values. Median is resistant to outliers (divides data into two equal halves). Mode = most frequently occurring value."
      }
    ]
  },
      //------------------------------------------miscellaneous-----------------------------------------------//
  {
    id: 17,
    name: "miscellaneous",
    emoji: "🤯",
    color: "navy",
    questions: [
      {
        q: "Revised National Tuberculosis Control Programme (RNTCP) uses which treatment strategy?",
        opts: ["HAART", "DOTS (Directly Observed Treatment Short-course)", "SSPE treatment", "EMTCT"],
        ans: 1,
        exp: "RNTCP (now National TB Elimination Programme – NTEP) uses DOTS — Directly Observed Treatment Short-course. India aims to eliminate TB by 2025 (5 years ahead of SDG 2030 target)."
      },
      {
        q: "Under ASHA program, the cash incentive for institutional delivery (JSY) in rural low-performing states is:",
        opts: ["₹600", "₹700", "₹1400", "₹500"],
        ans: 2,
        exp: "Janani Suraksha Yojana (JSY): Cash assistance for rural BPL women in LPS (Low Performing States) = ₹1400 (mother) + ₹600 (ASHA). In HPS = ₹700. Urban BPL = ₹1000 (LPS), ₹600 (HPS)."
      },
      {
        q: "India's National Health Policy was last revised in:",
        opts: ["2002", "2012", "2017", "2020"],
        ans: 2,
        exp: "India's National Health Policy 2017 (NHP 2017) replaced NHP 2002. Key targets: TFR 2.1, IMR <28, MMR <100, Life expectancy 70 years by 2025. Earlier policies: 1983, 2002, 2017."
      },
      {
        q: "POSHAN Abhiyaan (National Nutrition Mission) aims to reduce stunting, undernutrition, anemia and low birth weight by what % per year?",
        opts: ["1%", "2%", "3%", "5%"],
        ans: 1,
        exp: "POSHAN Abhiyaan (2018) targets: Reduce stunting, undernutrition, anemia (children/women) and low birth weight each by 2% per year. Mission Poshan 2.0 converges ICDS, PMMVY and other nutrition schemes."
      },
      {
        q: "Under NHM, VHND (Village Health Nutrition Day) is held:",
        opts: ["Weekly", "Fortnightly (twice monthly)", "Monthly", "Quarterly"],
        ans: 2,
        exp: "VHND is held once a month at the sub-centre/Anganwadi level. It is a platform for convergence of health, nutrition and WASH services. ASHA, ANM, and AWW together organize VHND."
      }
    ]
  }
];
