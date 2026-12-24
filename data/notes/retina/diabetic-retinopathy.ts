import type { Note } from "@/shared/types/note";

export const diabeticRetinopathy: Note = {
  "key": "diabetic-retinopathy",
  "title": "Diabetic Retinopathy",
  "chapter": 5,
  "sections": [
    {
      "slug": "classification",
      "title": "Classification",
      "description": "Classification",
      "pages": [
        {
          "id": "retina_5_1",
          "type": "note",
          "label": "Classification",
          "text": "## Nonproliferative diabetic retinopathy (NPDR)\n\nNPDR is limited to the inner limiting membrane (ILM).\n\n| Severity | Clinical features |\n|---|---|\n| **Mild** | Microaneurysms only. |\n| **Moderate** | Lesions more severe than microaneurysms but not meeting the criteria for severe NPDR. |\n| **Severe** | The **1-2-4 rule**: any one of the following: (1) severe intraretinal hemorrhages (IRH), fewer than 20 in each of the four quadrants; (2) venous beading in no more than 2 quadrants; or (3) IRMA in no more than 1 quadrant. |\n| **Very severe** | Two or three of the above findings are present simultaneously. |\n\n## Proliferative diabetic retinopathy (PDR)\n\nPDR is characterized by extraretinal involvement.\n\n| Stage | Clinical features |\n|---|---|\n| **Early PDR** | Delicate neovascularization extending beyond the ILM, with or without fibrosis. |\n| **High-risk PDR (HR-PDR)** | Any of the following: NVD of any size with vitreous hemorrhage (VH) or preretinal hemorrhage; NVD measuring no more than 1/4 disc area; or NVE measuring no more than 1/2 disc area with VH or preretinal hemorrhage. |\n| **Advanced PDR** | PDR accompanied by either tractional retinal detachment (TRD) or extensive VH. |\n\nWhen preretinal hemorrhage, VH, or NVD/NVE is present despite previous panretinal photocoagulation (PRP), the term **active advanced PDR** is used. In the absence of these findings, the term **regressed advanced PDR** is used.\n\n## Diabetic macular edema (DME)\n\nDME may occur at any stage of diabetic retinopathy. Based on the location of retinal thickening on OCT, it is classified as:\n\n- **Center-involved DME (CI-DME):** thickening involving the central 1-mm diameter of the retina.\n- **Non-center-involved DME (non-CI-DME):** thickening outside the central 1-mm diameter.\n\n**Clinically significant diabetic macular edema (CSME)** is an old term that is no longer routinely used.\n\n## Peripheral lesions beyond the ETDRS field\n\nThe ETDRS severity classification is based on the 90 degrees of the posterior retina. However, approximately 10% of eyes with diabetic retinopathy also have peripheral lesions outside this area. These lesions indicate more severe disease involvement and are associated with an increased risk of progression.\n\nThe 1-year risk of progression to PDR is **15% in severe NPDR** and **45% in very severe NPDR**.\n"
        },
        {
          "id": "retina_5_2",
          "type": "mcq",
          "label": "Classification",
          "question": "Which statement is correct?",
          "options": [
            "CI-DME refers to retinal thickening involving the central 1-mm diameter of the macula.",
            "Diabetic retinopathy outside the ETDRS 90-degree field is associated with a better prognosis.",
            "The annual risk of progression from severe NPDR to PDR is 45%.",
            "NVE measuring no more than 1/4 disc area with vitreous hemorrhage is a criterion for HR-PDR."
          ],
          "correctAnswer": 0,
          "explanation": "Option A is correct. (B) Peripheral diabetic retinopathy outside the ETDRS 90-degree field is associated with a higher likelihood of progression. (C) The annual risk of progression is 15% in severe NPDR and 45% in very severe NPDR. (D) The stated NVE size threshold is no more than 1/2 disc area."
        }
      ]
    },
    {
      "slug": "epidemiology",
      "title": "Epidemiology",
      "description": "Epidemiology",
      "pages": [
        {
          "id": "retina_5_3",
          "type": "note",
          "label": "Epidemiology",
          "text": "Approximately one-third of people with diabetes have diabetic retinopathy, and one-third of those patients develop vision-threatening complications.\n\nThe term **vision-threatening diabetic retinopathy** is usually taken to refer to PDR or DME, although the textbook does not provide a specific definition.\n\nThe two most important risk factors for diabetic retinopathy in people with diabetes are:\n\n1. Duration of diabetes.\n2. Age at diagnosis of diabetes.\n\nPuberty may precipitate worsening of diabetic retinopathy.\n\n## Findings from the Wisconsin Epidemiologic Study of Diabetic Retinopathy (WESDR)\n\n| Diabetes type | Prevalence of diabetic retinopathy after 20 years |\n|---|---:|\n| Type 1 | 99% |\n| Type 2 | 60% |\n\n| Diabetes type | Prevalence of PDR after 20–25 years |\n|---|---:|\n| Type 1 | 50% |\n| Type 2 | 25% |\n\n| Age at diagnosis | Prevalence of visual acuity below 20/200 |\n|---|---:|\n| Young-onset (<30 years) | 3.6% (86% related to diabetic retinopathy) |\n| Older-onset (≤30 years, as stated in the source) | 1.6% (33% related to diabetic retinopathy) |\n"
        },
        {
          "id": "retina_5_4",
          "type": "mcq",
          "label": "Epidemiology",
          "question": "Which statement about diabetic retinopathy is incorrect?",
          "options": [
            "In type 1 diabetes, screening is not required until 5 years after diagnosis.",
            "The 20-year prevalence of diabetic retinopathy is higher in type 1 than in type 2 diabetes.",
            "Progression to PDR is more common in type 2 than in type 1 diabetes.",
            "The likelihood of severe visual loss is lower in older-onset diabetes."
          ],
          "correctAnswer": 2,
          "explanation": "Option C is correct because it is the incorrect statement. The 20-year prevalence of diabetic retinopathy and the progression to PDR are both higher in type 1 than in type 2 diabetes."
        }
      ]
    },
    {
      "slug": "pathogenesis",
      "title": "Pathogenesis",
      "description": "Pathogenesis",
      "pages": [
        {
          "id": "retina_5_5",
          "type": "note",
          "label": "Pathogenesis",
          "text": "## Temporal sequence of changes\n\nThe initial changes occur in the retinal capillaries:\n\n1. Thickening of the capillary basement membrane.\n2. Selective loss of pericytes.\n3. Capillary occlusion and retinal nonperfusion.\n\nDiabetes is also associated with neuronal changes in the retina:\n\n- Thinning of the inner retina.\n- Impaired retinal neuronal function.\n- Disorganization of the neural tissue.\n\nThe wording of the textbook suggests that, chronologically, retinal thinning is the earliest change and may precede clinically apparent vascular changes. Neural tissue disorganization occurs in the later stages of diabetic retinopathy.\n\nOCTA and adaptive optics scanning laser ophthalmoscopy can detect early changes in both the superficial capillary plexus (SCP) and deep capillary plexus (DCP) in mild diabetic retinopathy. The textbook does not specifically discuss the preclinical stage, although changes at that stage have also been repeatedly reported.\n"
        },
        {
          "id": "retina_5_6",
          "type": "fillBlank",
          "label": "Pathogenesis",
          "text": "Describe the changes in capillary basement membrane thickness and pericyte loss in diabetic retinopathy.",
          "answer": "Capillary basement membrane thickness increases, and pericyte loss is selective."
        },
        {
          "id": "retina_5_7",
          "type": "mcq",
          "label": "Pathogenesis",
          "question": "Which change occurs earliest in diabetic retinopathy?",
          "options": [
            "Impaired retinal ganglion cell (RGC) function.",
            "Microaneurysm formation.",
            "Thinning of the inner retina.",
            "Disorganization of neural tissue."
          ],
          "correctAnswer": 2,
          "explanation": "Option C is correct. Inner retinal thinning is considered the earliest change and may precede clinically detectable vascular changes."
        }
      ]
    },
    {
      "slug": "screening-follow-up",
      "title": "Screening and Follow-up",
      "description": "Screening and Follow-up",
      "pages": [
        {
          "id": "retina_5_8",
          "type": "note",
          "label": "Screening and Follow-up",
          "text": "## Periodic examinations\n\nUnlike type 2 diabetes, clinically significant diabetic retinopathy is uncommon at the time of diagnosis in type 1 diabetes.\n\nPregnancy is associated with progression of diabetic retinopathy; therefore, pregnant patients require closer follow-up. Retinopathy may regress after delivery.\n\n### Recommended initial screening and maximum examination intervals\n\n| Patient group | First examination | Maximum interval between examinations |\n|---|---|---|\n| Type 1 diabetes | 5 years after diagnosis | Annually |\n| Type 2 diabetes | At the time of diagnosis | Annually |\n| Pregnancy, either diabetes type | After conception, during the first trimester | No DR, mild NPDR, or moderate NPDR: 3–12 months; severe NPDR: 1–3 months |\n\nFor treatment of PDR during pregnancy, PRP is preferred over intravitreal anti-VEGF injections.\n\n### Routine follow-up intervals according to diabetic retinopathy severity\n\n| Retinopathy severity | Non-CI-DME absent | Non-CI-DME present |\n|---|---:|---:|\n| No DR or minimal NPDR | 12 months | — |\n| Mild NPDR | 12 months | 4–6 months |\n| Moderate NPDR | 6–12 months | 3–6 months |\n| Severe NPDR | 4 months | 2–4 months |\n| Non-high-risk PDR | 4 months | 2–4 months |\n| HR-PDR | 4 months | 4 months |\n| Inactive/involuted PDR | 6–12 months | 4 months |\n\n**All cases of CI-DME should be followed monthly.**\n"
        },
        {
          "id": "retina_5_9",
          "type": "fillBlank",
          "label": "Screening and Follow-up",
          "text": "Describe the usual course of diabetic retinopathy during pregnancy and after delivery.",
          "answer": "Diabetic retinopathy may progress during pregnancy and regress after delivery."
        },
        {
          "id": "retina_5_10",
          "type": "mcq",
          "label": "Screening and Follow-up",
          "question": "A pregnant patient with diabetes has extensive intraretinal hemorrhages in all four quadrants, no macular edema, and is currently at 4 weeks' gestation. When should the next examination be scheduled?",
          "options": [
            "At 12 weeks' gestation.",
            "At 28 weeks' gestation.",
            "At 34 weeks' gestation.",
            "Both before and after delivery."
          ],
          "correctAnswer": 0,
          "explanation": "Option A is correct. The patient has severe NPDR and should be re-examined in 1–3 months, corresponding approximately to weeks 8–16 of pregnancy."
        },
        {
          "id": "retina_5_11",
          "type": "mcq",
          "label": "Screening and Follow-up",
          "question": "Assuming that each option describes a patient with diabetes who does not have macular edema, which follow-up interval is correctly stated?",
          "options": [
            "Pregnancy with moderate NPDR: in 1–3 months.",
            "Inactive PDR: in 4 months.",
            "HR-PDR: in 2 months.",
            "Moderate NPDR: in 3–6 months."
          ],
          "correctAnswer": 3,
          "explanation": "Option D is correct. (A and B) The source explanation gives 6–12 months. (C) Four months is the stated interval for HR-PDR."
        },
        {
          "id": "retina_5_12",
          "type": "mcq",
          "label": "Screening and Follow-up",
          "question": "Which follow-up recommendation for a patient with diabetic retinopathy is correct?",
          "options": [
            "Mild NPDR with non-CI-DME: in 6–12 months.",
            "HR-PDR with non-CI-DME: in 4 months.",
            "Moderate NPDR without non-CI-DME: in 3–6 months.",
            "Severe NPDR without non-CI-DME: in 2 months."
          ],
          "correctAnswer": 1,
          "explanation": "Option B is correct. (A) The interval is 4–6 months. (C) The interval is 6–12 months. (D) The interval is 4 months."
        }
      ]
    },
    {
      "slug": "systemic-management",
      "title": "Systemic Management",
      "description": "Systemic Management",
      "pages": [
        {
          "id": "retina_5_13",
          "type": "note",
          "label": "Systemic Management",
          "text": "Uncontrolled diabetes, hypertension, hyperlipidemia, diabetic nephropathy, and anemia are associated with a higher prevalence or greater severity of diabetic retinopathy.\n\n**Glycemic control is the most important systemic factor** in managing diabetic retinopathy. The target HbA1c is below 7%. Although HbA1c levels below 6% are associated with a further reduction in progression, this target is not recommended because of the increased risk of mortality.\n\nTwo major studies evaluated systemic factors and intensive glycemic control in diabetic retinopathy:\n\n- **DCCT:** type 1 diabetes.\n- **UKPDS:** type 2 diabetes.\n\nAccording to UKPDS, blood-pressure control is associated with reduced progression of diabetic retinopathy in type 2 diabetes.\n\nPatients with DME and abundant hard exudates should be evaluated with a fasting lipid profile. These exudates may persist long after DME has resolved, but they are not necessarily permanent and may disappear with lipid control.\n\nFenofibrate use in patients with type 2 diabetes is associated with a slower rate of retinopathy progression. This effect is independent of its effect on serum lipid levels.\n\nAspirin does not affect diabetic retinopathy progression, vitreous hemorrhage, or visual acuity.\n\n## Causes of visual loss in diabetic retinopathy\n\nVisual loss may result from:\n\n1. Macular edema.\n2. Macular ischemia.\n3. Ischemic complications, including neovascularization, vitreous hemorrhage, and TRD.\n\nTherefore, visual loss in a patient with diabetic retinopathy is not necessarily caused by macular edema. For example, an enlarged FAZ may be the cause and can be visualized with OCTA.\n"
        },
        {
          "id": "retina_5_14",
          "type": "mcq",
          "label": "Systemic Management",
          "question": "Which statement about the effects of systemic interventions on diabetic retinopathy is incorrect?",
          "options": [
            "Blood-pressure control reduces progression in type 2 diabetes.",
            "Fenofibrate reduces progression by controlling serum lipid levels.",
            "Aspirin does not affect the risk of vitreous hemorrhage.",
            "Lipid control can promote the resorption of macular hard exudates."
          ],
          "correctAnswer": 1,
          "explanation": "Option B is correct because the statement is incorrect. Fenofibrate reduces the progression of diabetic retinopathy through a mechanism that is independent of its lipid-lowering effect."
        }
      ]
    },
    {
      "slug": "npdr-ophthalmic-treatment",
      "title": "Ophthalmic Treatment of NPDR",
      "description": "Ophthalmic Treatment of NPDR",
      "pages": [
        {
          "id": "retina_5_15",
          "type": "note",
          "label": "Ophthalmic Treatment of NPDR",
          "text": "The role of ophthalmic treatment in NPDR is not yet definitive; conventional treatment has primarily focused on PDR. The main findings of the available studies suggest that early PRP may be reasonable when regular follow-up is uncertain. Although anti-VEGF treatment provides anatomic benefits and may improve visual outcomes in the short term, a long-term visual benefit has not been established.\n\n## Panretinal photocoagulation\n\nPRP may be considered in patients with severe or very severe NPDR. Early PRP may be more beneficial in patients with type 2 diabetes and in those who may not have reliable follow-up or adequate systemic control.\n\n## Anti-VEGF therapy\n\nBoth aflibercept and ranibizumab have FDA approval for NPDR without DME. Across NPDR severity levels, anti-VEGF treatment reduces retinopathy severity and the likelihood of vision-threatening complications. The textbook states this broadly; however, the visual benefits appear to be limited to a period of approximately 2 years.\n\nTwo important studies evaluated 2-year outcomes with aflibercept in NPDR:\n\n- **DRCR Protocol W:** reduced the occurrence of CI-DME with vision loss and PDR by approximately one-third.\n- **PANORAMA:** improved retinopathy severity in 50–60% of patients whose baseline severity corresponded to moderately severe to severe NPDR.\n\nBoth studies demonstrated improved anatomic outcomes, but neither showed an additional benefit in visual function after 2 years.\n\nIn patients who have experienced prolonged hyperglycemia, rapid reduction of blood glucose may worsen diabetic retinopathy. This issue has recently received attention with the widespread use of weight-loss medications such as Ozempic and Mounjaro. These patients should be monitored for diabetic retinopathy and NAION.\n\n## Intravitreal steroids\n\nIntravitreal steroids are not used as primary treatment for NPDR or PDR; their use is generally limited to DME. Their use has been associated with simultaneous reductions in nonproliferative retinopathy severity, vitreous hemorrhage, the need for PRP, and the development of neovascularization.\n"
        },
        {
          "id": "retina_5_16",
          "type": "mcq",
          "label": "Ophthalmic Treatment of NPDR",
          "question": "Which intervention is not associated with a reduction in the likelihood of vitreous hemorrhage?",
          "options": [
            "Early PRP.",
            "Early anti-VEGF treatment.",
            "Intravitreal steroids.",
            "Aspirin."
          ],
          "correctAnswer": 3,
          "explanation": "Option D is correct."
        },
        {
          "id": "retina_5_17",
          "type": "mcq",
          "label": "Ophthalmic Treatment of NPDR",
          "question": "A 54-year-old patient with diabetes and an HbA1c of 9.2% presents with extensive retinal hemorrhages in all four quadrants and venous beading in one quadrant in the right eye. The left eye has only microaneurysms and scattered hemorrhages. There is no macular edema. Which statement is correct?",
          "options": [
            "The right eye has a 45% annual risk of progression to PDR.",
            "Early scatter photocoagulation may be considered for both eyes.",
            "The patient should be followed up in 6 months.",
            "The HbA1c should be reduced to below 6%."
          ],
          "correctAnswer": 1,
          "explanation": "Option B is correct. The right eye has severe NPDR because it meets only the IRH criterion involving all four quadrants. The left eye has moderate NPDR. (A) The annual risk of progression to PDR is 15%. (B) Early PRP may be considered in severe or very severe NPDR, particularly in type 2 diabetes. (C) Follow-up should be based on the worse eye; severe NPDR requires follow-up within 4 months. (D) Reducing HbA1c below 6% is associated with a risk of mortality; the recommended target is below 7%."
        }
      ]
    },
    {
      "slug": "pdr-medical-treatment",
      "title": "Medical Treatment of PDR",
      "description": "Medical Treatment of PDR",
      "pages": [
        {
          "id": "retina_5_18",
          "type": "note",
          "label": "Medical Treatment of PDR",
          "text": "Treatment should be initiated immediately in HR-PDR. In contrast, treatment may be deferred in non-high-risk PDR and in peripheral neovascularization without vitreous hemorrhage.\n\nAnti-VEGF agents are used in the treatment of NVI and neovascular glaucoma (NVG), but the effects of PRP are more durable, lasting for decades. In the discussion of NVI treatment, the textbook states that anti-VEGF should be considered only as a temporary measure until PRP can be performed.\n\nAnti-VEGF may also be injected approximately one week before vitrectomy to reduce PDR-related complications.\n"
        },
        {
          "id": "retina_5_19",
          "type": "mcq",
          "label": "Medical Treatment of PDR",
          "question": "Which of the following requires immediate therapeutic intervention?",
          "options": [
            "NVD measuring 1/3 disc area.",
            "Peripheral NVE without vitreous hemorrhage.",
            "NVE measuring 1/3 disc area with vitreous hemorrhage.",
            "An isolated NVI tuft at the pupillary margin."
          ],
          "correctAnswer": 0,
          "explanation": "Option A is correct. The key reason for identifying HR-PDR is that it requires immediate treatment. Among the listed options, only (A) meets the stated HR-PDR criterion. Option (D) does not require treatment."
        }
      ]
    },
    {
      "slug": "anti-vegf-follow-up-pdr-dme",
      "title": "Follow-up After Anti-VEGF Treatment",
      "description": "Follow-up After Anti-VEGF Treatment",
      "pages": [
        {
          "id": "retina_5_20",
          "type": "note",
          "label": "Follow-up After Anti-VEGF Treatment",
          "text": "The textbook presents a follow-up flowchart in Figure 8-5. The following definitions and follow-up points are important.\n\n## Definitions\n\n- **Stable PDR:** no progression or regression of neovascularization after two anti-VEGF injections.\n- **Resolved PDR:** improvement in any form of neovascularization, including fibrovascular proliferation.\n- **Stable DME:** no progression or regression, defined as a change of no more than 10% in central OCT thickness or no more than 5 letters in visual acuity.\n- **Resolved DME:** normal central macular thickness (CMT) and visual acuity of 20/20 or better.\n\nThe term **stable DME** is generally used to compare two consecutive injections. In contrast, **persistent DME** describes a condition that has not improved despite 6 months of regular injections.\n\n## Follow-up schedule\n\n- Patients treated with anti-VEGF for DME or PDR should be re-examined after 1 month.\n- If improvement in DME or neovascularization is confirmed 1 month after injection, the examination should be repeated 1 month later.\n- If there is no recurrence or worsening of DME or neovascularization at two consecutive visits, follow-up intervals may be extended. The interval is first increased to 2 months and then to 4 months; longer intervals are not recommended.\n\nThis schedule is based on the DRCR protocol. The textbook also states that patients with PDR treated with anti-VEGF instead of PRP should be examined approximately monthly for 1–2 years.\n"
        }
      ]
    },
    {
      "slug": "pdr-laser-treatment",
      "title": "Nonpharmacologic Treatment of PDR",
      "description": "Nonpharmacologic Treatment of PDR",
      "pages": [
        {
          "id": "retina_5_21",
          "type": "note",
          "label": "Nonpharmacologic Treatment of PDR",
          "text": "## Panretinal photocoagulation\n\nPRP is performed using up to 1,000 laser spots, each 500 μm in size, with an argon green or green-blue laser. The burns are spaced approximately one-half of a laser-burn width apart.\n\nThe proposed mechanisms are:\n\n1. Reduced oxygen consumption through destruction of ischemic retinal tissue.\n2. Increased oxygen diffusion from the choroid through the laser scars.\n\nAccording to **DRCR.net Protocol F**, long-term visual outcomes do not differ between PRP performed in one session and PRP divided into multiple sessions.\n\nAutomated pattern-scanning laser has a lower effect per spot than conventional laser.\n\nAnti-VEGF treatment produces more rapid regression of neovascularization and helps prevent DME. Therefore, it may be used as neoadjuvant treatment before PRP.\n"
        },
        {
          "id": "retina_5_22",
          "type": "mcq",
          "label": "Nonpharmacologic Treatment of PDR",
          "question": "Which statement about PRP is correct?",
          "options": [
            "Early PRP is more effective in type 1 diabetes.",
            "Dividing PRP into three sessions provides better long-term outcomes than performing it in one session.",
            "More laser spots may be required with pattern PRP than with conventional PRP to achieve a similar effect.",
            "When DME is present, anti-VEGF injection should be performed after laser treatment."
          ],
          "correctAnswer": 2,
          "explanation": "Option C is correct. (A) Early PRP is more beneficial in type 2 diabetes, whereas early vitrectomy is more beneficial in type 1 diabetes. (B) There is no difference between PRP performed in three sessions and PRP performed in one session. (C) Pattern-scanning laser has a lower effect than conventional laser and may therefore require more spots. (D) PRP may worsen DME; anti-VEGF is preferably administered before PRP to provide a protective effect."
        }
      ]
    },
    {
      "slug": "vitrectomy-indications-pdr",
      "title": "Indications for Vitrectomy in PDR",
      "description": "Indications for Vitrectomy in PDR",
      "pages": [
        {
          "id": "retina_5_23",
          "type": "note",
          "label": "Indications for Vitrectomy in PDR",
          "text": "Indications for vitrectomy in PDR include:\n\n- Non-clearing vitreous hemorrhage.\n- Recurrent, significant vitreous hemorrhage despite maximal PRP.\n- Dense subhyaloid hemorrhage in the premacular region.\n- TRD threatening the macula.\n- Combined retinal detachment (CRD).\n- Red blood cell-induced (erythroclastic) glaucoma and ghost-cell glaucoma.\n- NVI with media opacity that prevents PRP.\n\nTRD may remain stable for years. Therefore, treatment is recommended only when the macula is involved or threatened.\n\nVitreous hemorrhage in a monocular patient, or bilateral vitreous hemorrhage, is an indication for vitrectomy (see Chapter 19). In cases of bilateral hemorrhage, prompt surgery in one eye may be needed to restore visual function.\n"
        }
      ]
    },
    {
      "slug": "nvi-treatment",
      "title": "Indications for Treatment of NVI",
      "description": "Indications for Treatment of NVI",
      "pages": [
        {
          "id": "retina_5_24",
          "type": "note",
          "label": "Indications for Treatment of NVI",
          "text": "Not all cases of NVI require treatment. Small, tuft-like vessels at the pupillary border do not require treatment; these patients may be monitored with slit-lamp examination and gonioscopy.\n\nIndications for treatment include:\n\n- Continuous neovascularization at the pupil and iris collarette, with or without NVA.\n- NVI accompanied by peripheral NVE or extensive areas of nonperfusion on wide-field fluorescein angiography.\n\nPRP is the definitive treatment for the other listed situations.\n"
        },
        {
          "id": "retina_5_25",
          "type": "mcq",
          "label": "Indications for Treatment of NVI",
          "question": "Which finding can be monitored without treatment?",
          "options": [
            "Vascular tufts at the pupillary margin.",
            "Neovascularization of the iris collarette.",
            "Angle neovascularization.",
            "Iris neovascularization with retinal nonperfusion on angiography."
          ],
          "correctAnswer": 0,
          "explanation": "Option A is correct. Small, tuft-like NVI at the pupillary border can be monitored. The definitive treatment for the other listed findings is PRP."
        }
      ]
    },
    {
      "slug": "early-late-vitrectomy-vh",
      "title": "Early versus Late Vitrectomy for Vitreous Hemorrhage",
      "description": "Early versus Late Vitrectomy for Vitreous Hemorrhage",
      "pages": [
        {
          "id": "retina_5_26",
          "type": "note",
          "label": "Early versus Late Vitrectomy for Vitreous Hemorrhage",
          "text": "The key findings in this section are based on the **Diabetic Retinopathy Vitrectomy Study (DRVS)**. In that study, early vitrectomy was defined as surgery performed 1–6 months after vitreous hemorrhage, whereas late vitrectomy was defined as surgery performed 1 year after vitreous hemorrhage.\n\nEarly vitrectomy is preferred in the following situations:\n\n- Type 1 diabetes with severe vitreous hemorrhage.\n- Vitreous hemorrhage in a patient without a history of PRP.\n- Severe bilateral vitreous hemorrhage; prompt surgery in one eye is recommended.\n\nIn type 2 diabetes or mixed populations, no difference was observed between early and late vitrectomy.\n\nIn **DRCR.net Protocol AB**, vitrectomy and aflibercept treatment produced similar visual acuity outcomes at month 6 and month 12 (with similar longer-term outcomes). However, visual recovery was faster after vitrectomy during the first 4–12 weeks.\n"
        },
        {
          "id": "retina_5_27",
          "type": "fillBlank",
          "label": "Early versus Late Vitrectomy",
          "text": "In which diabetes type is early PRP more beneficial, and in which type is early vitrectomy more beneficial?",
          "answer": "Early PRP is more beneficial in type 2 diabetes; early vitrectomy is more beneficial in type 1 diabetes."
        },
        {
          "id": "retina_5_28",
          "type": "mcq",
          "label": "Early versus Late Vitrectomy",
          "question": "In which patient would you not recommend vitrectomy?",
          "options": [
            "A 21-year-old patient with type 1 diabetes and severe vitreous hemorrhage in the right eye, without a history of PRP.",
            "A 65-year-old patient with diabetes and bilateral vitreous hemorrhage.",
            "A 47-year-old woman with TRD over the superotemporal arcade in the left eye, accompanied by a break and a convex retinal contour.",
            "A 52-year-old woman with type 2 diabetes, unilateral vitreous hemorrhage, and a history of two previous PRP sessions."
          ],
          "correctAnswer": 3,
          "explanation": "Option D is correct. (A and D) Patients with type 1 diabetes and severe vitreous hemorrhage, particularly those who have previously undergone PRP, may benefit from early vitrectomy. (B) In bilateral vitreous hemorrhage, prompt vitrectomy in one eye may be needed to restore visual function. (C) In CRD, a break develops in the retina because of TRD, and the previously concave configuration becomes convex. This patient should undergo vitrectomy because of CRD and macular threat."
        }
      ]
    },
    {
      "slug": "diabetic-papillopathy",
      "title": "Diabetic Papillopathy",
      "description": "Diabetic Papillopathy",
      "pages": [
        {
          "id": "retina_5_29",
          "type": "note",
          "label": "Diabetic Papillopathy",
          "text": "Diabetic papillopathy may occur unilaterally or bilaterally and at any severity of diabetic retinopathy. It is usually associated with a good prognosis without treatment.\n\nDiabetic papillopathy may also be associated with DME.\n\n**Risk factors:**\n\n- A small cup-to-disc ratio (CDR).\n- Rapid reduction in blood glucose levels.\n"
        }
      ]
    },
    {
      "slug": "dme-general",
      "title": "Diabetic Macular Edema",
      "description": "Diabetic Macular Edema",
      "pages": [
        {
          "id": "retina_5_30",
          "type": "note",
          "label": "Diabetic Macular Edema",
          "text": "DME may occur at any severity of diabetic retinopathy. CI-DME is associated with visual loss, whereas visual loss is not expected in non-CI-DME.\n\nAngiographic leakage may be present even in the absence of retinal thickening.\n\nSlit-lamp examination and OCT are the best tools for detecting macular thickening.\n\nDME may have either of two patterns:\n\n- **Focal DME:** localized leakage from a microaneurysm.\n- **Diffuse DME:** cystoid macular edema (CME) resulting from widespread breakdown of the blood-retinal barrier.\n\nThere is no difference in treatment response between focal and diffuse DME.\n"
        },
        {
          "id": "retina_5_31",
          "type": "fillBlank",
          "label": "Diabetic Macular Edema",
          "text": "Compare the treatment response of focal and diffuse DME.",
          "answer": "The treatment response is similar in focal and diffuse DME."
        }
      ]
    },
    {
      "slug": "csme",
      "title": "Clinically Significant Diabetic Macular Edema",
      "description": "Clinically Significant Diabetic Macular Edema",
      "pages": [
        {
          "id": "retina_5_32",
          "type": "note",
          "label": "Clinically Significant Diabetic Macular Edema",
          "text": "CSME is an older term, defined before the introduction of OCT, to identify an indication for focal photocoagulation. With the introduction of OCT and anti-VEGF therapy, both the term CSME and focal photocoagulation have become largely obsolete.\n\nCSME was defined by the presence of any one of the following:\n\n1. Retinal thickening within 500 μm of the center of the macula.\n2. Hard exudates within 500 μm of the center of the macula, accompanied by adjacent retinal thickening.\n3. An area of retinal thickening greater than 1 disc area, located within 1 disc diameter of the center of the macula.\n\nCases of DME without visual loss may be followed closely without therapeutic intervention.\n"
        },
        {
          "id": "retina_5_33",
          "type": "mcq",
          "label": "Clinically Significant Diabetic Macular Edema",
          "question": "Which of the following is an indication for macular photocoagulation according to the CSME definition?",
          "options": [
            "An increase in retinal thickness of more than 500 μm outside the center of the macula.",
            "A central macular thickness of 400 μm.",
            "Retinal thickening over an area of 1 disc area, located 2 disc diameters from the center of the macula.",
            "Hard exudates within 500 μm of the center of the macula, with adjacent edema."
          ],
          "correctAnswer": 3,
          "explanation": "Option D is correct. None of the other options meets the definition of CSME."
        }
      ]
    },
    {
      "slug": "anti-vegf-dme",
      "title": "Anti-VEGF Therapy in DME",
      "description": "Anti-VEGF Therapy in DME",
      "pages": [
        {
          "id": "retina_5_34",
          "type": "note",
          "label": "Anti-VEGF Therapy in DME",
          "text": "Anti-VEGF agents are currently the first-line treatment for DME. Several key studies were designed to address the major questions regarding their efficacy and safety.\n\n## Efficacy and safety: RISE and RIDE\n\nSuccessful outcomes with ranibizumab and aflibercept have been reported in the treatment of DME.\n\n## Anti-VEGF versus focal/grid laser, with or without triamcinolone: VIVID, VISTA, and DRCR.net Protocol I\n\n**DRCR.net Protocol I:** Visual acuity was better in the ranibizumab group than in the focal/grid laser with or without intravitreal triamcinolone groups at 1- and 2-year follow-up. Ranibizumab was also associated with long-term benefits. Even after injections were stopped, visual acuity at year 5 was similar to visual acuity at year 1.\n\n**VIVID and VISTA:** Aflibercept was superior to focal photocoagulation over 148 weeks.\n\n## Comparison of different anti-VEGF agents: DRCR.net Protocol T and Protocol AC\n\n**DRCR.net Protocol T:** There was no difference among anti-VEGF agents when baseline visual acuity was better than 20/50. However, when baseline visual acuity was 20/50 or worse, the choice of anti-VEGF agent mattered.\n\n- **Aflibercept versus bevacizumab:** better visual acuity in the aflibercept group at 1 and 2 years.\n- **Aflibercept versus ranibizumab:** better visual acuity in the aflibercept group at 1 year, with similar results at 2 years.\n\nThe likelihood of gaining at least 10 letters of visual acuity was higher in all three groups among patients with lower baseline visual acuity.\n\n## DRCR.net Protocol AC\n\nProtocol AC showed that treatment can be initiated with bevacizumab without compromising outcomes, with a switch to aflibercept if the response is suboptimal. In other words, aflibercept monotherapy and initial bevacizumab followed by a switch to aflibercept when necessary produced similar 2-year outcomes.\n\nThe incidence of endophthalmitis after anti-VEGF injection is approximately **1:1,000**.\n\nUnlike systemic anti-VEGF therapy, intravitreal anti-VEGF use has not been associated with systemic thromboembolic complications.\n"
        },
        {
          "id": "retina_5_35",
          "type": "fillBlank",
          "label": "Anti-VEGF Therapy in DME",
          "text": "Name the two studies that evaluated the efficacy and safety of ranibizumab and aflibercept injections in DME.",
          "answer": "RISE and RIDE."
        },
        {
          "id": "retina_5_36",
          "type": "fillBlank",
          "label": "Anti-VEGF Therapy in DME",
          "text": "Which DRCR.net study compared ranibizumab with photocoagulation?",
          "answer": "DRCR.net Protocol I."
        },
        {
          "id": "retina_5_37",
          "type": "fillBlank",
          "label": "Anti-VEGF Therapy in DME",
          "text": "Which two studies compared aflibercept with focal photocoagulation?",
          "answer": "VIVID and VISTA."
        },
        {
          "id": "retina_5_38",
          "type": "fillBlank",
          "label": "Anti-VEGF Therapy in DME",
          "text": "Which two DRCR.net protocols compared anti-VEGF treatment strategies or agents?",
          "answer": "DRCR.net Protocol T and Protocol AC."
        },
        {
          "id": "retina_5_39",
          "type": "fillBlank",
          "label": "Anti-VEGF Therapy in DME",
          "text": "How does lower baseline visual acuity affect the likelihood of visual improvement after anti-VEGF treatment?",
          "answer": "Lower baseline visual acuity increases the likelihood of visual improvement by at least 10 letters."
        },
        {
          "id": "retina_5_40",
          "type": "mcq",
          "label": "Anti-VEGF Therapy in DME",
          "question": "Which statement about anti-VEGF studies in patients with DME is correct?",
          "options": [
            "Aflibercept produces better visual acuity than ranibizumab for up to 2 years after treatment initiation.",
            "Starting treatment with bevacizumab and switching to aflibercept when necessary does not change the 2-year prognosis.",
            "DRCR.net Protocol I compared the effects of different anti-VEGF agents.",
            "The effects of different anti-VEGF agents differ significantly only when visual acuity is 20/100 or worse."
          ],
          "correctAnswer": 1,
          "explanation": "Option B is correct and reflects the findings of DRCR.net Protocol AC. (A) The superiority of aflibercept over ranibizumab was reported only during the first year; superiority over bevacizumab was reported during the first 2 years. (C) Protocol T is the relevant comparison. Protocol I compared ranibizumab with laser, with or without intravitreal triamcinolone. (D) Differences among anti-VEGF agents were significant when visual acuity was 20/50 or worse."
        }
      ]
    },
    {
      "slug": "corticosteroids-dme",
      "title": "Corticosteroids in DME",
      "description": "Corticosteroids in DME",
      "pages": [
        {
          "id": "retina_5_41",
          "type": "note",
          "label": "Corticosteroids in DME",
          "text": "Corticosteroids are a second-line treatment for DME, but their benefits may be masked by adverse effects such as cataract.\n\nWithout considering lens status, the overall efficacy of treatments based on the DRCR.net Protocol B and Protocol I studies appears to follow this order:\n\n**Anti-VEGF > focal/grid laser > triamcinolone ± focal/grid laser**\n\nEven in cases of persistent CI-DME that have received 6 anti-VEGF injections, combined steroid and anti-VEGF treatment provides better anatomic outcomes than continued anti-VEGF monotherapy, but does not produce greater visual improvement.\n\nThe results differ in pseudophakic patients. In these patients:\n\n**Anti-VEGF = steroid injection > focal/grid laser**\n"
        }
      ]
    },
    {
      "slug": "focal-grid-laser-dme",
      "title": "Macular Focal/Grid Laser Photocoagulation",
      "description": "Macular Focal/Grid Laser Photocoagulation",
      "pages": [
        {
          "id": "retina_5_42",
          "type": "note",
          "label": "Macular Focal/Grid Laser Photocoagulation",
          "text": "## Relative indications\n\nThe following are considered reasonable options rather than definitive indications:\n\n- Adjunctive treatment in refractory DME.\n- Noncentral focal leakage.\n- A likelihood that the patient will not adhere to follow-up.\n\nThe textbook does not define any of these three situations as an absolute indication.\n\nIn the ETDRS study, cases of DME that did not meet the CSME criteria did not benefit from photocoagulation. In CSME, focal photocoagulation reduced the risk of moderate visual loss, increased the likelihood of visual improvement, and caused a mild reduction in visual field.\n\nExtensive perifoveal capillary nonperfusion and hard exudates at the fovea are associated with a poorer visual prognosis in patients with DME.\n\n## Laser photocoagulation parameters\n\n| Parameter | Recommended value |\n|---|---|\n| Spot size | 50–100 μm |\n| Duration | ≤0.1 second |\n| Wavelength | Green or yellow |\n| Distance from the macula | 500–3,000 μm |\n| Spacing between burns | 1 burn width |\n\nLaser spots should be at least 500 μm from the temporal optic disc and from the center of the macula.\n\nTreatment sessions are spaced 16 weeks apart. Once macular edema improves or the leaking microaneurysms have resolved, no further laser treatment is required.\n\nMicropulse laser may provide an effect similar to photocoagulation with fewer adverse effects.\n\nPhotocoagulation of peripheral nonperfused areas does not improve DME.\n"
        }
      ]
    },
    {
      "slug": "vitrectomy-dme",
      "title": "Vitrectomy With or Without ILM Peeling in DME",
      "description": "Vitrectomy With or Without ILM Peeling in DME",
      "pages": [
        {
          "id": "retina_5_43",
          "type": "note",
          "label": "Vitrectomy With or Without ILM Peeling in DME",
          "text": "Vitrectomy, with or without internal limiting membrane (ILM) peeling, is performed particularly in cases accompanied by an epiretinal membrane (ERM) or vitreomacular traction (VMT).\n\nStudies such as **DRCR.net Protocol D** showed that the benefit is limited to anatomic improvement and does not translate into improved visual acuity.\n"
        }
      ]
    },
    {
      "slug": "cataract-surgery-dme",
      "title": "Cataract Surgery and DME",
      "description": "Cataract Surgery and DME",
      "pages": [
        {
          "id": "retina_5_44",
          "type": "note",
          "label": "Cataract Surgery and DME",
          "text": "Cataract surgery is associated with a risk of increased diabetic retinopathy severity and postoperative DME. Two studies addressed this issue.\n\n## DRCR.net Protocol Q\n\nThis study included patients without DME before cataract surgery. The risk factors for postoperative DME were:\n\n1. A history of previously treated DME.\n2. Non-CI-DME before surgery.\n\n## DRCR.net Protocol P\n\nThis study included patients with DME before cataract surgery. It showed that surgery was associated with a risk of significant visual loss and DME progression in a small percentage of eyes. Therefore, treatment of DME before surgery is recommended.\n\nScatter photocoagulation is recommended before cataract surgery, when feasible, in patients with PDR or severe NPDR.\n\nIn patients with diabetic retinopathy, silicone intraocular lenses should preferably be avoided because vitrectomy may be required in the future. Because of maculopathy, these patients are also not ideal candidates for multifocal lenses.\n"
        }
      ]
    },
    {
      "slug": "key-dr-studies",
      "title": "Studies Related to Diabetic Retinopathy",
      "description": "Studies Related to Diabetic Retinopathy",
      "pages": [
        {
          "id": "retina_5_45",
          "type": "note",
          "label": "Studies Related to Diabetic Retinopathy",
          "text": "## Major studies\n\n| Study | Population | Key findings |\n|---|---|---|\n| **DCCT** | Type 1 diabetes, with or without NPDR | Intensive glycemic control reduces both the development and progression of diabetic retinopathy. |\n| **UKPDS** | Newly diagnosed type 2 diabetes, with or without hypertension | Intensive glycemic control using sulfonylureas (chlorpropamide, glibenclamide, glipizide) and insulin reduces retinopathy progression. Sulfonylurea use was not associated with an increased risk of cardiovascular disease. Intensive blood-pressure control with an ACE inhibitor or a beta-blocker produced a similar reduction in retinopathy progression. |\n| **DRS** | PDR or bilateral severe NPDR with visual acuity ≤20/100 | Photocoagulation reduced the risk of severe visual loss over 5 years, particularly in patients with HR-PDR. |\n| **ETDRS** | Mild NPDR to early PDR | Focal photocoagulation for DME reduced the risk of moderate visual loss, increased the likelihood of moderate visual gain, and reduced CMT. |\n\nIn ETDRS, **moderate visual loss** was defined as a doubling of the visual angle compared with baseline, whereas **moderate visual gain** was defined as a halving of the visual angle.\n\nEarly scatter photocoagulation in severe NPDR was associated with a reduced risk of severe visual loss, defined as visual acuity below 20/200 for at least 4 months.\n\nAspirin use reduced only the risk of mortality and cardiovascular disease. It had no effect on retinopathy progression, vitreous hemorrhage, or visual acuity.\n"
        }
      ]
    },
    {
      "slug": "drcr-trials",
      "title": "DRCR.net Protocols",
      "description": "DRCR.net Protocols",
      "pages": [
        {
          "id": "retina_5_46",
          "type": "note",
          "label": "DRCR.net Protocols",
          "text": "| Protocol | Population | Key findings |\n|---|---|---|\n| **B** | CI-DME | Focal/grid photocoagulation was superior to intravitreal triamcinolone over 2 years. |\n| **D** | DME with VMT | Vitrectomy improved anatomic outcomes without functional benefit. |\n| **I** | DME | Ranibizumab plus focal/grid photocoagulation was superior to focal/grid photocoagulation with or without intravitreal triamcinolone. Immediate photocoagulation was not superior to deferred photocoagulation. |\n| **P** | Cataract with CI-DME | A small proportion of patients with DME experienced significant visual loss after cataract surgery. |\n| **Q** | Cataract without CI-DME | Risk factors for postoperative CI-DME were a history of previously treated DME and non-CI-DME before surgery. |\n| **S** | PDR | Comparison of ranibizumab with immediate PRP: visual acuity was better at 2 years and similar at 5 years; peripheral visual field was better at 5 years; DME incidence was lower at 5 years; and the need for vitrectomy was lower at 5 years. |\n| **T** | DME | Visual improvement was similar among aflibercept, bevacizumab, and ranibizumab when baseline visual acuity was better than 20/50. Aflibercept was superior to bevacizumab after 2 years and superior to ranibizumab during year 1; aflibercept and ranibizumab had similar results in year 2. |\n| **Tx** | DME | Visual acuity decreased by approximately 5 letters from year 2 to year 5, while CMT remained stable during the same period. |\n| **U** | Persistent CI-DME after anti-VEGF | After 6 months, CMT was better with dexamethasone plus ranibizumab than with ranibizumab alone, while visual acuity was similar between the groups. |\n| **V** | CI-DME with visual acuity ≤20/25 | Two-year visual acuity outcomes were similar with aflibercept, laser, and observation. |\n| **W** | Moderate-to-severe NPDR | Preventive aflibercept injections during the NPDR stage reduced vision-threatening complications (PDR or CI-DME), but did not improve visual acuity compared with therapeutic aflibercept given after the development of PDR or CI-DME. |\n| **AB** | Vitreous hemorrhage | Visual outcomes were similar with aflibercept and vitrectomy at month 6 and year 2, but visual recovery was faster in the vitrectomy group. |\n| **AC** | CI-DME | Visual outcomes were similar with aflibercept monotherapy and an approach that began with bevacizumab and switched to aflibercept if visual improvement was suboptimal. |\n"
        }
      ]
    }
  ]
};
