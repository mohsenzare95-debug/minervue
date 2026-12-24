import type { Note, NotePage } from "@/shared/types/note";

// Page helpers keep the data structure consistent with the NotePage union.
// Each fillBlank page contains one interactive answer field. The prompt itself
// deliberately contains no literal underscore placeholders.
let pageNumber = 0;

const notePage = (label: string, text: string): NotePage => ({
  id: `retina_4_${++pageNumber}`,
  type: "note",
  label,
  text,
});

const fillBlankPage = (
  label: string,
  text: string,
  answer: string
): NotePage => ({
  id: `retina_4_${++pageNumber}`,
  type: "fillBlank",
  label,
  text,
  answer,
});

const mcqPage = (
  label: string,
  question: string,
  options: string[],
  correctAnswer: number,
  explanation: string
): NotePage => ({
  id: `retina_4_${++pageNumber}`,
  type: "mcq",
  label,
  question,
  options,
  correctAnswer,
  explanation,
});

export const amdCnv: Note = {
  key: "amd-cnv",
  title: "AMD and CNV",
  chapter: 4,
  sections: [
    {
      slug: "age-related-changes-and-risk-factors",
      title: "Age-Related Macular Changes and AMD Risk Factors",
      description: "Physiologic aging changes in the macula and risk factors for AMD.",
      pages: [
        notePage(
          "Age-related changes",
          `## Natural Age-Related Changes in the Macula

- Reduced photoreceptor density, with **rods affected more than cones**.
- Loss of melanin granules, formation of lipofuscin granules, and accumulation of residual bodies.
- **Basal laminar deposits:** widely spaced extracellular collagen fibers located between the plasma membrane and the RPE basement membrane.
- **Basal linear deposits:** lipoprotein particles located between the RPE basement membrane and the inner collagenous layer of Bruch's membrane; they resemble soft drusen.
- Progressive thinning of the choriocapillaris.`
        ),
        fillBlankPage(
          "Basal laminar deposits",
          "Between which two structures are basal laminar deposits located?",
          "Between the plasma membrane and the RPE basement membrane."
        ),
        fillBlankPage(
          "Basal linear deposits",
          "Between which two structures are basal linear deposits located?",
          "Between the RPE basement membrane and the inner collagenous layer of Bruch's membrane."
        ),
        notePage(
          "Risk factors",
          `## Risk Factors for AMD

- **Age** — the most important risk factor.
- Positive family history.
- Light-colored iris.
- Hypertension.
- Cardiovascular disease.
- A high waist-to-hip ratio in men.

**Refractive error:** hyperopia is a risk factor for AMD.`
        ),
        fillBlankPage(
          "Refractive error",
          "Which refractive error is a risk factor for AMD?",
          "Hyperopia."
        ),
      ],
    },
    {
      slug: "drusen",
      title: "Drusen",
      description: "Drusen morphology, size classification, clinical significance, and angiographic features.",
      pages: [
        notePage(
          "Drusen: definition and clinical context",
          `## Drusen

Drusen represent an abnormal increase in the thickness of the inner layer of Bruch's membrane. This thickening separates the RPE from Bruch's membrane. According to their size, drusen are classified as **small, intermediate, or large**. Drusen with a diameter greater than **350 µm** are termed **drusenoid pigment epithelial detachments (drusenoid PEDs)**.

**Clinical commentary**

Although most patients with AMD have drusen on examination, drusen are not required for the diagnosis of AMD, and AMD is not the only cause of drusen. For example, the textbook indicates that some stages of AMD may show pigmentary changes alone. Drusen have also been described in other conditions, including macular dystrophies and choroidal nevi.

The diameter of retinal veins at the optic disc margin is approximately **125 µm**. Comparing drusen size with this reference can help estimate their size during clinical examination.`
        ),
        notePage(
          "Drusen size classification",
          `## Size-Based Classification of Drusen

| Type | Diameter | Comparison with retinal vein width |
|---|---:|---|
| Small | **< 63 µm** | Less than half the vein width |
| Intermediate | **63–124 µm** | Between half and the full vein width |
| Large | **125–350 µm** | Greater than the full vein width |

A less commonly used classification is based on the appearance of the borders:

- **Hard drusen:** well-defined borders.
- **Soft drusen:** poorly defined borders.
- **Confluent drusen:** multiple drusen that merge together and have indistinct borders.

The histologic features of hard and soft drusen are not identical. Soft drusen are associated with diffuse thickening of Bruch's membrane, whereas hard drusen show focal lipidization and hyalinization at the RPE–Bruch's membrane interface.

On microscopic examination, drusen contain both **basal linear** and **basal laminar** components.`
        ),
        notePage(
          "Symptoms and Bruch's membrane",
          `Drusen alone may cause symptoms, even in the absence of CNV or geographic atrophy, through their effects on photoreceptors. Possible symptoms include:

- Reduced visual acuity.
- Reduced contrast sensitivity.
- Reduced color vision.
- Impaired dark adaptation.

In AMD, the thickness of Bruch's membrane **increases**.`
        ),
        fillBlankPage(
          "Bruch's membrane",
          "In AMD, what happens to the thickness of Bruch's membrane?",
          "It increases."
        ),
        notePage(
          "Fluorescein angiography of drusen",
          `## Fluorescein Angiography

- **Small drusen:** early hyperfluorescence due to a window defect.
- **Large drusen, confluent drusen, and drusenoid PEDs:** fluorescein pooling in the sub-RPE space, followed by late staining.`
        ),
        notePage(
          "Conditions associated with drusenoid lesions",
          `Some conditions associated with drusenoid lesions include:

- Malattia leventinese.
- Cuticular drusen.
- Alport syndrome.
- Membranoproliferative glomerulonephritis type II (MPGN-II).
- Atypical hemolytic uremic syndrome (aHUS).

(See Chapter 12.)`
        ),
      ],
    },
    {
      slug: "clinical-classification-and-areds-supplementation",
      title: "Clinical Classification of AMD and AREDS Supplementation",
      description: "AREDS categories and indications for AREDS2 supplementation.",
      pages: [
        notePage(
          "AREDS clinical categories",
          `## Clinical Classification of AMD

### AMD Severity According to the AREDS Study

| Category | Findings (at least one of the following) |
|---|---|
| **1** | Limited small drusen |
| **2 — Early** | Multiple small drusen or a limited number of intermediate drusen (**< 10**) |
| **3 — Intermediate** | Non-subfoveal geographic atrophy, numerous intermediate drusen, or at least one large druse |
| **4 — Advanced** | Subfoveal geographic atrophy or macular CNV |

**GA:** geographic atrophy.`
        ),
        notePage(
          "AREDS2 supplementation",
          `AREDS2 supplementation is recommended for patients with **category 3 AMD** and for patients with **unilateral category 4 AMD**.

**Commentary**

Based on the textbook and several previous examination questions, supplementation in patients with bilateral advanced AMD appears to be of no benefit because the damage is irreversible.`
        ),
        mcqPage(
          "AREDS2 indication",
          "For which of the following patients would you NOT recommend AREDS supplementation?",
          [
            "Multiple macular drusen measuring 50 µm.",
            "A single druse measuring 150 µm.",
            "Geographic atrophy located 500 µm from the fovea.",
            "Macular CNV in one eye.",
          ],
          0,
          `**Correct answer: A.**

- **A:** Category 2.
- **B and C:** Category 3.
- **D:** Category 4.

Supplementation is recommended for categories 3 and 4.`
        ),
      ],
    },
    {
      slug: "reticular-pseudodrusen",
      title: "Reticular Pseudodrusen",
      description: "Subretinal drusenoid deposits, their composition, imaging, and clinical associations.",
      pages: [
        notePage(
          "Definition and composition",
          `## Reticular Pseudodrusen (Subretinal Drusenoid Deposits)

These deposits are called **pseudodrusen** because they resemble drusen in appearance, but their location is different: they are **subretinal**, at the apical surface of the RPE. On clinical examination, they produce a reticular, retina-like pattern.

Pseudodrusen share some features with conventional drusen but also have important differences:

- Their protein components are shared: apolipoprotein E, complement factor H, and vitronectin.
- Their lipid composition is different.
- Shed disc remnants are absent in pseudodrusen.`
        ),
        fillBlankPage(
          "Pseudodrusen composition",
          "How does the protein and lipid composition of pseudodrusen compare with that of conventional drusen?",
          "The protein components are similar, whereas the lipid composition is different."
        ),
        notePage(
          "Distribution and imaging",
          `Pseudodrusen are more commonly seen in the **superior macula** and are associated with both **geographic atrophy and CNV**.

**Diagnostic modalities:**

- OCT.
- Fundus autofluorescence (FAF).
- Near-infrared imaging.

Pseudodrusen are more readily identified on FAF and near-infrared imaging than on clinical examination.

**OCT appearance**

Particularly in advanced stages, pseudodrusen usually have a sharp, pointed peak. Photoreceptors are disrupted over the peak, and the deposit may even exert pressure on the outer nuclear layer (ONL). In contrast, conventional drusen have a more rounded or curved peak.`
        ),
        mcqPage(
          "Reticular pseudodrusen",
          "Which statement about reticular pseudodrusen is correct?",
          [
            "They are usually located in the inferior macula.",
            "Their protein composition is similar to that of conventional drusen.",
            "They carry only a low risk of CNV.",
            "They form because of the accumulation of shed disc remnants above the RPE.",
          ],
          1,
          `**Correct answer: B.**

- **A:** Pseudodrusen are more commonly located in the superior macula.
- **B:** Pseudodrusen have protein components similar to those of conventional drusen, but their lipid composition differs.
- **C:** The risks of geographic atrophy and CNV are increased in patients with pseudodrusen.
- **D:** Pseudodrusen are located above the RPE but do not contain shed disc remnants.`
        ),
      ],
    },
    {
      slug: "geographic-atrophy-and-outer-retinal-tubulation",
      title: "Geographic Atrophy and Outer Retinal Tubulation",
      description: "GA definition, foveal involvement, pegcetacoplan, and OCT recognition of ORT.",
      pages: [
        notePage(
          "Geographic atrophy",
          `## Geographic Atrophy (GA)

In the BCSC, GA is defined as an area of depigmentation or pigment mottling with a diameter greater than **175 µm**. A more commonly used definition focuses not simply on the extent of atrophy, but on its depth: simultaneous atrophy of the **outer retina, RPE, and choriocapillaris**.

Many patients retain an intact fovea until the late stages of the disease, allowing visual acuity to remain relatively good. This is also reflected in the AREDS classification:

- **Extrafoveal GA:** category 3.
- **Foveal GA:** category 4.

**Pegcetacoplan** is an anti-complement agent used to treat GA. Reported adverse effects include uveitis and occlusive vasculitis. (See Chapter 14.)`
        ),
        notePage(
          "Outer retinal tubulation",
          `## Outer Retinal Tubulation (ORT)

ORT represents the rearrangement of damaged photoreceptors in patients with AMD.

Recognizing ORT is important because it must be distinguished from fluid-filled cysts:

- **ORT does not require therapeutic intervention.**
- **Intraretinal cysts require treatment.**

On OCT, ORT has a **hyperreflective wall** and is located in the **outer nuclear layer (ONL)**. This appearance is not seen in intraretinal cysts.

The nuclei of retinal photoreceptors are located in the ONL.`
        ),
      ],
    },
    {
      slug: "adult-onset-foveomacular-vitelliform-dystrophy",
      title: "Adult-Onset Foveomacular Vitelliform Dystrophy",
      description: "Clinical findings, multimodal imaging, prognosis, and differentiation from CNV.",
      pages: [
        notePage(
          "Clinical features and inheritance",
          `## Adult-Onset Foveomacular Vitelliform Dystrophy (AOFVD)

AOFVD is an important differential diagnosis of AMD. Several disorders may present with vitelliform, yolk-like macular lesions. AOFVD is one of these conditions and involves the RPE. Its characteristic features help distinguish it from other causes.

### Clinical features

- Onset in the **4th–6th decades** of life (adult onset).
- Round or oval subfoveal vitelliform lesions with a central pigmented spot.
- May be unilateral or bilateral.
- Lesion size: approximately **one-third of a disc diameter**.
- Patients may be asymptomatic or report mild visual loss or metamorphopsia.

### Inheritance

AOFVD may be inherited in an autosomal dominant pattern due to a mutation in the **PRPH2** gene.`
        ),
        notePage(
          "OCT and fluorescein angiography",
          `### OCT

- A dome-shaped, hyperreflective subfoveal lesion located between the RPE and the photoreceptors.
- May be accompanied by subretinal fluid.
- Increased choroidal thickness.

### Fluorescein angiography

- Early blockage due to the vitelliform material.
- Late staining.`
        ),
        notePage(
          "Differentiation from type II CNV",
          `**Commentary: role of fluorescein angiography**

FA in AOFVD helps distinguish it from **type II CNV**, which is also located in the subretinal space. In type II CNV, early hyperfluorescence is followed by late leakage.

The presence of leakage — early hyperfluorescence with progressive increase in intensity and size — therefore favors CNV.

### Vitelliform exudative macular detachment

AOFVD may cause macular detachment even in the absence of CNV. This is termed **vitelliform exudative macular detachment**.

According to the source text, the proposed cause is multiple basal laminar drusen, which produce a mechanical separation. On OCT, this appears as a hyporeflective space, despite the absence of CNV. The easiest way to rule out CNV in these patients is to request **FA or OCTA**.

Subretinal fluid in AOFVD, when it occurs without CNV, does **not** respond to anti-VEGF therapy.`
        ),
        notePage(
          "FAF and prognosis",
          `### Fundus Autofluorescence

- Reduced central autofluorescence corresponding to the vitelliform lesion.
- Increased autofluorescence around the lesion.

### Prognosis

Like other causes of macular vitelliform lesions, AOFVD changes in appearance over time. The vitelliform lesion breaks up and leaves atrophy behind. Nevertheless, despite the dramatic funduscopic appearance, patients often retain good visual acuity. At least one eye maintains good visual acuity throughout life in many patients.`
        ),
        notePage(
          "Other non-neovascular AMD differentials",
          `Other differential diagnoses of **non-neovascular AMD** include:

- Central serous chorioretinopathy (CSCR).
- Pattern dystrophy.
- Drug toxicity, including **deferoxamine** or **hydroxychloroquine** toxicity.`
        ),
      ],
    },
    {
      slug: "areds-prognostic-score",
      title: "AREDS Prognostic Score",
      description: "Bilateral risk-factor scoring and 5- and 10-year risks of advanced AMD.",
      pages: [
        notePage(
          "AREDS prognostic factors",
          `## Prognostic Factors

The AREDS study identified five important factors for predicting progression to advanced AMD (**CNV or foveal GA**). A score based on these factors can be used to estimate the 5-year and 10-year risk of advanced AMD.

The factors are assessed across **both eyes together** to obtain a total score from **0 to 4**. However, the final risk percentage is interpreted **for each eye separately**.

### Step 1 — Calculate the score

| Factor | Score |
|---|---:|
| At least one large druse | 1 |
| Pigment abnormality | 1 |
| Bilateral intermediate drusen without large drusen | 1 |
| Neovascular AMD | 2 |`
        ),
        notePage(
          "Five- and ten-year risk table",
          `### Step 2 — Read the 5-year and 10-year risk of advanced AMD for each eye

| Score | 5-year risk | 10-year risk |
|---:|---:|---:|
| 0 | 0.5% | 1% |
| 1 | 3% | 7% |
| 2 | 12% | 22% |
| 3 | 25% | 50% |
| 4 | 50% | 67% |

**Commentary**

In the AREDS study, GA in one eye was not included as a predictive factor for the development of advanced AMD in the fellow eye.

Pigment abnormality occurs as a result of RPE changes and migration toward the retinal surface. Its prognostic importance is repeatedly emphasized.`
        ),
        mcqPage(
          "AREDS risk calculation",
          "A patient with AMD has CNV in one eye and multiple large drusen, without geographic atrophy or CNV, in the fellow eye. What is the 10-year risk that the better eye will progress to advanced AMD?",
          ["12%", "25%", "50%", "67%"],
          2,
          `**Correct answer: C (50%).**

**Step 1:** Add the risk factors from both eyes. CNV in one eye contributes 2 points, and large drusen in the fellow eye contribute 1 point. The total score is therefore **3**.

**Step 2:** Read the 5-year and 10-year risks for each eye separately. The worse eye already has advanced AMD. For the better eye, a score of 3 corresponds to a **25% 5-year risk** and a **50% 10-year risk**.`
        ),
      ],
    },
    {
      slug: "micronutrients-and-lifestyle",
      title: "Micronutrients and Lifestyle in AMD",
      description: "AREDS formulations, lifestyle recommendations, and depression screening.",
      pages: [
        notePage(
          "AREDS and AREDS2 formulations",
          `## Micronutrients in AMD

The two important studies, **AREDS** and **AREDS2**, showed that patients with category 3 AMD and those with unilateral category 4 AMD benefit from mineral and micronutrient supplementation.

The differences between the two formulations are important. A major advantage of AREDS2 was replacement of beta-carotene with the xanthophylls **lutein and zeaxanthin**, which is particularly important for reducing the risk of lung cancer in smokers.

| Formulation | Components |
|---|---|
| **AREDS** | Vitamin C (500 mg), vitamin E (400 IU), beta-carotene (15 mg), zinc oxide (80 mg), and copper oxide (2 mg) |
| **AREDS2** | Vitamin C (500 mg), vitamin E (400 IU), lutein (10 mg), zeaxanthin (2 mg), zinc (80 mg), and copper (2 mg) |`
        ),
        notePage(
          "Lifestyle recommendations",
          `## Lifestyle Recommendations Related to AMD

### Factors with evidence of association

- Smoking.
- Weight reduction.
- Reduction of blood pressure.

### Controversial factors

- Cataract surgery.
- UVA or UVB exposure.
- Blue light from electronic devices.`
        ),
        mcqPage(
          "Lifestyle and AMD",
          "A 73-year-old man who smokes and has hypertension presents with multiple macular drusen measuring 50 µm. Which of the following recommendations has a proven benefit for his AMD?",
          [
            "Zinc supplementation.",
            "Blood pressure control.",
            "Sunglasses.",
            "Beta-carotene supplementation.",
          ],
          1,
          `**Correct answer: B.**

- **A:** The patient has multiple small drusen (**< 63 µm**) and therefore belongs to category 2. He does not benefit from AREDS supplementation.
- **C:** UV radiation has no established definitive effect on AMD progression.
- **D:** Beta-carotene should be avoided in smokers because of the increased risk of lung cancer.`
        ),
        notePage(
          "Depression screening",
          `All patients with AMD are recommended to undergo screening for depression, because approximately **one-third** experience some degree of depression. (General point.)`
        ),
      ],
    },
    {
      slug: "amd-screening-tools",
      title: "AMD Screening Tools",
      description: "Amsler grid and hyperacuity-based screening tests.",
      pages: [
        notePage(
          "Amsler grid and hyperacuity",
          `## AMD Screening Tools

### Amsler Grid

The Amsler grid assesses visual distortion caused by structural changes within the central **10 degrees** of the retina. It is useful for detecting early stages of **exudative AMD**.

### Hyperacuity Tests

Several types of hyperacuity tests are available; three are mentioned in the textbook. All are designed to detect geometric changes in the morphology of the outer retina:

- **Vernier acuity:** the ability to detect misalignment of lines.
- **Preferential hyperacuity perimetry (PHP):** has high sensitivity (**82%**) and specificity (**88%**) for early detection of macular CNV.
- **Shape discrimination hyperacuity.**`
        ),
      ],
    },
    {
      slug: "anatomic-classification-of-mnv",
      title: "Anatomic Classification of Macular Neovascularization",
      description: "Type 1, type 2, type 3 MNV, and minimally classic lesions.",
      pages: [
        notePage(
          "MNV classification table",
          `## Anatomic Classification of Macular Neovascularization

| Type | Name on FA | Vascular origin | Anatomic location | Clinical examination | Fluorescein angiography |
|---|---|---|---|---|---|
| **1** | Occult | Choriocapillaris | **Sub-RPE space**, between Bruch's membrane and the RPE | — | More diffuse hyperfluorescence than type 2, appearing as either (1) a fibrovascular PED or vascularized serous PED, or (2) late leakage of undetermined source |
| **2** | Classic | Choriocapillaris | **Subretinal space**, between the RPE and neurosensory retina | — | Hyperfluorescence with a well-defined, bright lacy border, followed by late leakage |
| **3** | Retinal angiomatous proliferation (RAP) | **DCP** | Intraretinal | A red hemorrhagic dot with exudates or SRF | Focal hot spot with late CME or a PED showing a pooling pattern |
| **1 + 2** | Minimally classic CNV | — | — | — | A hyperfluorescent lesion with surrounding stippled hyperfluorescence; both areas show late leakage |`
        ),
        fillBlankPage(
          "RAP vascular origin",
          "What is the vascular origin of retinal angiomatous proliferation (RAP)?",
          "The deep capillary plexus (DCP)."
        ),
        fillBlankPage(
          "Type 1 MNV",
          "Type 1 CNV corresponds to which angiographic term, and in which anatomic space does it develop?",
          "Occult CNV; it develops in the sub-RPE space."
        ),
        fillBlankPage(
          "Type 2 MNV",
          "Type 2 CNV corresponds to which angiographic term?",
          "Classic CNV; it is located in the subretinal space."
        ),
        mcqPage(
          "RAP clinical and angiographic findings",
          "A patient has several red dots and exudates in the macula. OCT shows cystoid changes and a PED. Fluorescein angiography demonstrates a focal hot spot, followed in the late phases by a petaloid pattern and pooling beneath the RPE. Which diagnosis is most likely?",
          [
            "Type I CNV.",
            "Type II CNV.",
            "Type III CNV.",
            "Polypoidal choroidal vasculopathy (PCV).",
          ],
          2,
          `**Correct answer: C.**

This is the description of **RAP**, which is also summarized in the table above and has appeared repeatedly in examination questions. The description of a “red hemorrhagic dot” on clinical examination is particularly characteristic.

A potentially clearer description for the textbook would be that type 1 and type 2 CNV produce **subretinal hemorrhages**, whereas type 3 CNV produces **intraretinal hemorrhages**.`
        ),
      ],
    },
    {
      slug: "nonexudative-neovascular-amd",
      title: "Nonexudative Neovascular AMD",
      description: "Definition, prevalence, imaging, and the uncertain relationship with GA.",
      pages: [
        notePage(
          "Definition and diagnosis",
          `## Nonexudative Neovascular AMD

This term describes the presence of CNV **without SRF, IRF, or hemorrhage**.

It is found in **14%** of eyes with category 3 or 4 AMD. Of these eyes, **21%** will convert to exudative AMD within one year.

### Diagnosis

- ICGA.
- OCTA.
- OCT, although it is less reliable than the preceding modalities.

### OCT finding

The **double-layer sign** appears as a low-lying, irregular PED. It should be distinguished from confluent drusen or a drusenoid PED.`
        ),
        notePage(
          "Relationship with geographic atrophy",
          `**Commentary**

The textbook does not make a definitive statement about the relationship between nonexudative MNV and GA. One sentence suggests that an association is possible, while the following sentence raises the hypothesis that nonexudative MNV may provide some protection against the development of GA.`
        ),
      ],
    },
    {
      slug: "pigment-epithelial-detachments",
      title: "Pigment Epithelial Detachments",
      description: "Fibrovascular and serous PED features and characteristic OCT signs.",
      pages: [
        notePage(
          "PED types and imaging features",
          `## Types of PED

The textbook does not provide a particularly clear classification of PEDs. The accompanying images may help review the three principal clinical scenarios.

### OCT and FA Features of Fibrovascular and Serous PED

| PED type | OCT | Fluorescein angiography |
|---|---|---|
| **Fibrovascular PED** | Lacy or polypoid hyperreflectivity, with or without evidence of traction | Progressive leakage and stippled hyperfluorescence |
| **Serous PED** | Dome-shaped elevation with hollow internal reflectivity, without SRF or IRF | Homogeneous ground-glass pattern |`
        ),
        notePage(
          "Onion sign",
          `### Onion Sign

Chronic fibrovascular PEDs may develop a layered appearance due to gradual deposition of cholesterol beneath the RPE. This onion-like appearance is called the **onion sign**.`
        ),
        notePage(
          "Subretinal hyperreflective material",
          `### Subretinal Hyperreflective Material (SHRM)

SHRM is a mixture of blood, fluid, and fibrin, together with the vascular complex, located between the retina and the RPE. Its heterogeneous composition makes it highly reflective on OCT.

SHRM is associated with a markedly poor visual prognosis.`
        ),
        notePage(
          "Bridge or arch-shaped serous PED",
          `### Bridge/Arch-Shaped Serous PED

This appearance represents fibrotic changes within a serous PED after anti-VEGF treatment. Like SHRM, it is associated with a reduced visual prognosis.`
        ),
      ],
    },
    {
      slug: "polypoidal-choroidal-vasculopathy",
      title: "Polypoidal Choroidal Vasculopathy",
      description: "PCV phenotype, imaging, prognosis, treatment response, and landmark trials.",
      pages: [
        notePage(
          "Definition and clinical appearance",
          `## Polypoidal Choroidal Vasculopathy (PCV)

PCV is a form of **type 1 MNV**. It develops through the connection of a branching network of polyps with feeder vessels and a fibrovascular PED. It is associated with recurrent and multiple **serosanguineous PEDs**.

PCV most commonly appears as orange, subretinal nodular lesions in the **peripapillary region**. The lesions may be multiple and produce a pattern known as **strings of pearls**.

Although the distribution is predominantly peripapillary, peripheral PCV has also been reported.`
        ),
        notePage(
          "Choroid and complications",
          `PCV may occur with or without soft drusen.

Unlike AMD, which is associated with a **leptochoroid** (reduced choroidal thickness), PCV is associated with a **pachychoroid** (increased choroidal thickness).

Vitreous hemorrhage is more common in PCV than in typical AMD.`
        ),
        notePage(
          "Classification commentary",
          `**Commentary**

The textbook considers PCV a form of AMD and specifically uses the terms **PCV-AMD** and **non-PCV-form AMD**; this terminology is not used consistently in these notes. At the same time, PCV is listed under pachychoroid diseases in the chapter on choroidal disorders.

Important papers published in recent years demonstrate disagreement regarding the description and classification of PCV. This dual classification may therefore seem confusing.`
        ),
        notePage(
          "Prognosis and treatment response",
          `Visual prognosis in PCV is better than in other forms of AMD-related CNV, unless complications such as severe **subretinal hemorrhage (SRH)** occur.

PCV responds less well to anti-VEGF treatment than other forms of CNV. **Photodynamic therapy (PDT)** may also be effective in these patients. However, there is no definitive consensus regarding the additional value of PDT when combined with anti-VEGF therapy.

**Commentary: rationale for the different prognosis**

The difference in prognosis between AMD and PCV has a specific rationale. Foveal atrophy is more common in AMD. PCV has a different background and arises from polypoidal vessels; therefore, hemorrhage is the major concern, while atrophy is a less prominent concern.`
        ),
        fillBlankPage(
          "PCV treatment response",
          "Compared with other causes of CNV, how does PCV respond to anti-VEGF therapy and to PDT?",
          "The response to anti-VEGF is poorer, whereas the response to PDT is better."
        ),
        notePage(
          "PCV clinical trials",
          `### Relevant Studies

- **EVEREST:** PDT with or without ranibizumab was superior to ranibizumab monotherapy in PCV.
- **PLANET:** PDT plus aflibercept showed results equivalent to aflibercept monotherapy in PCV.`
        ),
        notePage(
          "PCV compared with classic MNV",
          `### Comparison of Complications and Treatment Response

| Feature | PCV | Classic MNV |
|---|---|---|
| Vitreous hemorrhage | More common | Less common |
| Visual prognosis | Better, unless SRH occurs | Worse |
| Response to anti-VEGF | Lower | Higher |
| Response to PDT | Positive (+) | Negative (−) |`
        ),
        mcqPage(
          "PCV clinical scenario",
          "A patient presenting with reduced vision has several orange nodular lesions and serosanguineous PEDs. Which statement is correct?",
          [
            "The lesions are more commonly seen in the peripheral retina.",
            "The visual prognosis is worse than that of other causes of AMD-related CNV.",
            "The likelihood of vitreous hemorrhage is higher than with other causes of AMD-related CNV.",
            "The response to anti-VEGF is better than that of other causes of AMD-related CNV.",
          ],
          2,
          `**The supplied answer key marks C as the correct answer.**

This is a descriptive question about PCV.

- **A:** PCV is more common in the peripapillary region.
- **B:** The prognosis in PCV is better than in AMD-related CNV.
- **D:** The response to anti-VEGF is weaker in PCV than in AMD-related CNV, but PCV may respond to PDT.`
        ),
        notePage(
          "Important differential diagnoses",
          `CSCR, like AMD-related MNV, can produce **SRF**. However, unlike MNV, CSCR does not cause **SRH** and is associated with a pachychoroid.

**MacTel** is another important differential diagnosis of AMD-related MNV. It does not respond to anti-VEGF injections, and recognizing it is important to avoid unnecessary intervention.`
        ),
      ],
    },
    {
      slug: "treatment-options-for-neovascular-amd",
      title: "Treatment Options for Neovascular AMD",
      description: "Anti-VEGF, PDT, thermal laser, surgery, and low-vision rehabilitation.",
      pages: [
        notePage(
          "Anti-VEGF and photodynamic therapy",
          `## Treatment Options for Neovascular AMD

### Anti-VEGF

Anti-VEGF therapy is the **mainstay of treatment**.

### Photodynamic Therapy (PDT; Cold Laser)

PDT is used almost exclusively for PCV and is not generally used for classic AMD-related MNV.

**Mechanism:** intravenous verteporfin is administered to increase photosensitivity. Laser is then applied, producing a photochemical reaction in the target area.

PDT slows the progression of neovascular AMD. Combining PDT with ranibizumab reduces the need for repeat injections, but does not reduce visual loss.`
        ),
        notePage(
          "Thermal laser and surgery",
          `### Laser Photocoagulation (Thermal Laser)

Thermal laser photocoagulation is obsolete because of poor outcomes and a high recurrence rate.

### Surgery

Surgery is mainly performed for thick submacular hemorrhages. Options include:

- Intravitreal or subretinal tissue plasminogen activator (**tPA**).
- Pneumatic displacement of the hemorrhage.

**Commentary: the level of submacular hemorrhage matters**

When treating submacular hemorrhage, it is important to identify the level of the blood. If the hemorrhage is **subretinal**, surgery may be an option. For **sub-RPE hemorrhage**, only anti-VEGF injection is effective. (See Chapter 19.)

Submacular surgeries intended to remove the vascular-fibrotic MNV complex or to perform foveal translocation have high complication rates and have become obsolete after the introduction of anti-VEGF agents.`
        ),
        notePage(
          "Low-vision rehabilitation",
          `### Low-Vision Rehabilitation

Examples include:

- Implantable telescopes.
- High-plus-power lenses.
- Video magnifiers.

The **implantable miniature telescope** is associated with a reduction in corneal endothelial cell count.`
        ),
      ],
    },
    {
      slug: "anti-vegf-agents",
      title: "Anti-VEGF Agents",
      description: "VEGF biology, drug structures, molecular weights, and landmark trials.",
      pages: [
        notePage(
          "VEGF biology and available drugs",
          `## Anti-VEGF Drugs

VEGF is the most important angiogenic factor. The VEGF family comprises five cytokines: **VEGF-A, VEGF-B, VEGF-C, VEGF-D, and placental growth factor (PlGF)**. In most clinical contexts, the term VEGF refers to **VEGF-A**.

VEGF also has a role in lymphangiogenesis and, through this pathway, helps prevent apoptosis.

Five anti-VEGF drugs have been introduced:

- Pegaptanib.
- Ranibizumab.
- Aflibercept.
- Bevacizumab.
- Brolucizumab.

Pegaptanib is now obsolete and is therefore not discussed further here.`
        ),
        notePage(
          "Anti-VEGF drug properties",
          `### Characteristics of Anti-VEGF Agents

| Agent | Structural characteristics | Molecular weight | Relevant studies |
|---|---|---:|---|
| **Ranibizumab** | Recombinant humanized antibody fragment; inhibits VEGF-A isoforms | 48 kDa | ANCHOR, MARINA, PIER, EXCITE, SUSTAIN, HORIZON, HARBOR; also VIEW 1 and 2 (vs aflibercept) and CATT (vs bevacizumab) |
| **Aflibercept** | Soluble VEGF-receptor decoy composed of an IgG Fc region and extracellular portions of VEGFR1 and VEGFR2; inhibits VEGFR1, VEGFR2, and PlGF | 115 kDa | VIEW 1, VIEW 2 |
| **Bevacizumab** | Full-length monoclonal antibody | 149 kDa | CATT, BRAMD, GEFAL, LUCAS, MANTA (all vs ranibizumab) |
| **Brolucizumab** | Single-chain antibody fragment | 16 kDa | — |`
        ),
        notePage(
          "Brolucizumab safety",
          `Brolucizumab may cause **uveitis** or **occlusive retinal vasculitis**. (See Chapter 14.)`
        ),
        notePage(
          "Aflibercept structure and mechanism",
          `### Aflibercept: Structural Explanation

Aflibercept is a **fusion protein** with a structure resembling an IgG antibody, although it is not itself an antibody. It is composed of the IgG Fc region, but instead of Fab arms it contains selected extracellular domains of VEGF receptors 1 and 2.

Consequently, VEGF-A, VEGF-B, and placental growth factor circulating in the vitreous bind to aflibercept. Aflibercept is not an actual VEGF receptor; it functions as a **receptor decoy**.`
        ),
        notePage(
          "Intravitreal half-life",
          `Because bevacizumab is a full-length antibody, it has a longer intravitreal half-life than ranibizumab, which is an antibody fragment.`
        ),
      ],
    },
    {
      slug: "anti-vegf-adverse-effects",
      title: "Adverse Effects of Anti-VEGF Agents",
      description: "Ocular and systemic adverse effects associated with intravitreal anti-VEGF therapy.",
      pages: [
        notePage(
          "Ocular adverse effects",
          `## Adverse Effects of Anti-VEGF Agents

### Ocular adverse effects

**Endophthalmitis:** approximately **1 in 2,000** patients.

**RPE tear:** particularly associated with PEDs taller than **600 µm**. One possible mechanism is contraction of type 1 MNV following anti-VEGF injection. However, RPE tears have also been reported in the absence of anti-VEGF treatment.`
        ),
        notePage(
          "Systemic adverse effects",
          `### Systemic adverse effects

Evidence regarding systemic adverse effects after intravitreal anti-VEGF therapy is conflicting.

Bevacizumab has more systemic adverse effects than ranibizumab, but the two drugs have not shown a significant difference in mortality.

Systemic bevacizumab is associated with an increased risk of:

- Hypertension.
- Thromboembolic events, including myocardial infarction.
- Cerebrovascular disease.
- Gastrointestinal perforation.
- Hemorrhage.`
        ),
      ],
    },
    {
      slug: "ocular-histoplasmosis-syndrome",
      title: "Ocular Histoplasmosis Syndrome",
      description: "Clinical features, fundus findings, and differential diagnosis of OHS.",
      pages: [
        notePage(
          "OHS overview and clinical features",
          `## Ocular Histoplasmosis Syndrome (OHS)

Despite its name, a definitive association between OHS and **Histoplasma capsulatum** has not been established. Nevertheless, OHS is more common in individuals with a positive skin test, and **90%** of patients with OHS have a positive cutaneous reaction to histoplasmin.

### Clinical symptoms

OHS is usually asymptomatic. Symptoms such as reduced vision, metamorphopsia, and paracentral scotoma may develop when MNV occurs.

### Examination findings

- Small, atrophic, punched-out chorioretinal scars in the posterior pole and midperiphery (**histo-spots**).
- Atrophic tracks and peripheral linear streaks.
- Juxtapapillary chorioretinal scars.
- Absence of vitritis.

Approximately **60%** of OHS cases are bilateral.`
        ),
        notePage(
          "Punched-out scar differential",
          `Three differential diagnoses of punched-out chorioretinal scars are:

- Ocular histoplasmosis syndrome (OHS).
- Multifocal choroiditis (MFC).
- Punctate inner choroiditis (PIC).`
        ),
      ],
    },
    {
      slug: "angioid-streaks",
      title: "Angioid Streaks",
      description: "Appearance, systemic associations, ocular manifestations, and fluorescein angiography.",
      pages: [
        notePage(
          "Appearance and systemic associations",
          `## Angioid Streaks

Angioid streaks are irregular brown or dark-red lines that radiate from an area of peripapillary atrophy and resemble retinal vessels. They represent dehiscences or cracks in a thickened, calcified Bruch's membrane.

Their presence is important because it warrants systemic evaluation for associated conditions:

- **Pseudoxanthoma elasticum (PXE)**, also known as Grönblad–Strandberg syndrome — the most common association.
- Paget disease.
- Beta-thalassemia.
- Sickle cell anemia.
- Ehlers–Danlos syndrome.

### Ocular findings in PXE

- Optic disc drusen.
- Peripheral atrophic scars with a **comet sign**.
- RPE mottling with a **peau d'orange** appearance.`
        ),
        mcqPage(
          "Systemic association of angioid streaks",
          "Which systemic condition is most commonly associated with angioid streaks?",
          [
            "Ehlers–Danlos syndrome.",
            "Pseudoxanthoma elasticum.",
            "Beta-thalassemia.",
            "Paget disease.",
          ],
          1,
          `**Correct answer: B — Pseudoxanthoma elasticum.**`
        ),
        notePage(
          "Systemic and ocular manifestations of PXE",
          `### Systemic findings in PXE

- Skin with a **“plucked chicken”** appearance.
- Coronary atherosclerosis.
- Cerebral or gastrointestinal hemorrhage.

### Clinical course of angioid streaks

Angioid streaks are usually asymptomatic unless they involve the subfoveal region, are associated with submacular hemorrhage after trauma, or are complicated by CNV.

Traumatic hemorrhages without MNV resolve spontaneously. Nevertheless, patients should be advised to use protective eyewear.

### Fluorescein angiography

- Window defect.
- Late staining.`
        ),
      ],
    },
    {
      slug: "pathologic-myopia",
      title: "Pathologic Myopia",
      description: "Myopic CNV, treatment, laser-related atrophic creep, and prognosis.",
      pages: [
        notePage(
          "Myopic CNV",
          `## Pathologic Myopia

Approximately **5–10%** of patients with an axial length **≤ 26.5 mm** have CNV. This may be associated with lacquer cracks or extensive chorioretinal degeneration.

Treatment should be performed with **anti-VEGF** therapy.

Laser therapy may cause **atrophic creep**, in which the laser scar extends toward the fovea; this should be avoided.

The prognosis of CNV in pathologic myopia is better than that of neovascular AMD. Patients usually require only **one or two anti-VEGF injections**.`
        ),
      ],
    },
    {
      slug: "ranibizumab-treatment-regimens",
      title: "Ranibizumab Treatment Regimens",
      description: "Fixed dosing, PRN, and treat-and-extend regimens with their key trials.",
      pages: [
        notePage(
          "Three treatment strategies",
          `## Studies of Ranibizumab Treatment Strategies

There are three anti-VEGF treatment strategies:

- **Fixed-interval dosing.**
- **As-needed treatment (PRN).**
- **Treat-and-extend (TAE).**

Important studies are grouped below according to the treatment strategy.`
        ),
        notePage(
          "Fixed-interval dosing and PRN",
          `### Fixed-Interval Dosing

**MARINA, ANCHOR, PIER, EXCITE**

In MARINA and ANCHOR, injections were given monthly, and the benefits of treatment persisted after 24 months.

PIER and EXCITE evaluated injections at 3-month intervals. Although their results were similar during the first three months, their long-term results were poorer.

### As-Needed Treatment (PRN)

**HARBOR, SUSTAIN, HORIZON**.`
        ),
        notePage(
          "Treat-and-extend regimen",
          `### Treat-and-Extend (TAE)

**LUCAS, TREND**

Initially, injections are given monthly until exudation resolves. The interval is then gradually extended by **2 weeks at each visit** until CNV recurs.

After recurrence, injections are continued at a fixed interval that is **shorter than the interval that led to recurrence**.`
        ),
      ],
    },
    {
      slug: "key-areds-and-amd-trials",
      title: "Key AMD Clinical Trials",
      description: "Summary of major anti-VEGF trials and interpretation of visual versus anatomic outcomes.",
      pages: [
        notePage(
          "Summary of important AMD studies",
          `## Summary of Important AMD Studies

| Study | Anti-VEGF agent / comparison | Main result |
|---|---|---|
| **ANCHOR** | Ranibizumab vs PDT | Ranibizumab was superior to PDT. The ranibizumab group experienced visual improvement, whereas the PDT group experienced visual decline. |
| **MARINA** | Ranibizumab vs sham | Ranibizumab was superior to sham. |
| **HARBOR** | Ranibizumab | Similar results with 2.0 mg and 0.5 mg doses. |
| **VIEW 1** | Aflibercept vs ranibizumab | Aflibercept was not superior to ranibizumab (aflibercept ≤ ranibizumab). |
| **VIEW 2** | — | — |
| **BRAMD** | Ranibizumab vs bevacizumab | Similar visual outcomes. |
| **CATT** | — | — |
| **GEFAL** | — | Similar results. |
| **IVAN** | — | — |
| **LUCAS** | — | — |
| **MANTA** | — | Similar anatomic outcomes and visual acuity. |`
        ),
        notePage(
          "Ranibizumab versus bevacizumab: interpretation",
          `**Commentary**

The textbook discusses the comparison between ranibizumab and bevacizumab in the same way as above. However, in the **BRAMD** and **CATT** studies, ranibizumab had an anatomic advantage over bevacizumab in terms of SRF resolution.

For this reason, the wording **“similar visual outcomes”** is important.`
        ),
      ],
    },
  ],
};
