import type { Note } from "@/shared/types/note";

export const retinalVascularDiseases: Note = {
  key: "retinal-vascular-diseases",
  title: "Noncardiovascular Retinal Vascular Diseases",
  chapter: 7,
  sections: [
    // =========================
    // SICKLE CELL DISEASE
    // =========================
    {
      slug: "sickle-cell-disease",
      title: "Sickle Cell Disease",
      description: "Sickle cell disease and hemoglobinopathies, screening and diagnostic testing, prevalence, and the risk of proliferative sickle cell retinopathy.",
      pages: [
        {
          id: "retina_7_1",
          type: "note",
          label: "Sickle Cell Disease",
          text: `
**Sickle cell disease (SCD)** is the most common inherited blood disorder in the United States. It results from amino-acid substitution in the beta chain of hemoglobin, leading to the production of **HbS** or **HbC** instead of normal **HbA**.

**Screening tests:**

* **Sickling test**
* **Solubility test**

These screening tests cannot distinguish homozygous from heterozygous forms.

**Diagnostic test:**

* **Hemoglobin electrophoresis** is recommended in all individuals with a positive screening test.

---

**Prevalence of sickle cell hemoglobinopathies in North America**

| Hemoglobinopathy | Prevalence (%) | Proliferative retinopathy (%) |
|---|---:|---:|
| All types | 10 | — |
| Sickle cell trait (HbAS) | 8 | Rare |
| Hemoglobin C trait (HbAC) | 2 | Rare |
| Homozygous sickle cell disease (HbSS) | 0.4 | 3 |
| Sickle cell–hemoglobin C disease (HbSC) | 0.2 | 33 |
| Sickle cell–thalassemia (SThal) | 0.03 | 14 |
| Homozygous hemoglobin C (HbCC) | 0.016 | Rare |
`,
        },
        {
          id: "retina_7_2",
          type: "mcq",
          label: "Practice Test",
          question: "How does the prevalence of proliferative retinopathy compare among the major sickle cell disease genotypes?",
          options: [
            "HbSS > HbSC > HbSThal",
            "HbSC > HbSThal > HbSS",
            "HbSThal > HbSC > HbSS",
            "HbSS > HbSThal > HbSC",
          ],
          correctAnswer: 1,
          explanation: "The prevalence of proliferative sickle cell retinopathy is highest in **HbSC**, followed by **HbSThal**, and is lowest in **HbSS**.",
        },
      ],
    },

    // =========================
    // CLASSIFICATION OF SICKLE CELL RETINOPATHY
    // =========================
    {
      slug: "sickle-cell-retinopathy-classification",
      title: "Classification of Sickle Cell Retinopathy",
      description: "The five-stage classification of sickle cell retinopathy, from peripheral arteriolar occlusion to tractional retinal detachment.",
      pages: [
        {
          id: "retina_7_3",
          type: "note",
          label: "Sickle Cell Retinopathy",
          text: `
**Classification of sickle cell retinopathy**

| Stage | Finding | Category |
|---|---|---|
| **1** | Peripheral arteriolar occlusion and peripheral nonperfusion | Nonproliferative |
| **2** | Peripheral arteriovenous anastomoses and capillary dilatation | Nonproliferative |
| **3** | Peripheral neovascularization in a **sea-fan** configuration, posterior to areas of nonperfusion | Proliferative |
| **4** | Vitreous hemorrhage | Proliferative |
| **5** | Tractional retinal detachment (TRD) | Proliferative |
`,
        },
      ],
    },

    // =========================
    // NONPROLIFERATIVE SICKLE CELL RETINOPATHY
    // =========================
    {
      slug: "nonproliferative-sickle-cell-retinopathy",
      title: "Nonproliferative Sickle Cell Retinopathy",
      description: "Stages 1 and 2 of sickle cell retinopathy, including salmon-patch hemorrhages, refractile spots, black sunburst lesions, and associated complications.",
      pages: [
        {
          id: "retina_7_4",
          type: "note",
          label: "Nonproliferative Sickle Cell Retinopathy",
          text: `
**Nonproliferative sickle cell retinopathy** corresponds to **stages 1 and 2**. It results from peripheral arteriolar and capillary occlusion, followed by peripheral anastomosis and vascular remodeling.

Three characteristic funduscopic findings may be seen:

* **Salmon-patch hemorrhages:** intraretinal hemorrhages secondary to arteriolar occlusion.
* **Refractile spots:** sub-ILM hemosiderin deposits at sites of old, resolved hemorrhages. They appear as iridescent, refractile patches.
* **Black sunburst lesions:** peripheral retinal areas of RPE hyperplasia and hypertrophy, together with pigment migration, probably secondary to hemorrhage.

**Complications:** Two complications may cause visual loss during the nonproliferative stage:

1. Arteriolar and capillary occlusion
2. Central retinal artery occlusion (CRAO)
`,
        },
        {
          id: "retina_7_5",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Salmon-patch hemorrhages in sickle cell retinopathy result from ______ occlusion`,
          answer: `arteriolar`,
        },
        {
          id: "retina_7_6",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Refractile spots result from deposition of ______ beneath the ILM`,
          answer: `hemosiderin`,
        },
        {
          id: "retina_7_7",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Refractile spots in sickle cell retinopathy are located ______ the ILM`,
          answer: `beneath`,
        },
      ],
    },

    // =========================
    // PROLIFERATIVE SICKLE CELL RETINOPATHY
    // =========================
    {
      slug: "proliferative-sickle-cell-retinopathy",
      title: "Proliferative Sickle Cell Retinopathy",
      description: "Sea-fan neovascularization, its peripheral location and pattern of regression, and the conjunctival comma sign.",
      pages: [
        {
          id: "retina_7_8",
          type: "note",
          label: "Proliferative Sickle Cell Retinopathy",
          text: `
**Proliferative sickle cell retinopathy (PSR)** corresponds to stages 3–5 of the classification.

**Comparison of neovascularization in PSR and PDR**

| PDR | PSR |
|---|---|
| Neovascularization is located posterior to the equator | Neovascularization is located more peripherally, anterior to the equator |
| — | White sea-fan configuration |

In PSR, recurrent **autoinfarction** occurs because of the underlying nature of the disease. Consequently, the neovascular complex shows **regression at its base and progression at its tip**. Its resemblance to certain marine corals gives rise to the term **sea-fan neovascularization**.

**Comma sign**

In addition to posterior-segment involvement, SCD may cause a **comma-shaped appearance of conjunctival vessels** because of capillary occlusion, vascular dilatation, and blood segmentation. This is known as the **comma sign**.

It has been described more frequently in **HbSS and HbSC** and is most commonly found in:

* Inferior bulbar conjunctiva
* Inferior fornix

Angioid streaks have been reported in **6% of patients with HbSS and HbAS**.
`,
        },
        {
          id: "retina_7_9",
          type: "mcq",
          label: "Practice Test",
          question: "Which of the following statements regarding sickle cell retinopathy is correct?",
          options: [
            "In its early stages, it primarily occludes venules",
            "Neovascularization usually develops posterior to the equator",
            "The comma sign is most commonly seen in the superior bulbar conjunctiva",
            "Neovascularization shows spontaneous regression at its base and progression at its tip",
          ],
          correctAnswer: 3,
          explanation: "**(A)** Sickle cell retinopathy primarily affects arterioles, although venular involvement may also occur to a lesser extent. **(B)** Neovascularization in PDR is more posterior, whereas PSR neovascularization develops more anteriorly, in front of the equator. **(C)** The comma sign is more commonly seen in the inferior bulbar conjunctiva and inferior fornix. **(D)** This correctly describes the mechanism underlying sea-fan neovascularization.",
        },
        {
          id: "retina_7_10",
          type: "note",
          label: "Comparison of Retinal Vascular Changes",
          text: `
The earliest changes in **diabetic retinopathy** occur in capillaries adjacent to venules, whereas **hypertensive retinopathy** primarily affects arterioles and capillaries.
`,
        },
      ],
    },

    // =========================
    // MANAGEMENT OF SICKLE CELL RETINOPATHY
    // =========================
    {
      slug: "sickle-cell-retinopathy-management",
      title: "Management of Sickle Cell Retinopathy",
      description: "Management of traumatic hyphema, peripheral photocoagulation for PSR, vitrectomy indications, and surgical precautions in sickle cell disease.",
      pages: [
        {
          id: "retina_7_11",
          type: "note",
          label: "Traumatic Hyphema in Sickle Cell Disease",
          text: `
**Traumatic hyphema**

All Black patients with traumatic hyphema should be screened for SCD. In these patients, the threshold for **anterior chamber (AC) washout** should be lower. Carbonic anhydrase inhibitors (CAIs) are best avoided because of the risk of exacerbating sickling.

**Indications for AC washout in patients with SCD:**

* Mean IOP above **25 mmHg for 24 hours**
* Several episodes of IOP above **30 mmHg over 2–4 days**, despite medical treatment
`,
        },
        {
          id: "retina_7_12",
          type: "note",
          label: "Photocoagulation for PSR",
          text: `
**PSR: photocoagulation**

Photocoagulation is applied to areas of **peripheral ischemia**, not directly to the neovascularization. It induces regression of neovascularization and reduces the risk of vitreous hemorrhage.

Compared with PDR, laser treatment in PSR carries a higher risk of **retinal tears**. These usually occur at the fibrotic base of sea-fan neovascularization. Retinal detachment may subsequently begin in the peripheral ischemic areas.
`,
        },
        {
          id: "retina_7_13",
          type: "note",
          label: "Vitrectomy for PSR",
          text: `
**PSR: vitrectomy**

Indications include:

* Nonclearing vitreous hemorrhage
* Rhegmatogenous retinal detachment (RRD)
* Tractional retinal detachment (TRD)
* Combined retinal detachment (CRD)
* Schisis

A **360-degree scleral buckle** and extensive diathermy or cryopexy are associated with a risk of **anterior-segment ischemia** in patients with SCD and should be avoided.
`,
        },
        {
          id: "retina_7_14",
          type: "mcq",
          label: "Practice Test",
          question: "Which treatment is recommended for proliferative sickle cell retinopathy?",
          options: [
            "Vitrectomy for extensive vitreous hemorrhage",
            "Scleral buckle with diathermy for TRD",
            "Extensive cryopexy for peripheral neovascularization",
            "Direct photocoagulation of sea-fan neovascularization",
          ],
          correctAnswer: 0,
          explanation: "**(B) and (C)** A 360-degree scleral buckle, or a scleral buckle combined with diathermy and cryopexy, is associated with a risk of anterior-segment ischemia in SCD. **(D)** Sea-fan neovascularization should not be directly treated with laser because of the risk of retinal breaks. Photocoagulation is applied to the ischemic retina.",
        },
      ],
    },

    // =========================
    // RETINAL VASCULITIS
    // =========================
    {
      slug: "retinal-vasculitis",
      title: "Retinal Vasculitis",
      description: "General considerations and classification of retinal vasculitides according to the primary vascular involvement.",
      pages: [
        {
          id: "retina_7_15",
          type: "note",
          label: "Retinal Vasculitis",
          text: `
A general rule stated in the textbook is that vasculitis requires involvement of both **veins and arteries**, although venous involvement is usually earlier and more common.

[COMMENTARY]

The statement above, as presented in the textbook, does not seem entirely accurate. In the uveitis volume, vasculitides are specifically classified into three groups according to whether the primary involvement is arterial, venous, or both.

**Retinal vasculitides classified by primary vascular involvement**

| Primary arterial involvement | Primary venous involvement | Arterial and venous involvement |
|---|---|---|
| SLE | Sarcoidosis | Toxoplasmosis |
| Polyarteritis nodosa | Multiple sclerosis (MS) | Relapsing polychondritis |
| Syphilis | Behçet disease | Granulomatosis with polyangiitis |
| HSV and VZV (ARN/PORN) | Birdshot chorioretinopathy | Crohn disease |
| IRVAN | HIV-associated paraviral syndrome | Frosted branch angiitis |
| Churg–Strauss syndrome | Eales disease | — |
| Susac syndrome | — | — |

**Drug-related and treatment-related vasculitis:**

* Rifabutin may cause retinal vasculitis.
* **Brolucizumab** (an anti-VEGF agent) and **pegcetacoplan** (an anti-complement agent used for neovascular AMD and geographic atrophy, respectively) may cause uveitis and occlusive vasculitis (Chapter 14).
`,
        },
      ],
    },

    // =========================
    // EALES DISEASE
    // =========================
    {
      slug: "eales-disease",
      title: "Eales Disease",
      description: "Idiopathic peripheral occlusive retinal vasculopathy, its association with tuberculosis and tuberculin hypersensitivity, and its proliferative complications.",
      pages: [
        {
          id: "retina_7_16",
          type: "note",
          label: "Eales Disease",
          text: `
**Eales disease** is a primary, idiopathic occlusive vasculopathy and a **diagnosis of exclusion**. It is more common in men, is bilateral, and primarily affects the peripheral retina.

It may lead to:

* Extraretinal neovascularization
* Vitreous hemorrhage

Eales disease is associated with **tuberculosis** and **tuberculin hypersensitivity**.
`,
        },
      ],
    },

    // =========================
    // SUSAC SYNDROME AND IRVAN
    // =========================
    {
      slug: "susac-syndrome-and-irvan",
      title: "Susac Syndrome and IRVAN",
      description: "The clinical presentation and management of Susac syndrome and idiopathic retinal vasculitis, aneurysms, and neuroretinitis (IRVAN).",
      pages: [
        {
          id: "retina_7_17",
          type: "note",
          label: "Susac Syndrome",
          text: `
**Susac syndrome** may present with:

* Multiple branch retinal artery occlusions (BRAOs)
* Hearing loss
* Stroke (rare)

It is seen more often in women in their **third decade**. Its underlying cause is not clearly established.

**Treatment:** corticosteroids combined with long-term immunomodulatory therapy (IMT).
`,
        },
        {
          id: "retina_7_18",
          type: "note",
          label: "IRVAN",
          text: `
**IRVAN** stands for:

* **IRV:** Idiopathic Retinal Vasculitis
* **A:** Aneurysms (multiple)
* **N:** Neuroretinitis

IRVAN is associated with areas of peripheral nonperfusion. In severe cases, **panretinal photocoagulation (PRP)** may be required.

Oral prednisone has no established benefit in IRVAN.
`,
        },
        {
          id: "retina_7_19",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Eales disease is more common in ______`,
          answer: `men`,
        },
        {
          id: "retina_7_20",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Susac syndrome is more common in ______`,
          answer: `women`,
        },
        {
          id: "retina_7_21",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Susac syndrome is associated with retinal ______ occlusion`,
          answer: `arterial`,
        },
        {
          id: "retina_7_22",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Eales disease is associated with retinal ______ occlusion`,
          answer: `venous`,
        },
        {
          id: "retina_7_23",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Systemic corticosteroids are ______ in Susac syndrome`,
          answer: `effective`,
        },
        {
          id: "retina_7_24",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Systemic corticosteroids are ______ in IRVAN`,
          answer: `ineffective`,
        },
      ],
    },

    // =========================
    // CYSTOID MACULAR EDEMA
    // =========================
    {
      slug: "cystoid-macular-edema",
      title: "Cystoid Macular Edema",
      description: "The clinical, OCT, and fluorescein angiographic features of cystoid macular edema, causes of angiographically silent cystic spaces, pseudophakic CME, and treatment.",
      pages: [
        {
          id: "retina_7_25",
          type: "note",
          label: "Cystoid Macular Edema",
          text: `
**Cystoid macular edema (CME)** consists of intraretinal edema in honeycomb-like spaces, resulting from abnormal permeability of the perifoveal capillaries.

**OCT:**

* Diffuse retinal thickening
* Cystoid spaces, predominantly in the **INL and OPL**
* ± Subretinal fluid (SRF)

**Fluorescein angiography (FA):**

* Multiple small leaking points
* Late pooling within extracellular cystoid spaces, producing a **flower-petal (petaloid) pattern** because of the radial arrangement of Henle fibers in the fovea

**Causes of cystic changes without leakage on FA (FA-silent CME-like changes):**

* X-linked retinoschisis
* Goldmann–Favre syndrome
* Retinitis pigmentosa (RP)
* Nicotinic acid toxicity
* Taxane toxicity, including paclitaxel and docetaxel

[COMMENTARY]

In these disorders, the findings are not true CME. Rather, foveal cystic spaces develop because of structural retinal damage, such as schisis, and merely resemble CME. Therefore, leakage is not seen on angiography, and patients do not benefit from medical treatment for CME. These findings are also called **FA-silent**.
`,
        },
        {
          id: "retina_7_26",
          type: "note",
          label: "Irvine–Gass Syndrome",
          text: `
**Irvine–Gass syndrome (pseudophakic CME)**

Pseudophakic CME occurs in **1%–30%** of patients after extracapsular cataract extraction (ECCE). Approximately **1%–2%** of patients develop symptomatic CME after cataract surgery; this is referred to as **clinically relevant pseudophakic CME**.

**Treatment of CME**

The first step is to treat the underlying cause, such as RVO or uveitis.

Many patients respond to topical corticosteroids combined with topical NSAIDs. In severe or recurrent cases despite topical treatment, sub-Tenon or intravitreal corticosteroid injection is recommended.

[COMMENTARY]

A common assumption is that transseptal triamcinolone injection has an effect equivalent to the sub-Tenon route and that the two approaches can therefore be used interchangeably. However, the available literature and data are very limited and do not adequately support this conclusion.

RP may cause CME through several mechanisms, one of which is dysfunction of the RPE pump. For this reason, carbonic anhydrase inhibitors (CAIs) are used in its treatment.
`,
        },
      ],
    },

    // =========================
    // COATS DISEASE
    // =========================
    {
      slug: "coats-disease",
      title: "Coats Disease",
      description: "Unilateral retinal vascular abnormalities, exudative retinal detachment, angiographic findings, treatment, and prognosis in Coats disease.",
      pages: [
        {
          id: "retina_7_27",
          type: "note",
          label: "Coats Disease",
          text: `
**Coats disease** is a **unilateral** disorder characterized by retinal vascular abnormalities and exudative retinal detachment. It usually presents at **6–8 years of age**, which is older than the typical age at presentation of retinoblastoma. Approximately **85%** of affected patients are male.

Coats disease has no known genetic or systemic association and no recognized inheritance pattern.

Presentation at a younger age is associated with a poorer prognosis and may lead to massive exudative retinal detachment, making differentiation from retinoblastoma difficult.

Abnormal vessels may occur in any part of the peripheral or macular vasculature. In children, vascular abnormalities are more commonly peripheral, whereas exudative deposits accumulate in the macula.

Despite areas of nonperfusion, Coats disease is usually **not associated with neovascularization**.

**Angiography:** The saccular appearance of aneurysmal vessels in Coats disease is called the **light-bulb sign**.

**Treatment**

Treatment involves direct ablation of abnormal vessels with **cryotherapy** or **photocoagulation**. Adjunctive anti-VEGF therapy may be used in resistant cases. Retinal detachment may require surgery.

Macular lipogranuloma or subretinal fibrosis is associated with a poor visual prognosis.
`,
        },
        {
          id: "retina_7_28",
          type: "mcq",
          label: "Practice Test",
          question: "Which of the following statements regarding Coats disease is correct?",
          options: [
            "It is usually bilateral and occurs predominantly in males",
            "Presentation at an older age is associated with a poorer prognosis",
            "Neovascularization is uncommon",
            "Photocoagulation should not be performed before neovascularization develops",
          ],
          correctAnswer: 2,
          explanation: "**(A)** Coats disease is unilateral. **(B)** Presentation at a younger age is associated with a poorer prognosis and massive exudative retinal detachment. **(C) and (D)** Neovascularization is uncommon in Coats disease, and photocoagulation is applied to the aneurysmal vessels.",
        },
      ],
    },

    // =========================
    // MACULAR TELANGIECTASIA
    // =========================
    {
      slug: "macular-telangiectasia",
      title: "Macular Telangiectasia",
      description: "The three types of macular telangiectasia, including clinical features, OCT and OCTA findings, neovascular complications, and treatment-related distinctions.",
      pages: [
        {
          id: "retina_7_29",
          type: "note",
          label: "MacTel Type 1",
          text: `
**Macular telangiectasia has three types.**

### MacTel type 1 — Aneurysmal telangiectasia

MacTel type 1 is a **macular variant of Coats disease**. Like Coats disease, it is usually unilateral and occurs predominantly in young men.

Typical findings include:

* Temporal macular aneurysms
* CME
* Exudative deposits
* Possible concurrent peripheral vascular changes

Anti-VEGF treatment is generally ineffective in MacTel type 1.

[COMMENTARY]

Earlier editions of the textbook stated that aflibercept might be effective for CME in MacTel type 1 through a growth-factor inhibition mechanism other than anti-VEGF activity. The current edition, however, simply states that anti-VEGF treatment is usually ineffective.
`,
        },
        {
          id: "retina_7_30",
          type: "note",
          label: "MacTel Type 2",
          text: `
### MacTel type 2 — Juxtafoveal telangiectasia

MacTel type 2 is the **most common type**. It is a progressive, bilateral **neurodegenerative macular disease**, usually affecting patients between **50 and 70 years of age**.

**Clinical features:**

* Loss of the foveal reflex
* Retinal graying or loss of retinal transparency
* Superficial crystalline deposits
* Ectatic capillaries
* Dilated venules
* RPE hyperplasia
* Foveal atrophy

An important treatable complication of MacTel type 2 is **subretinal neovascularization**.

**OCT:**

* Central cavitations parallel to the retinal surface in the inner retina
* Loss of the foveal and temporal-to-foveal ellipsoid zone
* **ILM drape sign:** the ILM appears to hang over the surface of thinned retina

**OCTA:** changes involving the **DCP**.

**Revakinagene** is an intravitreal implant containing RPE cells that secrete a neurotrophic factor. It was approved by the FDA for the treatment of MacTel type 2 in **2025**.
`,
        },
        {
          id: "retina_7_31",
          type: "note",
          label: "MacTel Type 3",
          text: `
### MacTel type 3

MacTel type 3 is very rare. It develops secondary to vascular occlusion in the parafoveal region.
`,
        },
        {
          id: "retina_7_32",
          type: "mcq",
          label: "Practice Test",
          question: "Which of the following statements regarding MacTel type 2 is incorrect?",
          options: [
            "It may cause RPE hyperplasia",
            "It may show oblong foveal cavitation on OCT",
            "Neovascularization cannot be treated with anti-VEGF agents",
            "OCTA demonstrates changes in the DCP",
          ],
          correctAnswer: 2,
          explanation: "The statement regarding the ineffectiveness of anti-VEGF therapy in MacTel refers to exudation and CME. The text also states that neovascularization can be treated.",
        },
      ],
    },

    // =========================
    // PHAKOMATOSES AND VHL
    // =========================
    {
      slug: "phakomatoses-and-vhl",
      title: "Phakomatoses and Von Hippel–Lindau Syndrome",
      description: "An overview of phakomatoses and the inherited multisystem manifestations, retinal hemangioblastomas, systemic evaluation, and management of VHL syndrome.",
      pages: [
        {
          id: "retina_7_33",
          type: "note",
          label: "Phakomatoses",
          text: `
**Phakomatoses** (literally, “mother-spot” disorders) are a group of predominantly inherited diseases with shared ocular and extraocular manifestations.

Among these disorders, **Sturge–Weber syndrome** causes choroidal involvement, whereas the other diseases in this group generally affect the neuroretina and its circulation.
`,
        },
        {
          id: "retina_7_34",
          type: "note",
          label: "Von Hippel–Lindau Syndrome",
          text: `
**Von Hippel–Lindau (VHL) syndrome**, also called **familial cerebelloretinal angiomatosis**, is inherited in an **autosomal dominant** pattern with incomplete penetrance and variable gene expression.

**Manifestations include:**

* Retinal hemangioblastomas
* CNS hemangioblastomas (20% of cases), involving the cerebellum, medulla, pons, and spinal cord
* Renal cell carcinoma (RCC)
* Pheochromocytoma
* Endolymphatic sac tumors
* Renal, pancreatic, and hepatic cysts
* Epididymal cystadenoma in men or broad-ligament cystadenoma in women

An isolated retinal hemangioblastoma without CNS involvement or systemic complications is termed a **Von Hippel lesion**. Cases associated with CNS involvement or systemic cystic manifestations are termed **Von Hippel syndrome**.

**Retinal examination:**

The typical lesion is a round, orange-red retinal mass connected to **dilated and tortuous feeder and draining vessels**. Approximately **50%** of cases are bilateral, and multiple hemangioblastomas may occur in one eye.

Possible complications include macular edema, exudation, exudative retinal detachment, vitreous hemorrhage, and TRD.

[COMMENTARY]

Retinal arterial macroaneurysms are usually unilateral but may be multiple (Chapter 6).

Four vascular tumors of the retina are recognized:

1. Retinal cavernous hemangioma
2. Arteriovenous malformation (AVM)
3. Retinal capillary hemangioma (RCH), also called hemangioblastoma
4. Vasoproliferative tumor (VPT)

The first two lesions have a prenatal origin and generally do not leak because of their strong vascular connections. Hemangioblastomas and VPTs, however, may leak and cause exudative retinal detachment and macular edema. Note that **RCH** stands for **retinal capillary hemangioma** and can easily be confused with **retinal cavernous hemangioma** because of the similar initials (Pathology, Chapter 18).
`,
        },
        {
          id: "retina_7_35",
          type: "note",
          label: "Evaluation and Treatment of VHL Retinal Lesions",
          text: `
Hemangioblastomas of the optic nerve head and peripapillary region are usually **flat**, making them difficult to diagnose.

**Work-up:** Diagnosis of a retinal hemangioblastoma requires systemic evaluation and genetic testing.

Cerebellar hemangioblastoma and RCC are the main causes of death in VHL syndrome.

**Treatment:** Retinal lesions are destroyed with cryotherapy, laser photocoagulation, or photodynamic therapy (PDT).

* Cryotherapy is suitable for larger and more peripheral lesions, but it may temporarily increase exudation and exudative retinal detachment.
* Successful treatment is associated with disappearance of the lesion's feeding vessels and resorption of subretinal fluid.
* Anti-VEGF therapy does not provide effective long-term benefit in patients with hemangioblastoma.

Close follow-up is important for early detection and timely treatment of recurrence.

[COMMENTARY]

The textbook states that laser should be applied directly to the lesion. The general rationale is that small lesions are treated directly, whereas larger lesions may be treated by applying laser to the feeding vessels.
`,
        },
        {
          id: "retina_7_36",
          type: "mcq",
          label: "Practice Test",
          question: "Which of the following statements regarding retinal capillary hemangioma (RCH) is incorrect?",
          options: [
            "It demonstrates leakage on angiography",
            "Peripapillary lesions are usually flat",
            "RCC and cerebellar hemangioblastoma are the main causes of death",
            "Treatment is not recommended in asymptomatic cases",
          ],
          correctAnswer: 3,
          explanation: "Because lack of treatment is associated with complications and lesion growth, treatment is performed as soon as the diagnosis is established; one should not wait for exudation or macular edema.",
        },
        {
          id: "retina_7_37",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Treatment of an asymptomatic retinal hemangioblastoma in a Von Hippel lesion is generally ______`,
          answer: `indicated`,
        },
        {
          id: "retina_7_38",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Treatment of an asymptomatic retinal cavernous hemangioma is generally ______`,
          answer: `unnecessary`,
        },
        {
          id: "retina_7_39",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Systemic complications are associated with Coats disease: ______`,
          answer: `no`,
        },
        {
          id: "retina_7_40",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `Systemic complications are associated with retinal hemangioblastoma: ______`,
          answer: `yes`,
        },
      ],
    },

    // =========================
    // VASOPROLIFERATIVE TUMOR
    // =========================
    {
      slug: "vasoproliferative-tumor",
      title: "Vasoproliferative Tumor",
      description: "Clinical features and associations of peripheral retinal vasoproliferative tumors.",
      pages: [
        {
          id: "retina_7_41",
          type: "note",
          label: "Vasoproliferative Tumor",
          text: `
A **vasoproliferative tumor (VPT)** is a peripheral vascular mass that lacks feeder and draining vessels.

It is usually **idiopathic**, but may also be associated with:

* Retinopathy of prematurity (ROP)
* Retinitis pigmentosa (RP)
* Uveitis
`,
        },
      ],
    },

    // =========================
    // WYBURN-MASON SYNDROME
    // =========================
    {
      slug: "wyburn-mason-syndrome",
      title: "Wyburn–Mason Syndrome",
      description: "Congenital retinal arteriovenous malformations, associated ipsilateral lesions, the racemose appearance, and angiographic features.",
      pages: [
        {
          id: "retina_7_42",
          type: "note",
          label: "Wyburn–Mason Syndrome",
          text: `
**Wyburn–Mason syndrome** is a congenital retinal AVM associated with similar ipsilateral lesions in the brain, face, orbit, and mandible.

Most patients have an isolated retinal AVM and do not show the complete syndromic presentation. Ocular lesions usually involve the retina and optic nerve. The condition is predominantly unilateral, and most patients are asymptomatic.

**Clinical appearance:** Direct connections between vessels without an intervening capillary network, producing a **racemose hemangioma**.

[COMMENTARY]

A familiar examination scenario describes a patient who develops severe bleeding after dental surgery. This points to an intraosseous AVM of the mandible or maxilla in these patients.

Wyburn–Mason AVMs and retinal cavernous hemangiomas, unlike hemangioblastomas (RCH) and VPTs, do **not** show leakage on angiography.
`,
        },
      ],
    },

    // =========================
    // RETINAL CAVERNOUS HEMANGIOMA
    // =========================
    {
      slug: "retinal-cavernous-hemangioma",
      title: "Retinal Cavernous Hemangioma",
      description: "Sporadic and autosomal dominant forms, clinical and angiographic characteristics, neuroimaging, and management of retinal cavernous hemangioma.",
      pages: [
        {
          id: "retina_7_43",
          type: "note",
          label: "Retinal Cavernous Hemangioma",
          text: `
**Retinal cavernous hemangioma** has two forms:

* **Sporadic:** confined to the retina and optic nerve head
* **Autosomal dominant:** associated with cutaneous and intracranial cavernous hemangiomas

**Rule:** All patients with retinal cavernous hemangioma should undergo **neuroimaging** to evaluate for intracranial hemangiomas, which are associated with a risk of seizures and death.

**Clinical examination:** Thin-walled, saccular angiomatous lesions resembling clusters of grapes, located in the inner retina or optic nerve head.

Blood flow within these lesions is slow. Therefore, angiography may show a characteristic **plasma–erythrocyte interface**.

Because of the slow flow, blood cells settle in the lower part of each hemangioma, while fluorescein-containing plasma remains in the upper part.

**Treatment:** Usually, no treatment is required. Rare cases complicated by vitreous hemorrhage may be managed with laser photocoagulation or cryotherapy.

[COMMENTARY]

The textbook states that there is no angiographic leakage in retinal cavernous hemangioma and uses this to distinguish it from telangiectasia, hemangioblastoma, and racemose hemangioma. This statement is not correct because racemose hemangioma, like cavernous hemangioma, also does not leak on angiography; this can be seen clearly in the retinal image in Figure 17-7.
`,
        },
        {
          id: "retina_7_44",
          type: "mcq",
          label: "Practice Test",
          question: "Which of the following statements regarding retinal cavernous hemangioma is correct?",
          options: [
            "It demonstrates leakage on angiography",
            "The sporadic form has no systemic associations",
            "Asymptomatic lesions require treatment",
            "Brain imaging is indicated only in patients with a positive family history or neurologic symptoms",
          ],
          correctAnswer: 2,
          explanation: "**(A)** Retinal cavernous hemangioma and racemose hemangioma do not show angiographic leakage. **(C)** Asymptomatic lesions do not require treatment. **(D)** All patients should undergo neuroimaging.",
        },
      ],
    },

    // =========================
    // RADIATION RETINOPATHY
    // =========================
    {
      slug: "radiation-retinopathy",
      title: "Radiation Retinopathy",
      description: "Delayed, dose-dependent retinal vascular injury after external-beam radiation or brachytherapy, associated complications, and treatment.",
      pages: [
        {
          id: "retina_7_45",
          type: "note",
          label: "Radiation Retinopathy",
          text: `
**Radiation retinopathy** is a delayed complication with a slowly progressive course and a clinical appearance similar to diabetic retinopathy.

Its occurrence depends on both the **radiation dose** and the **volume of retina exposed**.

It typically develops approximately **18 months after external-beam radiation**, and earlier after brachytherapy.

Complications are usually seen at doses above **30–35 Gy**, although they have also been reported at lower doses.

Possible complications include:

* Optic atrophy
* CRAO
* CRVO
* CNV
* Vitreous hemorrhage
* Neovascular glaucoma (NVG)
* TRD

**Treatment:** Anti-VEGF agents or corticosteroids are preferred. Laser photocoagulation is less favored because it may cause retinal atrophy and expansion of the laser scar.
`,
        },
        {
          id: "retina_7_46",
          type: "mcq",
          label: "Practice Test",
          question: "Which of the following statements regarding hypertensive retinopathy is incorrect?",
          options: [
            "It develops within a few weeks after radiation exposure",
            "It is more common after brachytherapy than after external-beam radiation",
            "Photocoagulation is not recommended",
            "Its occurrence is dose-dependent",
          ],
          correctAnswer: 0,
          explanation: "Radiation retinopathy is a late complication. For example, after external-beam radiation, it typically develops after approximately 18 months.",
        },
      ],
    },

    // =========================
    // VALSALVA RETINOPATHY
    // =========================
    {
      slug: "valsalva-retinopathy",
      title: "Valsalva Retinopathy",
      description: "Mechanism, hemorrhage locations, natural course, differential diagnoses, and the role of laser drainage in Valsalva retinopathy.",
      pages: [
        {
          id: "retina_7_47",
          type: "note",
          label: "Valsalva Retinopathy",
          text: `
**Valsalva retinopathy** occurs when a sudden increase in intrathoracic or intra-abdominal pressure raises intraocular venous pressure, causing rupture of superficial macular capillaries.

This typically results in a **sub-ILM hemorrhage**, although hemorrhage at other levels, including subretinal hemorrhage (SRH) and vitreous hemorrhage, has also been reported.

Initial visual impairment is usually mild. The prognosis is excellent, with spontaneous improvement over several months in most cases.

Two important differential diagnoses are:

* Hemorrhage associated with posterior vitreous detachment (PVD)
* Peripheral retinal tear

Therefore, these possibilities should be evaluated in patients suspected of having Valsalva retinopathy.

In cases with substantial visual loss or failure of spontaneous hemorrhage resolution, the inferior portion of the blood pocket may be opened with a focal laser application, allowing the blood to drain into the vitreous cavity.
`,
        },
      ],
    },

    // =========================
    // PURTSCHER RETINOPATHY
    // =========================
    {
      slug: "purtscher-retinopathy",
      title: "Purtscher and Purtscher-like Retinopathy",
      description: "Leukoembolization and small-arteriole occlusion after trauma or systemic disease, clinical manifestations, and distinguishing retinal findings.",
      pages: [
        {
          id: "retina_7_48",
          type: "note",
          label: "Purtscher Retinopathy",
          text: `
**Purtscher retinopathy** and **Purtscher-like retinopathy** result from occlusion of small arterioles due to **leukoembolization**.

* **Purtscher retinopathy** may occur after head or chest trauma.
* **Purtscher-like retinopathy** may occur in nontraumatic conditions, including acute pancreatitis, chronic kidney disease (CKD), and collagen vascular diseases.

Patients develop unilateral or bilateral visual loss. Retinal findings are more common around the optic disc. Disc edema and a positive RAPD may occasionally be present.

The condition may lead to optic disc atrophy and permanent visual loss.
`,
        },
        {
          id: "retina_7_49",
          type: "mcq",
          label: "Practice Test",
          question: "Which of the following statements regarding Purtscher retinopathy is correct?",
          options: [
            "It is a form of thrombosis",
            "Angiography demonstrates venular occlusion",
            "Purtscher flecken result from occlusion of the peripapillary capillary network",
            "Retinal findings are more common around the optic disc",
          ],
          correctAnswer: 3,
          explanation: "**(A)** Purtscher retinopathy results from leukoembolization, not thrombosis. **(B)** Arteriolar occlusion occurs. **(C)** Purtscher flecken result from DCP occlusion, whereas cotton-wool spots (CWS) result from occlusion of the peripapillary capillary network.",
        },
        {
          id: "retina_7_50",
          type: "fillBlank",
          label: "Fill in the Blank",
          text: `______ pancreatitis is a cause of Purtscher-like retinopathy`,
          answer: `acute`,
        },
        {
          id: "retina_7_51",
          type: "mcq",
          label: "Practice Test",
          question: "Which of the following is not one of the main mechanisms involved in Purtscher retinopathy?",
          options: [
            "Complement system activation",
            "Leukoembolization",
            "DCP occlusion",
            "Venular occlusion",
          ],
          correctAnswer: 3,
          explanation: "Purtscher retinopathy involves arteriolar occlusion, as do hypertensive retinopathy and sickle cell retinopathy. The mechanism is leukoembolization rather than thrombosis.",
        },
      ],
    },

    // =========================
    // TERSON SYNDROME
    // =========================
    {
      slug: "terson-syndrome",
      title: "Terson Syndrome",
      description: "Intraocular hemorrhage associated with intracranial hemorrhage, proposed mechanism, associated findings, and visual prognosis.",
      pages: [
        {
          id: "retina_7_52",
          type: "note",
          label: "Terson Syndrome",
          text: `
**Terson syndrome** refers to vitreous, sub-ILM, or subhyaloid hemorrhage secondary to **intracranial hemorrhage**.

It probably results from a sudden increase in intraocular venous pressure, leading to rupture of ocular vessels.

The prognosis is generally good, and visual acuity remains preserved in most cases.

Approximately **one third** of patients with subarachnoid hemorrhage (SAH) or subdural hemorrhage (SDH) have associated ocular hemorrhages, including intraretinal hemorrhage (IRH) and subretinal hemorrhage (SRH).
`,
        },
      ],
    },
  ],
};
