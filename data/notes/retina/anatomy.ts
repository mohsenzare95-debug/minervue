//data\notes\retina\anatomy.ts
import type { Note } from "@/shared/types/note";

// =====================================================
// CHAPTER 1: ANATOMY
// =====================================================
export const anatomy: Note = {
  key: "anatomy",
  title: "Anatomy",
  chapter: 1,

  sections: [
    // VITREOUS
    {
      slug: "vitreous",
      title: "Vitreous",
      description: "Vitreous anatomy for ophthalmology board review: composition, core and cortex, vitreous base, firm vitreoretinal adhesions and surgical relevance.",
      images: [
  {
     id: "ora-serrata-landmarks",
    src: "/images/retina/chapter-1/ora-serrata.jpeg",
     alt: "Anatomical variations and landmarks of the ora serrata",
    title: "Ora Serrata Landmarks",
    caption:
      "Illustration of the vitreous base, its anterior and posterior borders, and the major vitreoretinal attachment sites.",
  },
],
      pages: [
        {
          id: "retina_1_1",
          type: "note",
          label: "Vitreous",
          text: `
The vitreous is composed of **water, collagen, and hyaluronic acid**. The vitreous body is divided into two topographic zones:

* **Center** (core)
* **Periphery** (cortex)

---

**Vitreous base:** a zone extending from **2 mm anterior** to the ora serrata to **3–4 mm posterior** to it, where the vitreous is firmly attached to the anterior retina and the posterior pars plana. It is important both in the formation of retinal breaks and during vitrectomy.

[[image:ora-serrata-landmarks]]
[SIREN] The vitreous **cannot be peeled** at the vitreous base during vitrectomy, so a maneuver called **shaving** is performed instead. It should be directed anteriorly, not toward the posterior pole. (Chapter 15)

[SIREN] The **posterior border of the vitreous base** lies between the ora serrata and the equator. This is where **most retinal tears** occur.

---

**The vitreous is firmly attached to:**

* Posterior lens capsule
* Vitreous base
* Optic disc margin
* Fovea
* Retinal vessels
* Edges of lattice degeneration
* Chorioretinal scars

---

[BRAIN] Collagen is **denser in the cortical vitreous** than in the central vitreous. This contributes to vitreous adhesion to adjacent structures.

[BRAIN] Macromolecules such as **laminin** and **fibronectin** bind vitreous collagen fibers to the **ILM**. Intravitreal agents such as **ocriplasmin** weaken these attachments and induce **PVD**. (Fundamentals, Chapter 11)`,
        },
        {
          id: "retina_1_2",
          type: "fillBlank",
          label: "Vitreous",
          text: `The vitreous base extends from ______ anterior to the ora serrata to ______ posterior to it.`,
          answer: `2 mm; 3–4 mm`,
        },
      ],
    },

    // VITREOUS LANDMARKS
    {
      slug: "vitreous-landmarks",
      title: "Vitreous Landmarks",
      description: "Anterior vitreous landmarks explained: Wieger ligament, patellar fossa, Berger space, Cloquet canal and the area of Martegiani.",
      images: [
  {
    id: "anterior-hyaloid-landmarks",
    src: "/images/retina/chapter-1/ant-hyaloid-landmarks.jpeg",
    alt: "Anterior hyaloid and anterior vitreous anatomical landmarks",
    title: "Anterior Hyaloid Landmarks",
    caption:
      "Anatomical illustration of the anterior vitreous, including the Wieger ligament, patellar fossa, Berger space, and Cloquet canal.",
  },
],
      pages: [
        {
          id: "retina_1_3",
          type: "note",
          label: "Vitreous Landmarks",
          text: `
The anterior vitreous has several landmarks:

* **Wieger ligament:** attachment of the condensed collagen of the anterior vitreous surface to the posterior lens capsule.
* **Patellar fossa:** the indentation of the anterior vitreous behind the posterior lens surface.
* **Berger space:** the space between the peripheral posterior lens and the anterior cortical vitreous, bordered by the Wieger ligament.

---
[[image:anterior-hyaloid-landmarks]]

**Making sense of these terms**

Part of the anterior vitreous around the posterior capsule becomes condensed and ligament-like and adheres firmly to the capsule; hence the name **Wieger ligament**. The anterior hyaloid face also becomes concave, and this curve is called the **patellar fossa**.

The confusing part is the textbook definition of the Berger space. After the hyaloid artery regresses, it leaves a channel in the vitreous called the **Cloquet canal**. The Berger space appears to be comparable to the **area of Martegiani**: the area of Martegiani is like the entrance of this canal at the optic disc, and the Berger space is like its exit at the lens, surrounded by the Wieger ligament.

This matches our surgical experience. It explains why the vitreous does not necessarily prolapse when the posterior capsule opens: the Berger space may act as a potential space separating the capsule from the anterior vitreous surface.

[WARNING] However, Figure 1-1 of the source textbook labels the Berger space **peripheral** to the Wieger ligament, and the text describes it as a potential space between the peripheral posterior lens and the anterior cortical gel, bordered by that ligament. This wording has persisted through several editions, so it is best to memorize it.`,
        },
        {
          id: "retina_1_4",
          type: "fillBlank",
          label: "Vitreous Landmarks",
          text: `The firm attachment between the anterior vitreous and the posterior lens capsule is called the ______.`,
          answer: `Wieger ligament`,
        },
        {
          id: "retina_1_5",
          type: "mcq",
          label: "Vitreous Landmarks",
          question: "What is the name of the potential space between the peripheral posterior lens and the anterior cortical vitreous?",
          options: ["Wieger", "Berger", "Patellar", "Martegiani"],
          correctAnswer: 1,
          explanation: `The **Berger space** is the correct answer.

[SIREN] Exam questions do not always include the words *ligament*, *space*, or *fossa*. You may be expected to recall the **eponym** of each vitreous landmark.`,
        },
      ],
    },

    // MACULAR ANATOMY
    {
      slug: "macular-anatomy",
      title: "Macular Anatomy",
      description: "Macular anatomy made simple: anatomic vs histologic definitions, umbo, foveola, fovea, parafovea, perifovea and macular xanthophyll pigments.",
      images: [
  {
    id: "macular-anatomy",
    src: "/images/retina/chapter-1/macular-anatomy.png",
    alt: "Anatomical zones of the macula",
    title: "Macular Anatomical Zones",
    caption:
      "Schematic representation of the macular regions, including the umbo, foveola, fovea, parafovea, and perifovea.",
  },
],
      pages: [
        {
          id: "retina_1_6",
          type: "note",
          label: "Macular Anatomy",
          text: `
The macula has an anatomic and a histologic definition.

* **Anatomic:** the area between the temporal vascular arcades, **5.5 mm** in diameter.
* **Histologic:** the part of the retina with **at least 2 layers of ganglion cells**.

---
[[image:macular-anatomy]]
[BRAIN] **Carotenoids** are a family of natural pigments. Their oxygenated forms are called **xanthophylls** (*xanthos* = yellow). **Lutein** and **zeaxanthin** are two xanthophylls found in the inner retinal layers. The body cannot synthesize them; they come from foods such as spinach and egg yolk. They act as **antioxidants** and **short-wavelength light filters**. This is why the fovea appears centrally **hypoautofluorescent** on blue-light FAF.

---

**Zones of the macula, from center to periphery**

| Zone | Histologic feature | Diameter / width |
|---|---|---|
| **Umbo** | Elongated cone photoreceptors | 150–200 µm |
| **Foveola** | Lateral displacement of INL and GCL; no rods | 350 µm (slightly smaller than the FAZ) |
| **Fovea** | Cone photoreceptors only | 1.5 mm |
| **Parafovea** | Maximum thickness of GCL, INL, and OPL | 0.5-mm ring around the fovea |
| **Perifovea** | – | 1.5-mm ring around the parafovea |

---

[SIREN] The foveola has **no ganglion cells** and no other nucleated cells such as Müller cells. (Fundamentals, Chapter 11)

[WARNING] The section *Retinal Layers and Neurosensory Elements* states that the foveola has no rods and that the fovea consists only of photoreceptors and Müller cell processes. This is not wrong, but it may suggest that the fovea contains rods, whereas both the fovea and foveola lack them.

[DOT] The **umbo** corresponds to the **fixation light reflex**.`,
        },
        {
          id: "retina_1_7",
          type: "fillBlank",
          label: "Macular Anatomy",
          text: `The macula is the part of the retina that has at least ______ layers of ganglion cells.`,
          answer: `2`,
        },
        {
          id: "retina_1_8",
          type: "mcq",
          label: "Macular Anatomy",
          question: "Which of the following statements is **correct**?",
          options: [
            "The peripheral retina has more than two layers of ganglion cells.",
            "The umbo has a diameter of 350 µm.",
            "The parafovea is a 1.5-mm ring around the perifovea.",
            "The parafovea is the thickest part of the macula.",
          ],
          correctAnswer: 3,
          explanation: `**(A)** Only the macula has two or more layers of ganglion cells. **(B)** The umbo measures 150–200 µm; the **foveola** measures 350 µm. **(C)** It is the reverse: the **perifovea** surrounds the parafovea. **(D)** The parafovea has the thickest GCL, INL, and OPL, so it is the thickest part of the macula.`,
        },
      ],
    },

    // EXTRA-AREAL PERIPHERY
    {
      slug: "extra-areal-periphery",
      title: "Extra-Areal Periphery",
      description: "Retinal zones outside the macula: near periphery, equatorial, peripheral and far periphery, with key clinical landmarks.",
      pages: [
        {
          id: "retina_1_9",
          type: "note",
          label: "Extra-Areal Periphery",
          text: `
**Retinal zones outside the macula:**

* **Near periphery:** 1.5 mm peripheral to the vascular arcades
* **Equatorial:** around the equator
* **Peripheral:** anterior to the equator
* **Far periphery:** includes the ora serrata, the border between the retina and pars plana

---

[DOT] On examination, the **equator** lies approximately at the level of the **vortex veins**.`,
        },
      ],
    },

    // ORA SERRATA
    {
      slug: "ora-serrata",
      title: "Ora Serrata Landmarks",
      description: "Ora serrata landmarks: dentate processes, ora bays, meridional folds and complexes, and lesions that predispose to retinal detachment.",
      images: [
  {
    id: "vitreous-base-landmarks",
    src: "/images/retina/chapter-1/vitreous-base-landmarks.png",
    alt: "Anatomical landmarks of the vitreous base",
    title: "Vitreous Base Landmarks",
    caption:
      "Illustration of the vitreous base, its anterior and posterior borders, and the major vitreoretinal attachment sites.",
  },
],
      pages: [
        {
          id: "retina_1_10",
          type: "note",
          label: "Ora Serrata Landmarks",
          text: `
*Some of these points are discussed again, in a different way, in Chapter 16. Together they are:*

* **Dentate process:** an extension of retina into the pars plana; more prominent **nasally**.
* **Ora bay:** an extension of pars plana into the retina.
* **Enclosed ora bay:** an ora bay surrounded by dentate processes. It is difficult to distinguish from a retinal break.
* **Meridional fold:** thickened or redundant retinal tissue extending **radially** into the pars plana; more common in the **superonasal** quadrant.
* **Meridional complex:** a meridional fold together with the **ciliary process** aligned with it.
* **Peripheral retinal excavation:** a type of lattice degeneration found at the ora serrata or up to 4 disc diameters posterior to it, usually aligned with a meridional fold.

---
[[image:ora-serrata-landmarks]]

[SIREN] **Retinal tears** may occur:

* Posterior to a meridional fold
* At the posterior margin of an enclosed ora bay
* At a peripheral retinal excavation

---

[WARNING] **Lesions predisposing to RRD:**

* Peripheral retinal excavation
* Enclosed ora bays
* Meridional folds
* Vitreoretinal tufts (cystic and zonular traction)
* Lattice degeneration (Chapter 16)`,
        },
        {
          id: "retina_1_11",
          type: "fillBlank",
          label: "Ora Serrata Landmarks",
          text: `An extension of retina into the pars plana is called a ______, and an extension of pars plana into the retina is called an ______.`,
          answer: `dentate process; ora bay`,
        },
        {
          id: "retina_1_12",
          type: "mcq",
          label: "Ora Serrata Landmarks",
          question: "Which of the following statements is **incorrect**?",
          options: [
            "A dentate process is a thickening of retinal tissue.",
            "An ora bay is an extension of pars plana into the retina.",
            "Peripheral retinal excavation is aligned with a meridional fold.",
            "Dentate processes are more prominent nasally.",
          ],
          correctAnswer: 0,
          explanation: `Thickening of retinal tissue at the ora serrata is called a **meridional fold**, not a dentate process.`,
        },
        {
          id: "retina_1_13",
          type: "mcq",
          label: "Ora Serrata Landmarks",
          question: "Which of the following statements is **correct**?",
          options: [
            "A meridional complex is a meridional fold plus its aligned dentate process.",
            "A dentate process is an extension of pars plana into the retina.",
            "The equator is the posterior border of the zone termed the peripheral retina.",
            "A meridional fold is a circumferential thickening of retinal tissue.",
          ],
          correctAnswer: 2,
          explanation: `**(A)** A meridional complex is a meridional fold plus the aligned **ciliary process**. **(B)** A dentate process is an extension of **retina** into the pars plana; an ora bay is the reverse. **(C)** Correct: the peripheral zone lies anterior to the equator. **(D)** A meridional fold is a **radial** thickening, not circumferential.`,
        },
      ],
    },

    // PHOTORECEPTORS
    {
      slug: "photoreceptors",
      title: "Photoreceptors",
      description: "Rod and cone photoreceptors: peak densities, inner and outer segment structure, ellipsoid, myoid and adaptive optics imaging.",
      images: [
  {
    id: "photoreceptor-structure",
    src: "/images/retina/chapter-1/photoreceptors.png",
    alt: "Rod and cone photoreceptor structure",
    title: "Photoreceptor Structure",
    caption:
      "Schematic illustration of rod and cone photoreceptors, showing their outer segments, connecting cilia, inner segments, nuclei, and synaptic terminals.",
  },
],
      pages: [
        {
          id: "retina_1_14",
          type: "note",
          label: "Photoreceptors",
          text: `
**Cones:** the highest density is at the **fovea** (more than 140,000/mm²). Even so, **90%** of all retinal cones are outside the fovea.

**Rods:** the highest density (160,000/mm²) is **12°, or 4 mm, from the fovea**. An area of high rod density has also been found in the superior macula.

---
[[image:photoreceptor-structure]]

[BRAIN] In a dark room, an object you look at directly is hard to see, but it becomes visible when you look a few degrees to the side. This is because the **foveola has no rods**.

[DOT] **Adaptive optics** is an imaging technique that allows direct visualization of rods and cones.

---

**The inner segment–outer segment junction consists of:**

* Mitochondria (**ellipsoid**)
* **Cilium**
* Inner part of the discs (**outer segment**)`,
        },
        {
          id: "retina_1_15",
          type: "mcq",
          label: "Photoreceptors",
          question: "Which of the following statements about photoreceptor structure is **correct**?",
          options: [
            "The myoid consists of the mitochondria of the inner segment.",
            "The nucleus lies external to the myoid.",
            "The inner–outer segment junction consists of the myoid, cilium, and inner part of the discs.",
            "The cilium lies between the discs and the ellipsoid.",
          ],
          correctAnswer: 3,
          explanation: `**(A)** The **myoid** corresponds to the endoplasmic reticulum, and the **ellipsoid** to the mitochondria. **(B)** The nucleus lies **internal** to the myoid. **(C)** The junction consists of the **ellipsoid**, cilium, and inner part of the discs. **(D)** is correct.`,
        },
        {
          id: "retina_1_16",
          type: "fillBlank",
          label: "Photoreceptors",
          text: `Moving inward from the outer segment, a photoreceptor shows the ______, the ______, and then the ______.`,
          answer: `ellipsoid; myoid; nucleus`,
        },
      ],
    },

    // BIPOLAR CELLS
    {
      slug: "bipolar-cells",
      title: "Bipolar Cells",
      description: "Retinal bipolar cells: their place in the visual pathway, cone and rod convergence ratios, and synapses in the OPL and IPL.",
      images: [
  {
    id: "normal-macular-oct",
    src: "/images/retina/chapter-1/nl-oct.png",
    alt: "Normal macular OCT scan with annotations of the retinal layers",
    title: "Normal Macular OCT",
    caption:
      "Normal macular OCT showing the anatomical retinal layers, from the internal limiting membrane to the retinal pigment epithelium.",
  },
],
      
      pages: [
        {
          id: "retina_1_17",
          type: "note",
          label: "Bipolar Cells",
          text: `
Bipolar cells are the **first-order neurons** of the visual pathway, linking photoreceptors to the second-order neurons (**ganglion cells**).

[DOT] With **cones**, the synaptic ratio is **1:1**.

[DOT] With **rods**, it can reach **1:100**: one bipolar cell synapses with many rods.

---
[[image:normal-macular-oct]]
[SIREN] Bipolar cell bodies lie in the **INL**. They synapse with photoreceptors in the **OPL** and with ganglion cells in the **IPL**.`,
        },
      ],
    },

    // GANGLION CELLS
    {
      slug: "ganglion-cells",
      title: "Ganglion Cells",
      description: "Retinal ganglion cells: integration of bipolar and amacrine signals and projection to the dorsolateral geniculate nucleus.",
      images: [
  {
    id: "visual-pathway",
    src: "/images/retina/chapter-1/visual-pathway.jpeg",
    alt: "Visual pathway from retinal ganglion cells to the visual cortex",
    title: "Visual Pathway",
    caption:
      "Schematic overview of the visual pathway, illustrating the projection of retinal ganglion cell axons through the optic nerve, chiasm, and optic tract to the lateral geniculate nucleus and visual cortex.",
  },
],
      pages: [
        {
          id: "retina_1_18",
          type: "note",
          label: "Ganglion Cells",
          text: `Ganglion cells collect signals from **bipolar** and **amacrine** cells, generate a new signal, and send it to the third-order neuron in the **dorsolateral geniculate nucleus**.
          [[image:visual-pathway]]`,
        },
      ],
    },

    // AMACRINE CELLS
    {
      slug: "amacrine-cells",
      title: "Amacrine Cells",
      description: "Amacrine cells: location in the inner nuclear layer, role in signal processing, and the cell types that make up the INL.",
      pages: [
        {
          id: "retina_1_19",
          type: "note",
          label: "Amacrine Cells",
          text: `
Amacrine cells lie in the **inner part of the INL** and help process signals. In particular, they respond to **sudden changes in light intensity** and to stimuli of different sizes.

---

[SIREN] The **INL** is made up of **bipolar**, **amacrine**, and **horizontal** cells. The nuclei of **Müller cells** are also in the INL, although the cells themselves span most of the retinal thickness.`,
        },
        {
          id: "retina_1_20",
          type: "mcq",
          label: "Amacrine Cells",
          question: "Which cell generates a signal in response to sudden changes in light intensity?",
          options: ["Bipolar", "Horizontal", "Amacrine", "Ganglion"],
          correctAnswer: 2,
          explanation: `**Amacrine cells** respond to sudden changes in light intensity.`,
        },
      ],
    },

    // RETINAL MEMBRANES
    {
      slug: "retinal-membranes",
      title: "Retinal Limiting Membranes",
      description: "ILM, middle limiting membrane and ELM: what forms each retinal limiting membrane on histology and OCT, and the role of Müller cells.",
      pages: [
        {
          id: "retina_1_21",
          type: "note",
          label: "Retinal Limiting Membranes",
          text: `
Three limiting membranes are seen on histology and/or OCT. **None of them is a true membrane.**

**Internal limiting membrane (ILM):** formed by the **footplates of Müller cells**; attached to the posterior cortical vitreous.

**Middle limiting membrane (MLM):** synaptic and desmosomal connections between **photoreceptors** and **bipolar cells** in the **inner third of the OPL**.

**External limiting membrane (ELM):** zonular attachments between **photoreceptors** and **Müller cells**.

---

[SIREN] **Müller cells** contribute to both the **ILM** and the **ELM**.`,
        },
        {
          id: "retina_1_22",
          type: "fillBlank",
          label: "Retinal Limiting Membranes",
          text: `The MLM is formed by desmosomal connections between photoreceptors and ______ cells and lies in the ______.`,
          answer: `bipolar; OPL`,
        },
        {
          id: "retina_1_23",
          type: "fillBlank",
          label: "Retinal Limiting Membranes",
          text: `The ELM is formed by zonular attachments between photoreceptors and ______ cells.`,
          answer: `Müller`,
        },
      ],
    },

    // RETINAL BLOOD SUPPLY
    {
      slug: "retinal-blood-supply",
      title: "Retinal Blood Supply",
      description: "Retinal blood supply: central retinal artery, choroid and cilioretinal artery, SCP, DCP and RPC vascular plexuses, and PAMM.",
      pages: [
        {
          id: "retina_1_24",
          type: "note",
          label: "Retinal Blood Supply",
          text: `
**The retina has three sources of blood supply:**

* **Central retinal artery (CRA)**
* **Choroidal circulation**
* **Cilioretinal artery** (present in only one third of people)

---

[DOT] **Inner retina** (up to the INL): branches of the CRA and sometimes the cilioretinal artery.

[DOT] **Outer retina** (from the OPL): choroidal circulation.

The boundary between the two systems may vary with topographic location, retinal thickness, and ambient light.

---

**CRA branches form four vascular networks:**

* **SCP** in the GCL
* **DCP**, made up of two networks in the INL
* **RPC** in the NFL around the optic nerve head

---

[SIREN] **Paracentral acute middle maculopathy (PAMM)** results from ischemia of the **INL**. (Chapter 6)

[WARNING] The pathology textbook places the boundary between the CRA and choroidal circulations **within the INL**: the inner INL is supplied by the CRA and the outer INL by the choroid. (Pathology, Chapter 11)`,
        },
      ],
    },

    // RPE
    {
      slug: "retinal-pigment-epithelium",
      title: "Retinal Pigment Epithelium",
      description: "Retinal pigment epithelium (RPE): structure, blood-retina barrier, functions, growth factors and diseases linked to choriocapillaris atrophy.",
      images: [
  {
    id: "rpe-structure",
    src: "/images/retina/chapter-1/rpe.jpeg",
    alt: "Retinal pigment epithelium anatomy",
    title: "Retinal Pigment Epithelium",
    caption:
      "Illustration of the retinal pigment epithelium and its relationship with the photoreceptors, Bruch membrane, and choriocapillaris.",
  },
],
      pages: [
        {
          id: "retina_1_25",
          type: "note",
          label: "Retinal Pigment Epithelium",
          text: `
The RPE is a pigmented cell layer derived from the **outer layer of the optic cup**. Its **apex** faces the retina and its **basal surface** faces Bruch membrane.

[[image:rpe-structure]]

[DOT] **Apical** processes surround the photoreceptor outer segments. Near the apex, the lateral surfaces are joined by **zonulae occludentes**, forming the **outer blood-retina barrier (BRB)**.

[DOT] The **basal** surface is attached to Bruch membrane. Its plasma membrane has many folds, but the basement membrane does not follow them.

---

[SIREN] The **blood-aqueous barrier** is formed by zonulae occludentes on the lateral surfaces of the **nonpigmented ciliary epithelium**. (Fundamentals, Chapter 2)

[SIREN] The walls of the retinal vessels form the **inner BRB**; the RPE forms the **outer BRB**.

[SIREN] **Bestrophin**, an ion channel in the basolateral membrane of the RPE, is involved in **Best vitelliform dystrophy**.

---

**Functions:** the RPE has a wide range of essential functions, including phagocytosis of photoreceptor outer segments, maintaining the blood-ocular barrier, moving fluid from the subretinal space to the choroid, and visual pigment regeneration. It also appears to be necessary for survival of the **choriocapillaris**, not only the photoreceptors.

[BRAIN] The RPE secretes **PEDF** toward the retina (neurotrophic) and **VEGF** toward the choriocapillaris (supports endothelial survival). (Fundamentals, Chapter 13)`,
        },
        {
          id: "retina_1_26",
          type: "note",
          label: "Retinal Pigment Epithelium",
          text: `
[SIREN] **Four conditions in which primary RPE damage leads to choriocapillaris atrophy:**

* Bietti crystalline dystrophy
* Choroideremia
* Gyrate atrophy
* Thioridazine toxicity

---

[SIREN] **Three diseases that primarily impair choriocapillaris perfusion:**

* APMPPE
* Pseudoxanthoma elasticum
* MIDD

---

[DOT] Disc shedding peaks in the **morning** for **rods** and at **dusk** for **cones**.`,
        },
        {
          id: "retina_1_27",
          type: "mcq",
          label: "Retinal Pigment Epithelium",
          question: "Which of the following statements is **correct**?",
          options: [
            "The RPE plasma membrane has many folds at its apical surface, next to Bruch membrane.",
            "The basement membrane follows the folds of the RPE plasma membrane.",
            "The zonulae occludentes are in the basolateral part of the RPE membrane.",
            "Disc shedding of cones peaks at dusk.",
          ],
          correctAnswer: 3,
          explanation: `**(A)** The **basal** surface lies next to Bruch membrane and is folded. **(B)** The basement membrane does not follow the folds. **(C)** The zonulae occludentes are **apicolateral**, not basolateral. **(D)** is correct.`,
        },
      ],
    },

    // BRUCH MEMBRANE
    {
      slug: "bruch-membrane",
      title: "Bruch Membrane",
      description: "Bruch membrane: its five layers and its role in choroidal rupture, drusen and angioid streaks.",
      pages: [
        {
          id: "retina_1_28",
          type: "note",
          label: "Bruch Membrane",
          text: `
**Bruch membrane has five layers, from inner to outer:**

1. Basement membrane of the RPE
2. Inner collagenous zone
3. Middle elastic fiber layer
4. Outer collagenous zone
5. Basement membrane of the choriocapillaris

---

[SIREN] Several diseases originate in Bruch membrane; they are covered in separate chapters.

**Choroidal rupture:** Bruch membrane has little elasticity compared with other posterior segment structures. Blunt trauma that compresses the globe anteroposteriorly can tear it. Ruptures appear as pale crescentic lines **concentric with the optic disc** and may be accompanied by hemorrhage.

**Drusen:** associated with thickening of Bruch membrane.

**Angioid streaks:** result from calcification and fragmentation of Bruch membrane. They appear as dark red lines **radiating** from the optic disc, seen in conditions such as pseudoxanthoma elasticum, Ehlers-Danlos syndrome, and Paget disease.`,
        },
        {
          id: "retina_1_29",
          type: "mcq",
          label: "Bruch Membrane",
          question: "Which of the following statements is **correct**?",
          options: [
            "Bruch membrane has low elasticity.",
            "Choroidal rupture usually occurs in a radial pattern.",
            "Bruch membrane becomes thinner at sites of drusen.",
            "Angioid streaks run circumferentially.",
          ],
          correctAnswer: 0,
          explanation: `**(B, D)** Choroidal ruptures are **circumferential** (concentric with the disc), whereas angioid streaks are **radial**. **(C)** Drusen are associated with **thickening** of Bruch membrane.`,
        },
      ],
    },

    // CHOROID
    {
      slug: "choroid",
      title: "Choroid",
      description: "Choroidal anatomy: choriocapillaris, Sattler and Haller layers, blood flow, normal thickness, pachychoroid and leptochoroid.",
      pages: [
        {
          id: "retina_1_30",
          type: "note",
          label: "Choroid",
          text: `
The choroid is supplied by the **posterior ciliary arteries** and drains into **4–5 vortex veins**. **Its layers, from inner to outer:**

* **Choriocapillaris**
* **Sattler** layer
* **Haller** layer

---

[DOT] Vessels become narrower toward the inner layers, reducing blood pressure step by step to a minimum in the choriocapillaris.

[BRAIN] Oxygen tension remains high in the choroidal veins even after tissue perfusion. This makes the **RPE** especially susceptible to **oxidative damage**.

[SIREN] Retinal vessels lack an internal elastic lamina and a continuous smooth muscle layer, so the **autonomic nervous system** plays no role in their autoregulation. In contrast, vessels in the Haller and Sattler layers have both. (Fundamentals, Chapter 2)

---

[DOT] The choroid is **thickest at the posterior pole**. Anteriorly and peripherally it becomes thinner, and the choriocapillaris becomes irregular, with capillaries arranged **radially**.

[WARNING] **Choroidal thickness** is the most important prognostic factor in **pathologic myopia**.`,
        },
        {
          id: "retina_1_31",
          type: "mcq",
          label: "Choroid",
          question: "Which of the following statements is **correct**?",
          options: [
            "The outermost layer of the choroid is the Sattler layer.",
            "The choroid is thinnest at the posterior pole.",
            "The anterior choriocapillaris is more regular and radial.",
            "Blood pressure is lower in the inner choroid than in the outer choroid.",
          ],
          correctAnswer: 3,
          explanation: `**(A)** The outermost layer is the **Haller** layer. **(B)** The choroid is **thickest** at the posterior pole. **(C)** The anterior choriocapillaris is **irregular** and radial. **(D)** is correct.`,
        },
        {
          id: "retina_1_32",
          type: "note",
          label: "Choroid",
          text: `
[BRAIN] The choroid appears to be affected by **systemic disease** more than the retina, and it has repeatedly been studied as a marker of systemic disease. Possible reasons are retinal autoregulation, autonomic innervation of the choroid, and the higher choroidal blood flow.

---

[SIREN] Mean normal choroidal thickness is **287 µm**. A thicker choroid is called **pachychoroid** (e.g., in CSCR), and a thinner one **leptochoroid** (e.g., in AMD).

[WARNING] Pachychoroid is not just increased thickness. **Dilated Haller layer vessels** (pachyvessels) with compression of the Sattler layer and choriocapillaris play a key role in its pathogenesis.`,
        },
        {
          id: "retina_1_33",
          type: "fillBlank",
          label: "Choroid",
          text: `In AMD, Bruch membrane thickness ______ and choroidal thickness ______.`,
          answer: `increases; decreases`,
        },
      ],
    },

    // SCLERA
    {
      slug: "sclera",
      title: "Sclera",
      description: "Scleral anatomy: collagen composition, thinnest and thickest regions, permeability, uveoscleral outflow and sub-Tenon drug delivery.",
      pages: [
        {
          id: "retina_1_34",
          type: "note",
          label: "Sclera",
          text: `
The sclera is made of **type I collagen**, a small number of **fibroblasts**, and a **proteoglycan matrix**.

[SIREN] It is **thinnest just posterior to the muscle insertions** and **thickest around the optic nerve head**.

---

[DOT] The sclera is **hydrophilic** and permeable to both aqueous humor and drugs.

[DOT] This permeability underlies aqueous drainage through the **uveoscleral pathway** (40% of outflow) and the effectiveness of drug delivery by **sub-Tenon injection**.`,
        },
        {
          id: "retina_1_35",
          type: "mcq",
          label: "Sclera",
          question: "Which of the following statements is **incorrect**?",
          options: [
            "The sclera is made of type I collagen.",
            "The sclera is thinnest anterior to the muscle insertions.",
            "Fibroblast density in the sclera is low.",
            "The sclera is permeable to drugs.",
          ],
          correctAnswer: 1,
          explanation: `The sclera is thinnest just **posterior** to the muscle insertions, not anterior to them.`,
        },
      ],
    },
  ],
};
