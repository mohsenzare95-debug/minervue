import type { Note } from "@/shared/types/note";

// =====================================================
// CHAPTER 1: ANATOMY
// Callouts: [SIREN] key point | [DOT] enumeration | [BRAIN] explanation
// [NOODLE] integrated point (other chapter/volume) | [BATTLE] contradiction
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
          caption: "Illustration of the vitreous base, its anterior and posterior borders, and the major vitreoretinal attachment sites.",
        },
      ],
      pages: [
        {
          id: "retina_1_1",
          type: "note",
          label: "Vitreous",
          text: `
The vitreous is composed of **water, collagen, and hyaluronic acid**. The vitreous body is divided into two topographic zones: the **center (core)** and the **periphery (cortex)**.

**Vitreous base:** a zone extending from **2 mm anterior** to the ora serrata to **3–4 mm posterior** to it, where the vitreous is firmly attached to the anterior retina and the posterior pars plana. This zone is important both in the formation of retinal breaks and during vitrectomy.

[[image:ora-serrata-landmarks]]

[NOODLE] The vitreous cannot be peeled at the vitreous base during vitrectomy, so a maneuver called **shaving** is performed instead. It should be directed anteriorly, not toward the posterior pole. *(BCSC Retina and Vitreous, Chapter 15)*

[SIREN] The **posterior border of the vitreous base** lies between the ora serrata and the equator of the eye, and **most retinal tears** occur there.

[DOT] **The vitreous is firmly attached to adjacent ocular structures at several sites:** the posterior lens capsule, vitreous base, optic disc margin, fovea, retinal vessels, margins of lattice degeneration, and chorioretinal scars.

[SIREN] Collagen is **denser in the cortical vitreous** than in the central vitreous. This contributes to the adhesion of the vitreous to adjacent structures.

[NOODLE] Macromolecules such as **laminin** and **fibronectin** bind the vitreous collagen fibers to the **ILM**. Intravitreal injection of agents such as **ocriplasmin** induces **PVD** by weakening these attachments. *(BCSC Fundamentals and Principles of Ophthalmology, Chapter 11)*`,
        },
        {
          id: "retina_1_2",
          type: "fillBlank",
          label: "Vitreous",
          text: `The vitreous base extends from ______ anterior to the ora serrata to ______ posterior to it.`,
          answer: `2 mm; 3–4 mm`,
          answers: ["2 mm", "3–4 mm"],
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
          caption: "Anatomical illustration of the anterior vitreous, including the Wieger ligament, patellar fossa, Berger space, and Cloquet canal.",
        },
      ],
      pages: [
        {
          id: "retina_1_3",
          type: "note",
          label: "Vitreous Landmarks",
          text: `
[DOT] **The anterior vitreous has several landmarks:**

* **Wieger ligament:** the attachment of the condensed collagen of the anterior vitreous surface to the posterior capsule.
* **Patellar fossa:** the indentation of the anterior vitreous at the posterior surface of the lens.
* **Berger space:** the space between the posterior surface of the peripheral lens and the anterior cortical vitreous, with the Wieger ligament at its border.

[[image:anterior-hyaloid-landmarks]]

[BRAIN] Part of the anterior vitreous around the posterior capsule becomes condensed and ligament-like and adheres firmly to the capsule, hence the name **Wieger ligament**. The anterior hyaloid face also becomes concave anteriorly, and this curve is called the **patellar fossa**. The complexity lies in the textbook definition of the Berger space. After the hyaloid artery regresses, it leaves a channel in the vitreous called the **Cloquet canal**. The Berger space seems to be similar to the **area of Martegiani**: the area of Martegiani is like the entrance of this canal on the optic nerve side, and the Berger space is like its exit at the lens, enclosed peripherally by the Wieger ligament. This explanation also matches our surgical experience: it explains why the vitreous does not necessarily prolapse when the posterior capsule opens, as the Berger space may act as a potential space separating the capsule from the anterior vitreous surface.

[BATTLE] **BCSC says that** the Berger space is a potential space between the peripheral posterior lens and the anterior cortical gel, bordered by the Wieger ligament. However, Figure 1-1 marks the Berger space **peripheral** to the Wieger ligament. This wording has been reprinted unchanged through several editions, so I think there is no choice but to memorize it.`,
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
          question: "What is the name of the potential space between the posterior surface of the peripheral lens and the anterior cortical vitreous?",
          options: ["Wieger", "Berger", "Patellar", "Martegiani"],
          correctAnswer: 1,
          explanation: `The **Berger space** is correct.

[SIREN] Exam questions do not necessarily include the words *ligament*, *space*, or *fossa*; you may be expected to remember the **eponym** of each vitreous landmark.`,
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
          caption: "Schematic representation of the macular regions, including the umbo, foveola, fovea, parafovea, and perifovea.",
        },
      ],
      pages: [
        {
          id: "retina_1_6",
          type: "note",
          label: "Macular Anatomy",
          text: `
The macula has two definitions. **Anatomically**, it is the area between the temporal vascular arcades, **5.5 mm** in diameter. **Histologically**, it is the part of the retina with **at least 2 layers of ganglion cells**.

[[image:macular-anatomy]]

[BRAIN] **Carotenoids** are a family of natural pigments whose oxygenated forms are called **xanthophylls** (*xanthos* = yellow). **Lutein** and **zeaxanthin** are two xanthophylls present in the inner retinal layers. The body does not synthesize them; they are absorbed from foods such as spinach and egg yolk. They act as **antioxidants** and **short-wavelength light filters**, which is why the fovea shows central **hypoautofluorescence** on blue-light FAF.

**Zones of the macula, from center to periphery**

| Zone | Histologic feature | Diameter / width |
|---|---|---|
| **Umbo** | Elongated cone receptors | 150–200 µm |
| **Foveola** | Lateral displacement of INL and GCL; no rod receptors | 350 µm (slightly smaller than the FAZ) |
| **Fovea** | Cone receptors only | 1.5 mm |
| **Parafovea** | Maximum thickness of GCL, INL, and OPL | 0.5-mm ring around the fovea |
| **Perifovea** | – | 1.5-mm ring around the parafovea |

[NOODLE] The foveola contains **no ganglion cells** or other nucleated cells such as Müller cells. *(BCSC Fundamentals and Principles of Ophthalmology, Chapter 11)*

[BATTLE] **BCSC says that** (section *Retinal Layers and Neurosensory Elements*) the foveola has no rod cells and the fovea consists only of photoreceptors and Müller cell processes. Although this sentence is not wrong, it may give the mistaken impression that the fovea contains rod receptors, whereas both the fovea and foveola lack them.

[SIREN] The **umbo** corresponds to the **fixation light reflex**.`,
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
          explanation: `**(A)** In the retina, only the macula has more than two layers of ganglion cells. **(B)** The umbo measures 150–200 µm and the foveola 350 µm. **(C)** The perifovea surrounds the parafovea, not the reverse; the perifovea is peripheral to the parafovea. **(D)** The parafovea has the greatest thickness of the GCL, INL, and OPL, so the greatest total thickness is also found there.`,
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
[DOT] **Retinal zones outside the macula:**

* **Near periphery:** 1.5 mm peripheral to the vascular arcades
* **Equatorial:** around the equator
* **Peripheral:** anterior to the equator
* **Far periphery:** includes the ora serrata, the border between the retina and pars plana

[SIREN] On examination, the **equator** lies approximately in the region of the **vortex veins**.`,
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
          caption: "Illustration of the vitreous base, its anterior and posterior borders, and the major vitreoretinal attachment sites.",
        },
      ],
      pages: [
        {
          id: "retina_1_10",
          type: "note",
          label: "Ora Serrata Landmarks",
          text: `
*Some of this material is also discussed in Chapter 16 in a different way. Taken together:*

* **Dentate process:** a part of the retina extending into the pars plana; more prominent **nasally**.
* **Ora bay:** a part of the pars plana extending into the retina.
* **Enclosed ora bay:** an ora bay surrounded by dentate processes; it is difficult to differentiate from a break.
* **Meridional fold:** thickening of retinal tissue, or redundant retinal folds, extending **radially** into the pars plana; more common in the **superonasal** quadrant.
* **Meridional complex:** a meridional fold plus the **ciliary process** aligned with it.
* **Peripheral retinal excavation:** a type of lattice degeneration seen at the ora serrata or up to 4 disc diameters posterior to it, usually aligned with a meridional fold.

[[image:ora-serrata-landmarks]]

[DOT] A **retinal tear** may occur **posterior to a meridional fold**, at the **posterior margin of an enclosed ora bay**, and at the site of a **peripheral retinal excavation**.

[DOT] **Lesions predisposing to RRD:** peripheral retinal excavation, enclosed ora bays, meridional folds, vitreoretinal tufts (cystic and zonular traction), and lattice degeneration *(BCSC Retina and Vitreous, Chapter 16)*.`,
        },
        {
          id: "retina_1_11",
          type: "fillBlank",
          label: "Ora Serrata Landmarks",
          text: `A part of the retina extending into the pars plana is called a ______, and a part of the pars plana extending into the retina is called an ______.`,
          answer: `dentate process; ora bay`,
          answers: ["dentate process", "ora bay"],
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
          explanation: `A thickening of retinal tissue at the ora serrata is called a **meridional fold**, not a dentate process.`,
        },
        {
          id: "retina_1_13",
          type: "mcq",
          label: "Ora Serrata Landmarks",
          question: "Which of the following statements is **correct**?",
          options: [
            "A meridional complex is a meridional fold plus its aligned dentate process.",
            "A dentate process is an extension of pars plana into the retina.",
            "The equator is the posterior border of the retinal periphery.",
            "A meridional fold is a circumferential thickening of retinal tissue.",
          ],
          correctAnswer: 2,
          explanation: `**(A)** A meridional complex is a meridional fold plus the aligned **ciliary process**, not the dentate process. **(B)** A dentate process is an extension of retina into the pars plana, and an ora bay is an extension of pars plana into the retina. **(D)** A meridional fold is a **radial** thickening of the retina, not circumferential.`,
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
          caption: "Schematic illustration of rod and cone photoreceptors, showing their outer segments, connecting cilia, inner segments, nuclei, and synaptic terminals.",
        },
      ],
      pages: [
        {
          id: "retina_1_14",
          type: "note",
          label: "Photoreceptors",
          text: `
The highest density of **cones** is at the **fovea**, at more than 140,000/mm². Nevertheless, **90%** of all retinal cones are outside the fovea. The highest density of **rods**, 160,000/mm², is at **12°, or 4 mm, from the fovea**. An area of high rod density has also been found in the superior macula.

[[image:photoreceptor-structure]]

[BRAIN] In a dark room, when you look directly at an object you do not see much, but if you look a few degrees to the side of that target, the object becomes apparent in your visual field. This is because there are **no rods in the foveola**.

[SIREN] **Adaptive optics** is an imaging technique that allows direct visualization of rod and cone photoreceptors.

[DOT] **The inner segment–outer segment junction consists of** mitochondria (**ellipsoid**), the **cilium**, and the inner part of the discs (**outer segment**).`,
        },
        {
          id: "retina_1_15",
          type: "mcq",
          label: "Photoreceptors",
          question: "Which of the following statements about photoreceptor structure is **correct**?",
          options: [
            "The myoid consists of the mitochondria of the photoreceptor inner segment.",
            "The nucleus lies external to the myoid.",
            "The inner–outer segment junction consists of the myoid, cilium, and inner part of the discs.",
            "The cilium lies between the discs and the ellipsoid.",
          ],
          correctAnswer: 3,
          explanation: `**(A)** The **myoid** corresponds to the endoplasmic reticulum and the **ellipsoid** to the mitochondria. **(B)** The nucleus lies **internal** to the myoid. **(C)** The inner–outer segment junction is made of the ellipsoid, cilium, and inner part of the discs.`,
        },
        {
          id: "retina_1_16",
          type: "fillBlank",
          label: "Photoreceptors",
          text: `Moving inward from the outer segment, a photoreceptor shows the ______, the ______, and then the ______.`,
          answer: `ellipsoid; myoid; nucleus`,
          answers: ["ellipsoid", "myoid", "nucleus"],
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
          caption: "Normal macular OCT showing the anatomical retinal layers, from the internal limiting membrane to the retinal pigment epithelium.",
        },
      ],
      pages: [
        {
          id: "retina_1_17",
          type: "note",
          label: "Bipolar Cells",
          text: `
The bipolar cell is the **first neuron** in the visual pathway and links the photoreceptors to the second neuron of the pathway, the **ganglion cell**. Its synaptic ratio with **cone** photoreceptors is **1:1**, whereas with **rod** photoreceptors it sometimes reaches **1:100** (one bipolar cell synapses with many rods).

[[image:normal-macular-oct]]

[SIREN] Bipolar cells themselves lie in the **INL**. They synapse with photoreceptors in the **OPL** and with ganglion cells in the **IPL**.`,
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
          caption: "Schematic overview of the visual pathway, illustrating the projection of retinal ganglion cell axons through the optic nerve, chiasm, and optic tract to the lateral geniculate nucleus and visual cortex.",
        },
      ],
      pages: [
        {
          id: "retina_1_18",
          type: "note",
          label: "Ganglion Cells",
          text: `
Ganglion cells collect signals from **bipolar** and **amacrine** cells, generate a new signal, and send it to the third neuron in the **dorsolateral geniculate nucleus**.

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
Amacrine cells lie in the **inner part of the INL** and are responsible for helping to process signals. Specifically, they generate signals in response to **sudden changes in light intensity** or to stimuli of different sizes.

[SIREN] The **INL** is made up of **bipolar**, **amacrine**, and **horizontal** cells. The nuclei of **Müller cells** are also in the INL, but the cells themselves extend across most of the retinal thickness.`,
        },
        {
          id: "retina_1_20",
          type: "mcq",
          label: "Amacrine Cells",
          question: "Which cell is responsible for generating a signal in response to sudden changes in light intensity?",
          options: ["Bipolar", "Horizontal", "Amacrine", "Ganglion"],
          correctAnswer: 2,
          explanation: `**Amacrine cells** generate signals in response to sudden changes in light intensity.`,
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
[DOT] Three types of limiting membrane are seen on histologic and/or OCT examination of the retina, and **none of them is a true membrane**.

* **Internal limiting membrane (ILM):** formed by the **footplates of Müller cells** and attached to the posterior cortical vitreous.
* **Middle limiting membrane (MLM):** the synaptic and desmosomal connections between **photoreceptors** and **bipolar cells** in the **inner third of the OPL**.
* **External limiting membrane (ELM):** the zonular attachments between **photoreceptors** and **Müller cells**.

[SIREN] **Müller cells** take part in forming both the **ILM** and the **ELM**.`,
        },
        {
          id: "retina_1_22",
          type: "fillBlank",
          label: "Retinal Limiting Membranes",
          text: `The MLM is formed by desmosomal connections between photoreceptors and ______ cells and lies in the ______.`,
          answer: `bipolar; OPL`,
          answers: ["bipolar", "OPL"],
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
[DOT] **The retina has three sources of blood supply:** the **central retinal artery (CRA)**, the **choroidal circulation**, and the **cilioretinal artery** (seen in only one third of people).

The **inner parts of the retina** (up to the INL) are supplied by branches of the CRA and sometimes by the cilioretinal artery, whereas the **outer parts** (from the OPL) are supplied by the choroidal blood flow. The boundary between these two systems may vary with topographic area, retinal thickness, and ambient light intensity.

[DOT] **The CRA branches form four vascular networks:** the **SCP** in the GCL; the **DCP**, itself made up of two vascular networks, in the INL; and the **RPC** in the NFL around the optic nerve head.

[NOODLE] **Paracentral acute middle maculopathy (PAMM)** results from ischemia in the **INL**. *(BCSC Retina and Vitreous, Chapter 6)*

[NOODLE] **BCSC says that** the boundary between the circulation of the CRA branches and the choroidal circulation lies within the INL itself: the inner INL belongs to the CRA and the outer INL to the choroidal circulation. *(BCSC Ophthalmic Pathology and Intraocular Tumors, Chapter 11)*`,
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
          caption: "Illustration of the retinal pigment epithelium and its relationship with the photoreceptors, Bruch membrane, and choriocapillaris.",
        },
      ],
      pages: [
        {
          id: "retina_1_25",
          type: "note",
          label: "Retinal Pigment Epithelium",
          text: `
The RPE is a pigmented cell derived from the **outer layer of the optic cup**. The apex of these cells faces the retina and their basal surface faces Bruch membrane.

[[image:rpe-structure]]

The **apex** of the RPE has processes that surround the photoreceptor outer segments. Toward the apex, the lateral surfaces of RPE cells are joined by **zonulae occludentes**, forming the **outer blood-retina barrier (BRB)**.

[NOODLE] The **blood-aqueous barrier** is created by zonulae occludentes on the lateral surfaces of the **nonpigmented ciliary body epithelium** cells. *(BCSC Fundamentals and Principles of Ophthalmology, Chapter 2)*

[SIREN] The retinal vessel walls form the **inner BRB**, and the RPE cells form the **outer BRB**.

The **basal** surface of RPE cells is attached to Bruch membrane. The plasma membrane there has numerous folds, but the basement membrane does not conform to them.

[SIREN] An ion channel called **bestrophin**, in the basolateral membrane of the RPE, plays a role in **Best vitelliform dystrophy**.

The RPE has a wide range of functions essential to the retina, such as phagocytosis of photoreceptor outer segments, creating the blood-ocular barrier, shifting fluid from the subretinal space to the choroid, and rhodopsin regeneration. The RPE also appears to be necessary for survival of the **choriocapillaris** as well as for the health of the photoreceptors.

[NOODLE] The RPE secretes **PEDF** toward the retina, which has a neurotrophic role, and **VEGF** toward the choriocapillaris, which contributes to endothelial cell survival. *(BCSC Fundamentals and Principles of Ophthalmology, Chapter 13)*`,
        },
        {
          id: "retina_1_26",
          type: "note",
          label: "Retinal Pigment Epithelium",
          text: `
[DOT] **Four diseases lead to choriocapillaris atrophy through primary RPE damage:** Bietti crystalline dystrophy, choroideremia, gyrate atrophy, and thioridazine toxicity.

[DOT] **Three diseases primarily impair choriocapillaris perfusion:** APMPPE, pseudoxanthoma elasticum, and MIDD.

[SIREN] Disc shedding is greatest in the **morning** for **rod** photoreceptors and at **dusk** for **cone** photoreceptors.`,
        },
        {
          id: "retina_1_27",
          type: "mcq",
          label: "Retinal Pigment Epithelium",
          question: "Which of the following statements is **correct**?",
          options: [
            "The RPE plasma membrane has numerous folds at its apical surface, next to Bruch membrane.",
            "The basement membrane follows the folds of the RPE plasma membrane.",
            "The zonulae occludentes are in the basolateral part of the RPE membrane.",
            "Disc shedding of cone cells is greatest at dusk.",
          ],
          correctAnswer: 3,
          explanation: `**(A)** It is the **basal** surface of the RPE that lies next to Bruch membrane and has folds. **(B)** The basement membrane does not conform to the folds of the RPE plasma membrane. **(C)** The zonulae occludentes are **apicolateral**, not basolateral.`,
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
[DOT] **Bruch membrane has five layers, from inner to outer:** (1) basement membrane of the RPE, (2) inner collagenous zone, (3) middle elastic fibers, (4) outer collagenous zone, and (5) basement membrane of the choriocapillaris.

[SIREN] Several pathologies originate in Bruch membrane and are covered in separate chapters.

**Choroidal rupture:** Bruch membrane has little elasticity compared with other parts of the posterior segment. If ocular trauma compresses the globe along its anteroposterior axis, Bruch membrane tears. This appears as a series of pale crescentic lines **concentric with the optic nerve head**, which may be accompanied by hemorrhage.

**Drusen:** associated with thickening of Bruch membrane.

**Angioid streaks:** occur following calcification and fragmentation of Bruch membrane. On examination they are dark red lines **radiating** from the optic nerve head, seen in diseases such as pseudoxanthoma elasticum, Ehlers-Danlos syndrome, and Paget disease.`,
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
            "Angioid streaks occur circumferentially.",
          ],
          correctAnswer: 0,
          explanation: `**(B, D)** Choroidal ruptures appear **circumferential**, whereas angioid streaks appear **radial**. **(C)** Drusen are associated with **thickening** of Bruch membrane.`,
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
The choroid is supplied by the **posterior ciliary arteries** and drains into **4–5 vortex veins**.

[DOT] **The choroid is divided into three layers, from inner to outer:** the **choriocapillaris**, the **Sattler** layer, and the **Haller** layer.

The vessels in these layers become narrower toward the inside, lowering blood pressure step by step to a minimum in the choriocapillaris. Oxygen tension stays high in the choroidal veins even after tissue perfusion, which makes the **RPE** cells particularly susceptible to **oxidative damage**.

[NOODLE] Retinal blood vessels lack an internal elastic lamina and a continuous smooth muscle layer, so the autonomic system plays no role in retinal vascular autoregulation. In contrast, the vessel walls in the Haller and Sattler layers have both an internal elastic lamina and smooth muscle cells. *(BCSC Fundamentals and Principles of Ophthalmology, Chapter 2)*

The choroid is **thickest at the posterior pole**. Anteriorly and peripherally, it becomes thinner and the capillaries of the choriocapillaris become irregular. In the periphery, the choriocapillaris vessels are arranged **radially**.

[SIREN] **Choroidal thickness** is the most important factor determining prognosis in **pathologic myopia**.`,
        },
        {
          id: "retina_1_31",
          type: "mcq",
          label: "Choroid",
          question: "Which of the following statements is **correct**?",
          options: [
            "The outermost layer of the choroid is the Sattler layer.",
            "The thinnest part of the choroid is at the posterior pole.",
            "The anterior choriocapillaris vessels are more regular and radial.",
            "Blood pressure is lower in the inner choroid than in the outer choroid.",
          ],
          correctAnswer: 3,
          explanation: `**(A)** The outermost layer of the choroid is the **Haller** layer, not the Sattler layer. **(B)** The choroid is **thicker** at the posterior pole than elsewhere. **(C)** The choriocapillaris vessels in anterior areas are **irregular** and radial.`,
        },
        {
          id: "retina_1_32",
          type: "note",
          label: "Choroid",
          text: `
[BRAIN] The choroid appears to be affected by **systemic diseases** more than the retina, and it has been studied several times as a marker of systemic disease. The reason may be retinal autoregulation, the autonomic innervation of the choroid, and its higher blood flow.

[SIREN] Mean normal choroidal thickness is **287 µm**. Higher values are called **pachychoroid** (e.g., in CSCR) and lower values **leptochoroid** (e.g., in AMD).

[SIREN] Pachychoroid is not merely an increase in choroidal thickness. **Dilatation of Haller layer vessels** (pachyvessels) and compression of the vessels of the Sattler layer and choriocapillaris play a key role in its pathogenesis.`,
        },
        {
          id: "retina_1_33",
          type: "fillBlank",
          label: "Choroid",
          text: `In AMD, Bruch membrane thickness ______ and choroidal thickness ______.`,
          answer: `increases; decreases`,
          answers: ["increases", "decreases"],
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
The sclera consists of **type I collagen**, a small number of **fibroblasts**, and a **proteoglycan matrix**. Its thinnest part is **posterior to the muscle insertions** and its thickest part is **around the optic nerve head**.

The sclera is a **hydrophilic** tissue, permeable to both aqueous humor and drugs. The 40% of aqueous drainage through the **uveoscleral pathway** occurs by this mechanism. Likewise, drug delivery by **sub-Tenon injection** is effective because of the high permeability of the sclera.`,
        },
        {
          id: "retina_1_35",
          type: "mcq",
          label: "Sclera",
          question: "Which of the following statements is **incorrect**?",
          options: [
            "The sclera is made of type I collagen.",
            "The thinnest part of the sclera is anterior to the muscle insertions.",
            "Fibroblast density in the sclera is low.",
            "The sclera is permeable to drugs.",
          ],
          correctAnswer: 1,
          explanation: `The thinnest part of the sclera is **posterior** to the muscle insertions, not anterior to them.`,
        },
      ],
    },
  ],
};
