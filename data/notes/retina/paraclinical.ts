import type { Note } from "@/shared/types/note";

// =====================================================
// CHAPTER 2: PARACLINICAL INVESTIGATIONS
// =====================================================
export const paraclinical: Note = {
  key: "paraclinical",
  title: "Paraclinical",
  chapter: 2,

  sections: [
    // OPHTHALMOSCOPY
    {
      slug: "ophthalmoscopy",
      title: "Ophthalmoscopy",
      description: "Direct and indirect ophthalmoscopy: image formation, magnification, field of view, binocular indirect ophthalmoscope optics, and clinical advantages and limitations.",
      pages: [
        {
          id: "retina_2_1",
          type: "note",
          label: "Ophthalmoscopy",
          text: `
**Direct ophthalmoscopy** produces an **upright, monocular image** with high magnification (**15×**).

**Limitations:**

* No stereopsis
* Limited field of view (**5–8°**)

---

**Indirect ophthalmoscopy** is performed using a binocular indirect ophthalmoscope or a slit lamp. It produces an **inverted and reversed image**.

The magnification of indirect ophthalmoscopy is calculated as:

\\[
M = -\\frac{D}{60}
\\]

where **D** is the dioptric power of the condensing lens. The negative sign indicates that the image is inverted.

---

**Increasing the power of the condensing lens** produces the following changes:

* Larger field of view
* Lower magnification

**Limitations of indirect ophthalmoscopy:**

* Low magnification
* Inverted and reversed image

**Advantages:**

* Examination of the entire retina up to the **ora serrata** (with scleral depression when pupillary dilation is incomplete, and usually without it when dilation is complete).
`,
        },
        {
          id: "retina_2_2",
          type: "fillBlank",
          label: "Ophthalmoscopy",
          text: `Increasing the power of the condensing lens results in a ______ field of view and ______ magnification.`,
          answer: `larger; lower`,
        },
        {
          id: "retina_2_3",
          type: "mcq",
          label: "Ophthalmoscopy",
          question: "Which of the following statements is **correct**?",
          options: [
            "Direct ophthalmoscopy provides high magnification and a limited field of view.",
            "In indirect ophthalmoscopy, the prisms align the illuminating beam with the optical axis.",
            "In direct ophthalmoscopy, the patient's retinal image, the aerial image, and the examiner's retina are all conjugate.",
            "In indirect ophthalmoscopy, increasing the power of the condensing lens decreases magnification.",
          ],
          correctAnswer: 3,
          explanation: `**(A)** Direct ophthalmoscopy provides high magnification (**approximately 15×**) but has a limited field of view (**5–8°**). **(B)** The prisms reduce the examiner's effective interpupillary distance. A **mirror**, not the prisms, directs the illuminating beam. **(C)** Direct ophthalmoscopy does not form an aerial image; the conjugate relationship described applies to indirect ophthalmoscopy. **(D)** is correct: a higher-power condensing lens provides a larger field of view but lower magnification.`,
        },
      ],
    },

    // BINOCULAR INDIRECT OPHTHALMOSCOPE
    {
      slug: "binocular-indirect-ophthalmoscope",
      title: "Binocular Indirect Ophthalmoscope",
      description: "BIO components and optical design: aerial image formation, prism-mediated pupil separation, illumination alignment, stereopsis, and field of view.",
      pages: [
        {
          id: "retina_2_4",
          type: "note",
          label: "Binocular Indirect Ophthalmoscope",
          text: `
**Binocular indirect ophthalmoscope (BIO)**

The BIO consists of a **headpiece** and a **condensing lens**. The headpiece contains two prisms that reduce the effective interpupillary distance of the examiner. A mirror directs the illuminating beam along the desired path.

The condensing lens forms an **aerial image** of the patient's retina. The patient's retina, the aerial image, and the examiner's retina are optically conjugate.

---

**Understanding the optical design of the BIO**

The textbook attempts to explain the complex optical design of the indirect ophthalmoscope in only a few lines, and the result is not particularly clear.

The main limitation of **direct ophthalmoscopy** is that it attempts to form an image of an object located inside the patient's eye. Naturally, two eyes of the examiner cannot simultaneously look into a single eye of the patient; therefore, stereopsis is not possible.

Indirect ophthalmoscopy overcomes this limitation by forming an **aerial image**. A condensing lens is placed between the patient and the examiner and creates an aerial image that the examiner can view with both eyes.

In addition to stereopsis, an important advantage is that the condensing lens collects peripheral rays, providing the examiner with a **larger field of view**.

One challenge in forming this image is the crowding of multiple light beams within the patient's pupil: one incoming **illuminating beam** and two outgoing imaging beams, one for each eye of the examiner. In the BIO, these three beams are carefully separated and enter the patient's pupil at a slight angle relative to the optical axis.

The beams entering the examiner's pupils pass through two prisms. These prisms reduce the natural divergence between the examiner's eyes, allowing the beams to pass through the patient's pupil without striking the iris. The illuminating beam is directed at the desired angle by a mirror.

This reduction in the examiner's effective interpupillary distance also reduces stereopsis. This loss is compensated for by the **axial magnification of the aerial image**.
`,
        },
      ],
    },

    // SLIT-LAMP OPHTHALMOSCOPY
    {
      slug: "slit-lamp-ophthalmoscopy",
      title: "Slit-Lamp Ophthalmoscopy",
      description: "Contact and noncontact slit-lamp fundus lenses, including the Goldmann three-mirror and wide-field lenses, their image orientation, field of view, and clinical applications.",
      pages: [
        {
          id: "retina_2_5",
          type: "note",
          label: "Slit-Lamp Ophthalmoscopy",
          text: `
Slit-lamp ophthalmoscopy can be performed with both **contact** and **noncontact lenses**.

The best-known contact lens is the **Goldmann three-mirror lens**. Its central lens is used to examine the posterior pole, while its three mirrors are used to examine the **mid-periphery**, **far periphery**, and **anterior chamber angle**. The field of view of the central lens is only about **20°**.

As with binocular indirect ophthalmoscopy, increasing the power of the condensing lens decreases magnification and increases the field of view.

---

**Slit-lamp fundus lenses**

| Feature | Contact lenses | Noncontact lenses |
|---|---|---|
| Examples | Wide-field contact lens; three-mirror lens | Noncontact fundus lenses |
| Corneal astigmatism | Neutralizes corneal astigmatism | Does not contact the cornea |
| Corneal examination | May alter the corneal surface during examination | Preserves the ability to assess corneal details afterward |
| Magnification | No substantial magnification | Depends on lens design and power |
| Image resolution | High | Lower than contact lenses in some applications |
| Image orientation | Wide-field: inverted | Inverted and reversed |
| Field of view | Wide-field contact lens: approximately 160° without lens rotation | More limited |
| Small capsulotomy | Suitable | May be unsuitable, depending on the lens |

**Image orientation:** the three-mirror lens produces a **non-inverted (erect) image** in the mirror views, whereas the wide-field contact lens produces an **inverted image**.

A small capsulotomy may limit examination with a three-mirror lens; a wide-field contact lens is more suitable in this setting.
`,
        },
        {
          id: "retina_2_6",
          type: "mcq",
          label: "Slit-Lamp Ophthalmoscopy",
          question: "Which statement about contact lenses used for slit-lamp ophthalmoscopy is **correct**?",
          options: [
            "Contact lenses provide greater magnification than noncontact lenses.",
            "The central mirror of the Goldmann three-mirror lens has a field of view of approximately 20°.",
            "The Goldmann three-mirror lens produces an inverted image.",
            "The wide-field contact lens has limited usefulness in eyes with a small capsulotomy.",
          ],
          correctAnswer: 1,
          explanation: `**(A)** Contact lenses do not provide substantial magnification. **(B)** is correct: the central lens of the Goldmann three-mirror lens has a field of view of approximately **20°**. **(C)** The three-mirror lens produces a non-inverted image in its mirror views, whereas the wide-field lens produces an inverted image. **(D)** In an eye with a small capsulotomy, the three-mirror lens may be unsuitable, whereas a wide-field contact lens is generally more suitable.`,
        },
        {
          id: "retina_2_7",
          type: "note",
          label: "Slit-Lamp Ophthalmoscopy",
          text: `
**Additional practical notes**

The following information is not directly covered in the textbook. It is included because the textbook's discussion is ambiguous and these points may help build a general framework for fundus examination.
`,
        },
      ],
    },

    // VOLK LENS FIELD OF VIEW
    {
      slug: "volk-lens-field-of-view",
      title: "Magnification and Field of View of Volk Lenses",
      description: "Approximate conversion factors and fields of view of common Volk lenses, and the retinal regions that can be examined with different slit-lamp lenses.",
      pages: [
        {
          id: "retina_2_8",
          type: "note",
          label: "Volk Lens Field of View",
          text: `
**Common Volk lenses**

| Parameter | 60 D | 78 D | 90 D | SuperField |
|---|---:|---:|---:|---:|
| Approximate magnification factor | 0.9 | 1.1 | 1.3 | 1.3 |
| Field of view (degrees) | 70 | 80 | 75 | 100 |

All values are rounded.

Volk states that the **90 D lens** has a smaller diameter to facilitate examination through small pupils. This design can cause **field cropping**, which explains why its field of view may be smaller than that of the 78 D lens.

The fields of view in this table refer to the area visible in a **single gaze position**. The examinable area with each lens increases when the patient changes gaze. Tilting the lens may add approximately **15°** to the stated field of view.

There is no universally accepted standard defining exactly which fundus region can be examined with each lens. The following is an approximate guide, assuming full pupillary dilation:

| Structure | Approximate diameter from the foveal center (degrees) | Suitable slit-lamp lenses |
|---|---:|---|
| Posterior pole | 0–30 | All lenses |
| Near periphery | 30–60 | 78 D, 90 D, SuperField |
| Mid-periphery | 60–90 | 90 D, Goldmann three-mirror, SuperField |
| Equator | 90–110 | Goldmann three-mirror, SuperField |
| Far periphery | 110–150 | Goldmann three-mirror, SuperField |
| Ora serrata | 150–160 | SuperField, wide-field contact lens, digital wide-field Volk lens; usually binocular indirect ophthalmoscopy |

*The regional classification is based on the Duke-Elder classification, which is not used in BCSC. The angular boundaries are approximate estimates and are not specified in that classification.*
`,
        },
      ],
    },

    // FUNDUS CAMERA
    {
      slug: "fundus-camera",
      title: "Fundus Camera",
      description: "Fundus camera optics, viewing illumination, flash illumination, and image acquisition rate.",
      pages: [
        {
          id: "retina_2_9",
          type: "note",
          label: "Fundus Camera",
          text: `
The fundus camera uses the same basic optical principles as **indirect ophthalmoscopy**.

It uses a low-intensity light source called **viewing illumination** to visualize and focus the fundus. A high-intensity pulse called **flash illumination** is then used to capture the final image.

The dual-illumination system is designed to obtain the best possible image quality. However, the capacitor that powers the flash unit must recharge between exposures, limiting the acquisition rate to approximately **one image per second**.


`,
        },
      ],
    },

    // COLOR FUNDUS PHOTOGRAPHY
    {
      slug: "color-fundus-photography",
      title: "Color Fundus Photography",
      description: "Color reproduction, image noise, spatial resolution, media opacity, and filter-based angiographic and autofluorescence imaging.",
      pages: [
        {
          id: "retina_2_10",
          type: "note",
          label: "Color Fundus Photography",
          text: `
Color fundus photography provides the highest performance in terms of **color reproduction, low image noise, and spatial resolution** among fundus imaging modalities.

Media opacity causes light scattering and reduces image contrast.

Adding different filters to a fundus camera allows acquisition of:

* Fluorescein angiography (FA)
* Indocyanine green angiography (ICGA)
* Fundus autofluorescence (FAF)
`,
        },
        {
          id: "retina_2_11",
          type: "fillBlank",
          label: "Color Fundus Photography",
          text: `Among fundus imaging modalities, ______ provides the highest spatial resolution and the lowest image noise.`,
          answer: `color fundus photography`,
        },
      ],
    },

    // SCANNING LASER OPHTHALMOSCOPY
    {
      slug: "scanning-laser-ophthalmoscopy",
      title: "Scanning Laser Ophthalmoscopy",
      description: "The two main SLO approaches: confocal scanning laser ophthalmoscopy and ellipsoidal-mirror scanning laser ophthalmoscopy.",
      pages: [
        {
          id: "retina_2_12",
          type: "note",
          label: "Scanning Laser Ophthalmoscopy",
          text: `
There are two main types of scanning laser ophthalmoscopy (SLO):

* **Confocal SLO**
* **Ellipsoidal-mirror SLO**
`,
        },
      ],
    },

    // CONFOCAL SLO
    {
      slug: "confocal-slo",
      title: "Confocal Scanning Laser Ophthalmoscopy",
      description: "Confocal SLO image acquisition, Maxwellian-view optics, raster scanning, and the role of confocal detection in short-wavelength fundus autofluorescence.",
      pages: [
        {
          id: "retina_2_13",
          type: "note",
          label: "Confocal SLO",
          text: `
Confocal SLO can function as a fundus camera. With additional components, it can also acquire **FA, ICGA, and FAF** images.

---

**Maxwellian-view system**

SLO uses a **Maxwellian-view optical system** to image the retina. A lens system forms an image of the light source at the pupil, and the beam then enters the eye and reaches the retina. One advantage is that this arrangement can permit imaging through **small pupils**.

The light subsequently scans the retina in a **raster pattern**. Returning light is detected by a photodiode and converted into an electrical signal, which is used to construct the image.

---

**Why confocal SLO can acquire short-wavelength FAF**

In confocal SLO, light scattering from the crystalline lens can be rejected, allowing FAF acquisition with short wavelengths.

Each fluorophore has an **excitation spectrum** and an **emission spectrum**. For lipofuscin, the excitation spectrum lies mainly at short wavelengths, particularly blue light.

There are two problems with using blue light:

1. Short wavelengths undergo more scattering.
2. Part of the crystalline lens autofluorescence emission spectrum also lies in the ultraviolet and blue range.

Confocal SLO addresses these problems by placing a **pinhole** in the detection pathway. The pinhole rejects unwanted out-of-focus and scattered light, enabling blue-light FAF acquisition.

Nonconfocal systems often use longer wavelengths, such as green light, to reduce these problems. However, longer excitation wavelengths may produce a weaker lipofuscin autofluorescence signal.

---

**Multicolor SLO imaging**

SLO can also generate a fundus-like image using three wavelengths simultaneously:

* Blue
* Green
* Infrared

The resulting image is not a true color photograph. It is a reconstruction from three monochromatic images; therefore, SLO images may have an unnatural color appearance compared with color fundus photographs.

The purpose of SLO imaging is not necessarily to reproduce the conventional funduscopic appearance. Each wavelength is intended to emphasize particular structures:

* **Blue:** superficial retinal structures, such as the retinal nerve fiber layer (RNFL) and vitreoretinal interface
* **Green:** middle retinal structures, including blood vessels and hemorrhages
* **Infrared:** deeper structures, including the RPE and selected choroidal details

`,
        },
      ],
    },

    // SLO INFRARED IMAGING
    {
      slug: "slo-infrared-imaging",
      title: "SLO Infrared Imaging",
      description: "Infrared SLO for pseudodrusen and choroidal nevus visualization, as well as eye-movement tracking.",
      pages: [
        {
          id: "retina_2_14",
          type: "note",
          label: "SLO Infrared Imaging",
          text: `
Infrared SLO images are useful for:

* Demonstrating **pseudodrusen**, often better than color fundus photography
* Demonstrating **choroidal nevi**, which appear bright
* **Eye-movement tracking**
`,
        },
        {
          id: "retina_2_15",
          type: "mcq",
          label: "SLO Infrared Imaging",
          question: "Which statement about infrared fundus images is **incorrect**?",
          options: [
            "They have less image noise than color fundus photographs.",
            "They demonstrate pseudodrusen better than color fundus photography.",
            "They show choroidal nevi as bright lesions.",
            "They can be used for eye-movement tracking.",
          ],
          correctAnswer: 0,
          explanation: `**(A)** is incorrect. Color fundus photography has the lowest image noise among fundus imaging modalities. **(B)** Infrared imaging can demonstrate pseudodrusen better than color fundus photography. **(C)** Choroidal nevi appear bright on infrared images. **(D)** Infrared fundus images can be used for eye-movement tracking.`,
        },
      ],
    },

    // SLO FUNDUS AUTOFLUORESCENCE
    {
      slug: "slo-fundus-autofluorescence",
      title: "SLO Fundus Autofluorescence",
      description: "Excitation laser, emission filtering, detector gain, and normal foveal hypoautofluorescence on SLO-FAF.",
      pages: [
        {
          id: "retina_2_16",
          type: "note",
          label: "SLO-FAF",
          text: `
FAF uses an excitation laser and an emission filter. Unlike FA, it does not require an injected dye. To compensate for the lower signal, the detector gain is increased.

In blue-green FAF images, macular pigments absorb short-wavelength light. Consequently, the fovea normally appears as a central **hypoautofluorescent** area.
`,
        },
      ],
    },

    // ELLIPSOIDAL MIRROR SLO
    {
      slug: "ellipsoidal-mirror-slo",
      title: "Ellipsoidal-Mirror Scanning Laser Ophthalmoscopy",
      description: "Ultra-widefield ellipsoidal-mirror SLO, Optos field-of-view conventions, reconstructed color images, angiography capabilities, and confocality.",
      pages: [
        {
          id: "retina_2_17",
          type: "note",
          label: "Ellipsoidal-Mirror SLO",
          text: `
Commercial systems based on **ellipsoidal-mirror SLO** generally cover an angle of approximately **200°** and are therefore classified as **ultra-widefield** systems. By asking the patient to look in different directions, images of almost the entire retina can be obtained.

However, acquisition requires multiple imaging positions, and real-time video-rate imaging is not possible.

---

**Understanding the 200° field of view**

The 200° value should not be directly compared with the approximate fields of view listed for fundus lenses or conventional fundus cameras.

The field of view of instruments such as fundus lenses and fundus cameras is generally calculated from the eye's **nodal point**. In contrast, the approximately 200° field of view reported for the Optos ultra-widefield system, an ellipsoidal-mirror SLO, is calculated from the **geometric center of the eyeball**.

Therefore, despite the stated 200° field of view, the patient still needs to change gaze to image all retinal regions.

---

Ellipsoidal-mirror SLO uses **red and green lasers** to acquire images that are subsequently reconstructed. As with confocal SLO, the resulting colors are not fully natural because the image is reconstructed from monochromatic channels.

These systems can acquire **FA, ICGA, and FAF**. For technical reasons, they may use a green laser for FAF.

The ellipsoidal-mirror system has **limited confocality**. In a fully confocal system, the returning signal passes through a pinhole before image recording, improving focus by rejecting out-of-focus light.

In practice, SLO systems cannot always be divided into mutually exclusive categories based on a single optical principle. For example, Optos systems may use aspects of both techniques.
`,
        },
        {
          id: "retina_2_18",
          type: "fillBlank",
          label: "Ellipsoidal-Mirror SLO",
          text: `For FAF, confocal SLO generally uses a ______ laser, whereas ellipsoidal-mirror SLO may use a ______ laser.`,
          answer: `blue; green`,
        },
      ],
    },

    // OPTICAL COHERENCE TOMOGRAPHY
    {
      slug: "optical-coherence-tomography",
      title: "Optical Coherence Tomography",
      description: "OCT interferometry, low temporal coherence, time-domain and Fourier-domain systems, SD-OCT versus SS-OCT, and volume-scan representations.",
      pages: [
        {
          id: "retina_2_19",
          type: "note",
          label: "Optical Coherence Tomography",
          text: `
In OCT, a **low-coherence light beam** is directed toward a beam splitter. One part of the beam travels to a reference mirror, while the other part reaches the retina. Light reflected from both paths returns to the detector, where the interaction between the two beams produces an **interference signal**.

---

**A simplified explanation of OCT interference**

The physics of this process involves wave interference and can become quite complex. For a simplified understanding, interference can be constructive, destructive, or neutral.

The key principle of OCT is to arrange for light reflected from selected retinal locations to interfere constructively or destructively with light from the reference mirror, while signals from other locations are largely excluded.

When two beams do not have a consistent relationship to each other (that is, they are neither sufficiently similar nor consistently opposite in phase), constructive and destructive interference occur at different points and tend to cancel when considered overall. The net signal intensity therefore does not change substantially relative to the reference beam.

OCT uses a light source with a complex, rapidly changing wave pattern and **low temporal coherence**. Only reflections that have traveled an optical path similar to that of the reference beam can produce a detectable interference signal. Even a small difference in retinal depth produces a different wave pattern and reduces the interference signal.

In this way, a signal is generated from the location of interest. The reference mirror is then moved, and another scan is acquired at the corresponding optical path length.

This moving-reference-mirror mechanism applies to **time-domain OCT (TD-OCT)**. In **Fourier-domain OCT (FD-OCT)**, including spectral-domain OCT (SD-OCT) and swept-source OCT (SS-OCT), the reference mirror remains fixed and interference is analyzed using wavelength-dependent information.

Low coherence means that the combination of wavelengths contributing to the light changes rapidly over time. This allows the system to localize reflected signals from the retinal surface with an axial resolution of approximately **5–7 µm**.

---

**Time-domain versus Fourier-domain OCT**

* **TD-OCT:** the retina is sampled point by point. Each point produces an A-scan, and the A-scans are combined to form a cross-sectional image.
* **FD-OCT:** systems such as SD-OCT and SS-OCT acquire A-scan information using a different detection strategy, without moving the reference mirror for each depth position.

**SD-OCT:** the reference mirror remains fixed. A spectrometer separates the interference signal according to wavelength.

**SS-OCT:** the reference mirror also remains fixed, but the source wavelength is rapidly swept over a range. The interference signal intensity is measured across that wavelength range.

The image resolution of both **SD-OCT and SS-OCT is higher than that of TD-OCT**.

---

**SS-OCT compared with SD-OCT**

SS-OCT generally offers:

* Higher imaging speed
* Wider scanning range
* Simultaneous visualization of structures from the vitreous to the choroid
* Better penetration through media opacities
* Higher cost
* Lower axial resolution

Choroidal imaging is also possible with SD-OCT using **enhanced depth imaging (EDI-OCT)**.

---

**From A-scans to volume scans**

SD-OCT and SS-OCT systems assemble A-scan information into B-scans and then combine multiple B-scans into a **volume scan**, which is stored in the computer. The smallest unit of a volume scan is a **voxel**, analogous to a pixel in a two-dimensional image.

Volume-scan data can be displayed in several ways:

* **C-scan:** a horizontal cross-sectional scan, analogous to a B-scan but oriented perpendicular to it. An important limitation is that the eye is curved; therefore, a flat horizontal section does not follow the anatomic curvature of the tissue.
* **En face slab/scan:** a horizontal view with a defined thickness. Layer segmentation allows the slab to follow the anatomic contour of the tissue. En face slabs are useful for measuring layer thickness and generating **thickness maps**.
* **Volume-rendered imaging:** a three-dimensional reconstruction of the scan data. It is not yet widely used in ophthalmology.

---

**Slice versus slab: understanding en face imaging**

A **slice** is a thin section without a defined thickness. A **slab**, in contrast, is a thicker section. The term *en face* means viewed from the front.

In OCT, an en face slab represents a selected retinal volume bounded by an anterior and a posterior segmentation line. Unlike a C-scan, which is a single cross-sectional plane, the slab has a defined thickness and is viewed from the front. Thus, a three-dimensional tissue volume is represented in a two-dimensional image.

One way to conceptualize this is to imagine representing the positions of objects between two planets in a two-dimensional image as viewed by an observer on Earth.
`,
        },
        {
          id: "retina_2_20",
          type: "mcq",
          label: "Optical Coherence Tomography",
          question: "Which of the following is **not** an advantage of SS-OCT over SD-OCT?",
          options: [
            "Higher imaging speed",
            "Higher axial resolution",
            "Better penetration through media opacities",
            "Wider scanning range",
          ],
          correctAnswer: 1,
          explanation: `**(B)** is correct. Axial resolution is generally **higher in SD-OCT** than in SS-OCT. SS-OCT offers higher imaging speed, a wider scanning range, and better penetration through media opacities.`,
        },
        {
          id: "retina_2_21",
          type: "mcq",
          label: "Optical Coherence Tomography",
          question: "Which statement about C-scans in OCT is **correct**?",
          options: [
            "A C-scan is a three-dimensional reconstruction of B-scans.",
            "Thickness maps are generated using C-scans.",
            "A C-scan does not follow the anatomic contour of the tissue.",
            "A C-scan is generated using layer segmentation.",
          ],
          correctAnswer: 2,
          explanation: `**(A)** A C-scan is a two-dimensional horizontal section, not a three-dimensional reconstruction. **(B, D)** Thickness maps are generated using segmented **en face slabs**, which follow the anatomic contour of the tissue. **(C)** is correct: a flat C-scan does not follow the curvature of the eye or the anatomic course of the retinal layers.`,
        },
      ],
    },

    // EYE MOVEMENT TRACKING
    {
      slug: "eye-movement-tracking",
      title: "Eye-Movement Tracking",
      description: "Fundus-based tracking, retinal feature recognition, pattern registration, motion correction, blink detection, and repeatable follow-up scanning.",
      pages: [
        {
          id: "retina_2_22",
          type: "note",
          label: "Eye-Movement Tracking",
          text: `
Eye-movement tracking uses fundus images to recognize retinal **features** and perform **pattern registration**.

Its advantages include:

* Improving image quality by correcting for eye movements
* Detecting blinking and rescanning regions affected by artifacts
* Allowing repeat scans of the same fundus location during follow-up
`,
        },
      ],
    },

    // OCT ANGIOGRAPHY
    {
      slug: "oct-angiography",
      title: "Optical Coherence Tomography Angiography",
      description: "OCTA motion-contrast principles, vascular plexus visualization, depth resolution, comparison with FA, and common imaging artifacts.",
      pages: [
        {
          id: "retina_2_23",
          type: "note",
          label: "OCT Angiography",
          text: `
OCTA is based on acquiring **motion-contrast images** of the retina. The underlying assumption is that static retinal tissue does not change its contrast between repeated scans, whereas blood flow causes detectable changes in the signal at vascular locations.

Several images of the same selected region are acquired. Pixel values are compared across the repeated scans. Regions with stable contrast (nonvascular tissue) are displayed in black, while regions with changing contrast (blood vessels) are displayed in white.

---

**Advantages of OCTA**

* High spatial resolution for retinal vascular imaging
* Depth-resolved visualization
* Repeated acquisition of scans from the same location
* Three-dimensional volumetric data describing blood flow within the retina
* Visualization of the **superficial capillary plexus (SCP)**, **deep capillary plexus (DCP)**, and **radial peripapillary capillary (RPC)** network
* Noninvasive
* Rapid acquisition

---

**Important qualifications**

OCTA generates a raw **three-dimensional volumetric dataset**, but its routine clinical output consists mainly of **en face images of different slabs**, rather than a fully rendered three-dimensional visualization.

Not all OCTA devices have built-in eye tracking by default. The phrase "repeated acquisition of scans from the same location" refers to the acquisition of several scans from the same region at short time intervals, allowing signal contrast to be compared across those scans. Eye movement during acquisition can still produce motion artifacts.

Because of its high spatial resolution, OCTA can distinguish adjacent structures. However, currently available commercial systems have important limitations involving **sampling density, scan area relative to the entire fundus, and signal quality**.

Unlike OCTA, **FA is generally capable of showing only the SCP** in routine retinal vascular imaging and does not provide the same depth-resolved visualization of the deeper capillary plexus.

A major limitation of OCTA compared with FA is its inability to demonstrate **vascular leakage**.

OCTA can be performed using both **SD-OCT and SS-OCT** platforms. SS-OCT generally provides better visualization of choroidal circulation. This should not be confused with the term *depth-resolved*: in OCTA, lesion depth can be identified directly from the segmented OCT volume. In FA, lesion depth is inferred from dye transit time or from the lesion's relationship to retinal vessels; the device does not independently display lesions according to their depth.

`,
        },
      ],
    },

    // OCTA ARTIFACTS
    {
      slug: "octa-artifacts",
      title: "OCTA Artifacts",
      description: "Motion artifacts, projection artifacts, and signal voids caused by absent or undetectably slow blood flow.",
      pages: [
        {
          id: "retina_2_24",
          type: "note",
          label: "OCTA Artifacts",
          text: `
**OCTA artifacts**

* **Motion artifact:** caused by eye movement during image acquisition.
* **Projection artifact:** a superficial vessel can alter the returning light signal from deeper structures. Because the signal changes across repeated scans, the device may incorrectly identify a corresponding vascular structure in the deeper retinal layers. In other words, superficial vessels may appear to be projected into deeper slabs.
* **Signal void:** dark regions on OCTA that may result from either absent blood flow or flow that is too slow to be detected.

An important example of signal void is a **microaneurysm**. Slow blood flow within a microaneurysm may prevent reliable detection. Newer commercial systems have improved sensitivity to slow flow.

`,
        },
        {
          id: "retina_2_25",
          type: "mcq",
          label: "OCT Angiography",
          question: "Which of the following statements is **correct**?",
          options: [
            "FA cannot demonstrate the radial peripapillary capillary network.",
            "A signal void on OCTA occurs only when blood flow is absent.",
            "Projection artifact on OCTA refers to deep vessels appearing in superficial retinal slabs.",
            "Choroidal nevi appear dark on infrared images.",
          ],
          correctAnswer: 0,
          explanation: `**(A)** is correct. FA does not provide the depth-resolved visualization needed to separately demonstrate the RPC network in the way OCTA does. **(B)** A signal void does not necessarily indicate absent perfusion; flow may simply be too slow to detect. **(C)** Projection artifact typically causes superficial vessels to appear in deeper slabs, not the reverse. **(D)** Choroidal nevi appear bright on infrared images.`,
        },
      ],
    },

    
    // FUNDUS AUTOFLUORESCENCE
    {
      slug: "fundus-autofluorescence",
      title: "Fundus Autofluorescence",
      description: "Retinal fluorophores, lipofuscin bisretinoids and melanin, FAF patterns, and clinical applications in RPE disease and posterior uveitis.",
      images: [
        {
          id: "fundus-autofluorescence",
          src: "/images/retina/chapter-2/FAF.png",
          alt: "Fundus autofluorescence",
        },
      ],
      pages: [
        {
          id: "retina_2_26",
          type: "note",
          label: "Fundus Autofluorescence",
          text: `
The fundus contains substances called **fluorophores**, which are capable of producing fluorescence. The most important fluorophores relevant to fundus autofluorescence include:

* **Bisretinoids**, which are components of lipofuscin
* **Melanin**

---

**Lipofuscin and RPE autofluorescence**

Lipofuscin is a pigment-containing granule in the RPE that forms as undigested material accumulates in lysosomes. It contains several different components, including fluorophores. The most important fluorophores in lipofuscin are **bisretinoids**, which produce autofluorescence.

These compounds are present in normal RPE cells and therefore produce a normal autofluorescence signal. When RPE cells die, the normal autofluorescent pattern is lost and the affected region becomes **hypoautofluorescent**.

---

**Clinical applications of FAF**

* Detection of an **RPE tear**
* Monitoring **geographic atrophy**
* Monitoring chorioretinal lesions in posterior uveitis. A **hyperautofluorescent lesion border** may indicate active inflammation.

[[image:fundus-autofluorescence]]
`,
        },

        {
          id: "retina_2_27",
          type: "fillBlank",
          label: "Fundus Autofluorescence",
          text: `The most important fluorophores contributing to fundus autofluorescence are ______ and ______.`,
          answer: `lipofuscin (bisretinoids); melanin`,
        },
      ],
    },

    // FAF IMAGING SYSTEMS
    {
      slug: "faf-imaging-systems",
      title: "FAF Imaging Systems",
      description: "Fundus-camera and SLO autofluorescence, excitation and emission wavelengths, macular pigment absorption, and the trade-offs between blue- and green-light FAF.",
      pages: [
        {
          id: "retina_2_28",
          type: "note",
          label: "FAF Imaging Systems",
          text: `
Two main imaging systems are used for FAF:

* **Fundus camera:** emits green light and detects orange light.
* **Scanning laser ophthalmoscopy (SLO).**

The textbook discusses at length that confocal SLO generally uses blue light, whereas nonconfocal systems use longer wavelengths such as green. However, in its discussion of FAF, it also notes that early SLO systems used blue light and that green light is now used in some systems because blue light is absorbed by macular pigments.

Several factors must be considered when selecting the excitation wavelength for FAF:

1. Lipofuscin is more strongly excited by blue light.
2. The crystalline lens exhibits appreciable autofluorescence in the blue spectrum.
3. Blue light undergoes more scattering than longer wavelengths.
4. Macular lutein and zeaxanthin absorb blue light, reducing the amount of light reaching the underlying RPE.

Consequently, neither green nor blue excitation has an absolute advantage in every setting.

---

**Blue-light versus green-light SLO-FAF**

| Feature | Blue light | Green light |
|---|---|---|
| Absorption by macular pigments | Greater | Lower |
| Sensitivity to lipofuscin fluorophores | Higher | Lower |
| Crystalline lens autofluorescence | Greater | Lower |
| Typical association in the described systems | Confocal SLO | Ellipsoidal-mirror SLO |

---

In **fundus-camera FAF**, the excitation wavelength is in the **green** range and the detected emission is in the **orange** range.
`,
        },
        {
          id: "retina_2_29",
          type: "fillBlank",
          label: "FAF Imaging Systems",
          text: `In fundus-camera FAF, the excitation light is in the ______ range and the detected emission is in the ______ range.`,
          answer: `green; orange`,
        },
        {
          id: "retina_2_30",
          type: "mcq",
          label: "FAF Imaging Systems",
          question: "Which of the following statements is **correct**?",
          options: [
            "Fundus-camera FAF uses blue excitation light.",
            "Lipofuscin is the main source of autofluorescence in near-infrared FAF.",
            "SLO-FAF is better than fundus-camera FAF for demonstrating the autofluorescent material in CSCR.",
            "Macular pigments absorb blue light more strongly than green light.",
          ],
          correctAnswer: 3,
          explanation: `**(A)** Fundus-camera FAF uses green excitation light and detects orange emission. **(B)** Near-infrared FAF is mainly associated with melanolipofuscin and melanolysosomes. **(C)** In CSCR, retinal separation from the RPE can make SLO systems, which are focused on the RPE, less suitable for demonstrating subretinal autofluorescent material than fundus-camera FAF. **(D)** is correct: macular pigments absorb blue light more strongly than green light.`,
        },
      ],
    },

    // FAF IN CSCR
    {
      slug: "faf-in-cscr",
      title: "Fundus Autofluorescence in CSCR",
      description: "Autofluorescence patterns in central serous chorioretinopathy and other chronic disorders with persistent separation of the neurosensory retina from the RPE.",
      pages: [
        {
          id: "retina_2_31",
          type: "note",
          label: "FAF in CSCR",
          text: `
In **central serous chorioretinopathy (CSCR)**, areas corresponding to subretinal fluid (SRF) and leakage may show a **hypoautofluorescent** appearance (see Chapter 9).

In disorders in which the retina remains chronically separated from the RPE, phagocytosis of photoreceptor outer segments is impaired. This results in the accumulation of reflective material beneath the retina.

Conditions that may involve this mechanism include:

* CSCR
* Vitelliform macular dystrophy
* Adult-onset vitelliform lesions
* Chronic rhegmatogenous retinal detachment (RRD)
* Chronic optic pit maculopathy

For this reason, chronic CSCR may develop a **bright, yellow, hyperautofluorescent** appearance.

Subretinal autofluorescent material is generally easier to demonstrate with **fundus-camera FAF** than with SLO-FAF for two reasons:

1. In confocal SLO, the system is focused on the RPE, whereas the detached retina lies outside the confocal plane.
2. The excitation and detection characteristics of fundus-camera FAF may be more suitable for fluorophores within the detached retina.

Crystalline lens autofluorescence is related to **tryptophan** and **nonenzymatic glycation of lens proteins**.
`,
        },
        {
          id: "retina_2_32",
          type: "fillBlank",
          label: "FAF in CSCR",
          text: `In patients with CSCR, FAF is generally better performed using a ______.`,
          answer: `fundus camera`,
        },
      ],
    },

    // NEAR-INFRARED FAF
    {
      slug: "near-infrared-faf",
      title: "Near-Infrared Fundus Autofluorescence",
      description: "Near-infrared FAF acquisition wavelengths and the contribution of melanolipofuscin and melanolysosomes.",
      pages: [
        {
          id: "retina_2_33",
          type: "note",
          label: "Near-Infrared FAF",
          text: `
Near-infrared FAF is acquired by illuminating the fundus at approximately **787 nm** and detecting wavelengths **above 800 nm**.

Its autofluorescence signal is associated with **melanolysosomes** and **melanolipofuscin**.
`,
        },
        {
          id: "retina_2_34",
          type: "fillBlank",
          label: "Near-Infrared FAF",
          text: `The main sources of autofluorescence in near-infrared FAF are ______ and ______.`,
          answer: `melanolysosomes; melanolipofuscin`,
        },
      ],
    },

    // TIME-RESOLVED FLUORESCENCE
    {
      slug: "time-resolved-fluorescence",
      title: "Time-Resolved Fluorescence",
      description: "Fluorescence lifetime analysis and phasor analysis for fluorophore identification and tissue redox assessment.",
      pages: [
        {
          id: "retina_2_35",
          type: "note",
          label: "Time-Resolved Fluorescence",
          text: `
Time-resolved fluorescence measures the time course of fluorescence emission. It can distinguish molecules that emit light at the same wavelength but have different fluorescence lifetimes.

A mathematical method called **phasor analysis** can be used as a molecular fingerprint to help identify fluorophores. It can also provide information about the **oxidation-reduction state** of the tissue.
`,
        },
      ],
    },

    // HYPERSPECTRAL AUTOFLUORESCENCE
    {
      slug: "hyperspectral-autofluorescence",
      title: "Hyperspectral Autofluorescence",
      description: "Analysis of fluorescence emission spectra to distinguish the molecular sources of autofluorescence.",
      pages: [
        {
          id: "retina_2_36",
          type: "note",
          label: "Hyperspectral Autofluorescence",
          text: `
Hyperspectral autofluorescence does not measure fluorescence intensity alone. It also analyzes the emitted wavelengths to help distinguish the molecules responsible for the signal.
`,
        },
      ],
    },

    // ADAPTIVE OPTICS
    {
      slug: "adaptive-optics",
      title: "Adaptive Optics",
      description: "Adaptive-optics retinal imaging, correction of ocular aberrations, direct visualization of photoreceptors and RPE, and limitations in media opacity.",
      pages: [
        {
          id: "retina_2_37",
          type: "note",
          label: "Adaptive Optics",
          text: `
**Adaptive optics** is a time-consuming and expensive imaging technique. By correcting optical aberrations, it can allow direct visualization of **photoreceptors** and, in some systems, **RPE cells**.

Media opacity can prevent adequate image acquisition.

The textbook states that adaptive optics cannot be used in patients with media opacity or an intraocular lens (IOL). This statement is too broad and may refer to a particular system. It is not generally correct to conclude that adaptive-optics imaging is impossible in all pseudophakic patients.
`,
        },
      ],
    },

    
    // FLUORESCEIN ANGIOGRAPHY
    {
      slug: "fluorescein-angiography",
      title: "Fluorescein Angiography",
      description: "Fluorescein properties, excitation and emission wavelengths, retinal and choroidal filling phases, and angiographic patterns.",
      images: [
  {
    id: "fluorescein-angiography",
    src: "/images/retina/chapter-2/FAG.png",
    alt: "Fluorescein angiography",
    title: "Fluorescein Angiography",
    caption:
      "Fluorescein angiography demonstrates retinal and choroidal vascular filling, allowing assessment of vascular perfusion and abnormalities of the blood-retinal barrier.",
  },
  {
    id: "fluorescein-angiographic-patterns",
    src: "/images/retina/chapter-2/FAG%20Patterns.png",
    alt: "Fluorescein angiographic patterns",
    title: "Fluorescein Angiographic Patterns",
    caption:
      "Fluorescein angiographic findings are classified into hypofluorescence and hyperfluorescence, with characteristic patterns including leakage, staining, pooling, and window defects.",
  },
],
      pages: [
        {
          id: "retina_2_38",
          type: "note",
          label: "Fluorescein Angiography",
          text: `
Fluorescein is available in different concentrations and produces a color ranging from yellow to orange-red, depending on its concentration. Commonly used doses include:

* **2–3 mL of a 25% solution**
* **5 mL of a 10% solution**

The selected solution is injected into an **antecubital vein**. It then circulates to the fundus according to the timing described below.

---

**Excitation and emission wavelengths**

The excitation wavelength used for fluorescein angiography is blue-green light at approximately **465–490 nm**. The detected emission is a narrow band of yellow light at approximately **520–530 nm**.

In other words, the angiographic filter blocks most wavelengths and allows the green-yellow fluorescence emitted by fluorescein to reach the detector. The resulting image is displayed in **black and white**.

Approximately **80% of fluorescein in the blood is protein-bound**.

Under normal conditions, fluorescein leaks from the choriocapillaris into the surrounding tissue. However, the blood-retinal barrier prevents fluorescein from passing from retinal vessels into the retinal tissue.

Causes of retinal vascular leakage include:

* Neovascularization
* Vasculitis
* Ischemia and damage to the blood-ocular barrier

---

**Interpreting leakage in diabetic retinopathy**

In a patient with diabetes, the presence of leakage does not necessarily indicate neovascularization. Leakage may simply result from damage to the vessel wall.

The two processes can be distinguished by their **morphology, intensity, and location**. Leakage from neovascularization is typically **preretinal and extends toward the vitreous**, whereas leakage within the retinal tissue favors vascular wall damage secondary to ischemia.

---

**Why fluorescein is not ideal for routine choroidal imaging**

Fluorescein provides inadequate contrast for routine visualization of the choroid for two main reasons:

1. **Rapid leakage from the choriocapillaris:** staining of Bruch membrane and the stroma obscures choroidal details.
2. **Absorption and scattering** within the RPE and choroid.

---

**Phases of normal fluorescein angiography**

| Phase | Timing | Main structures or findings |
|---|---|---|
| Choroidal flush (pre-arterial phase) | 8–12 seconds after injection | Choroidal filling |
| Arterial phase | 11–18 seconds after injection | Retinal arterioles |
| Arteriovenous phase | 1–3 seconds after the arterial phase | Complete arterial and capillary filling; laminar flow in large veins (peak phase) |
| Venous phase | 5–10 seconds after the arteriovenous phase | Complete venous filling |
| Recirculation / mid-phase | 2–4 minutes after injection | Recirculation of fluorescein |
| Late phase | After 4–5 minutes | Gradual clearance of fluorescein from retinal and choroidal vessels |

There are **six main phases** in normal fluorescein angiography.

Choroidal filling is not uniform. It follows a **lobular pattern**, and some regions fill later than others. Nevertheless, as a general rule, the choroid should be fully filled by the arteriovenous phase, when laminar flow is visible. Failure to do so indicates **delayed choroidal filling**.

[[image:fluorescein-angiography]]

---

**Why the fovea is dark on FA**

The fovea is normally hypofluorescent for several reasons:

* The foveal avascular zone (FAZ)
* Macular pigments
* Tall RPE cells with a higher melanin content

---

**Fluorescein angiographic patterns**

Angiographic findings are broadly classified as **hypofluorescence** or **hyperfluorescence**. Each category includes characteristic patterns.

| Category | Pattern | Typical etiology / definition |
|---|---|---|
| Hypofluorescence | Vascular filling defect | Arterial, venous, or capillary obstruction; delayed or absent vascular filling |
| Hypofluorescence | Blocked fluorescence | Fibrosis, pigment, or blood blocking the fluorescence signal |
| Hyperfluorescence | Leakage | Progressive and substantial increase in both the intensity and area of fluorescence over time |
| Hyperfluorescence | Staining | Fluorescein enters solid tissue that retains the dye, such as a scar, drusen, vessel wall, optic nerve tissue, or sclera. Intensity increases without enlargement; shape is usually irregular. |
| Hyperfluorescence | Pooling | Fluorescein accumulates in a fluid-filled space in the retina or choroid, such as a PED or CSCR. Intensity may increase without enlargement; the shape is usually regular, with a well-defined round or oval border. |
| Hyperfluorescence | Transmission / window defect | Early hyperfluorescence that reaches its maximum with peak choroidal filling; intensity decreases later without a change in size. |

[[image:fluorescein-angiographic-patterns]]

Multiple angiographic patterns may coexist in the same eye. For example, FA in an eye with **choroidal neovascularization (CNV)** may show:

* Segmental choroidal filling delay
* Foveal hyperfluorescence
* Late leakage from the CNV

`,
        },
      ],
    },


    // FLUORESCEIN ANGIOGRAPHY COMPLICATIONS
    {
      slug: "fluorescein-angiography-complications",
      title: "Complications of Fluorescein Angiography",
      description: "Systemic reactions, urticaria management, fluorescein extravasation, and local care after injection complications.",
      pages: [
        {
          id: "retina_2_39",
          type: "note",
          label: "FA Complications",
          text: `
**Complications of fluorescein angiography**

A resuscitation trolley should be available during imaging. Potential complications include:

* Temporary yellow discoloration of the skin and conjunctiva for **6–12 hours**, which may occur in all patients
* Nausea and vomiting
* Urticaria
* Hypotension
* Shock
* Laryngospasm
* Death (rare; approximately **1 in 222,000**)

Nausea usually resolves spontaneously within seconds without treatment.

A previous episode of urticaria after FA increases the risk of a recurrent reaction. Prophylactic antihistamines, with or without corticosteroids, may reduce the risk of hypersensitivity. If urticaria occurs, treatment is with **diphenhydramine**.

Extravasation of fluorescein into the subcutaneous tissue during injection is painful. Management includes an ice pack over the site for **5–10 minutes**, followed by follow-up over the next hours and days until edema, pain, and erythema resolve.


`,
        },
        {
          id: "retina_2_40",
          type: "mcq",
          label: "Fluorescein Angiography",
          question: "Which statement about fluorescein angiography is **correct**?",
          options: [
            "Approximately 98% of fluorescein is protein-bound.",
            "A previous episode of urticaria does not increase the risk of a recurrent reaction.",
            "Fluorescein is teratogenic, so FA must not be performed during the first trimester.",
            "The excitation wavelength is approximately 480 nm, and the detected emission is approximately 520 nm.",
          ],
          correctAnswer: 3,
          explanation: `**(A)** Approximately **80% of fluorescein** is protein-bound; approximately 98% of indocyanine green is protein-bound. **(B)** A previous episode of urticaria after FA increases the risk of a recurrent reaction. **(C)** Fluorescein teratogenicity has not been established; FA is preferably avoided during the first trimester when possible. **(D)** is correct: excitation is approximately 465–490 nm and emission is approximately 520–530 nm.
`,
        },
      ],
    },

    // FLUORESCEIN ANGIOGRAPHY IN PREGNANCY
    {
      slug: "fluorescein-angiography-in-pregnancy",
      title: "Fluorescein Angiography in Pregnancy",
      description: "Evidence regarding fluorescein teratogenicity, first-trimester precautions, and excretion into breast milk.",
      pages: [
        {
          id: "retina_2_41",
          type: "note",
          label: "FA in Pregnancy",
          text: `
The teratogenicity of fluorescein during pregnancy has not been established. Nevertheless, FA should be avoided during the **first trimester whenever possible**.

Fluorescein is excreted into **breast milk**.
`,
        },
      ],
    },

    // INDOCYANINE GREEN ANGIOGRAPHY
    {
      slug: "indocyanine-green-angiography",
      title: "Indocyanine Green Angiography",
      description: "ICG protein binding, infrared excitation and emission, choroidal imaging applications, pharmacokinetics, and adverse reactions.",
      pages: [
        {
          id: "retina_2_42",
          type: "note",
          label: "Indocyanine Green Angiography",
          text: `
Indocyanine green (ICG) is a water-soluble dye that is dissolved in **5% sodium iodide**. Approximately **98%** of ICG is protein-bound in the circulation.

Because of this strong protein binding, ICG does not leak through the fenestrations of the choriocapillaris in the same way as fluorescein. Therefore, choroidal structures remain visible during imaging rather than becoming obscured by diffuse dye leakage.

ICG is metabolized in the **liver** and excreted into the **bile**.

---

**Excitation and emission wavelengths**

Both excitation (**790–805 nm**) and emission (**825–835 nm**) wavelengths lie in the **near-infrared range**.

---

**Clinical applications of ICGA**

* Polypoidal choroidal vasculopathy (PCV)
* Detection of asymptomatic CNV in patients with drusen
* Investigation of the pathophysiology of type 3 CNV (retinal angiomatous proliferation, RAP)
* Birdshot chorioretinopathy
* Multifocal choroiditis
* Panuveitis
* CSCR

In CSCR, ICGA may show multiple areas of **choroidal hyperpermeability**.

FAF and EDI-OCT have largely replaced ICGA for imaging in some patients with uveitis and CSCR.

---

**Adverse reactions and contraindications**

Mild adverse reactions occur in fewer than **1%** of patients.

Because the ICG solution contains sodium iodide, **iodine hypersensitivity is a relative contraindication** to ICGA.

**Shellfish allergy is not a contraindication** to ICGA. Current understanding is that shellfish allergy is related to shellfish proteins. Historically, it was believed to result from the iodine content of shellfish, and ICGA was sometimes avoided in these patients. The textbook's emphasis that ICGA can be performed in patients with shellfish allergy refers to this outdated belief.
`,
        },
        {
          id: "retina_2_43",
          type: "mcq",
          label: "Indocyanine Green Angiography",
          question: "Which statement about ICGA is **correct**?",
          options: [
            "The emission wavelength is approximately 520 nm.",
            "Like fluorescein, ICG leaks from the choriocapillaris.",
            "Iodine hypersensitivity is a relative contraindication.",
            "ICGA is contraindicated in patients with shellfish allergy.",
          ],
          correctAnswer: 2,
          explanation: `**(A)** Both excitation and emission wavelengths are in the near-infrared range. **(B)** Unlike fluorescein, ICG does not significantly leak through the choriocapillaris because it is almost completely protein-bound. **(C)** is correct: iodine hypersensitivity is a relative contraindication. **(D)** Shellfish allergy is not a contraindication to ICGA.`,
        },
      ],
    },

    // B-SCAN ULTRASONOGRAPHY
    {
      slug: "b-scan-ultrasonography",
      title: "B-Scan Ultrasonography",
      description: "Ocular B-scan technique, piezoelectric transducers, axial and lateral resolution, clinical applications, and characteristic imaging findings.",
      pages: [
        {
          id: "retina_2_44",
          type: "note",
          label: "B-Scan Ultrasonography",
          text: `
B-scan ultrasonography is usually performed using a **10-MHz probe** placed over the closed eyelid. A **piezoelectric crystal** inside the transducer emits and receives sound waves.

Despite its advantages, two factors specifically limit its resolution:

---

**Lateral resolution**

Lateral resolution is the ability to distinguish two objects located at the same depth but separated laterally, in a direction perpendicular to the ultrasound beam.

The ultrasound beam is approximately **1 mm wide**, which substantially limits lateral resolution. If two lesions lie at the same depth and are separated by less than 1 mm, they may be displayed as a single lesion.

**Axial resolution**

Axial resolution is the ability to distinguish two objects located at different depths along the axis of ultrasound propagation.

The eye is a curved structure. Signals reflected from adjacent lateral surfaces may be received together, reducing axial resolution compared with imaging a flat target. This has been described in the textbook as **lateral summation of the signal**.

The phrase *lateral summation of the signal* is not a widely established term, and the textbook does not explain it clearly. In ultrasound imaging of a flat surface, beams reflected from nontarget points may travel away from the transducer. In the eye, however, the curvature of the globe means that beams may be reflected back from different locations along the A-scan path, thereby limiting axial resolution.

---

**Key resolution relationships**

* Ultrasound beam width limits **lateral resolution**.
* The curved geometry of the globe can reduce **axial resolution**.

---

**Clinical applications of B-scan ultrasonography**

* Measuring tumor thickness
* Detecting an intraocular foreign body (IOFB)
* Evaluating retinal or choroidal detachment
* Identifying retinal tears
* Evaluating the vitreous, particularly with dynamic scanning
* Differentiating retinoschisis from retinal detachment using dynamic scanning
* Examining the posterior segment in the presence of **opaque media**

**Optic disc drusen** appear on B-scan as a small, highly reflective focus at the optic nerve head, often with posterior acoustic shadowing.

**Silicone oil and intraocular gas** after vitrectomy reduce B-scan image quality.
`,
        },
        {
          id: "retina_2_45",
          type: "fillBlank",
          label: "B-Scan Ultrasonography",
          text: `The width of the ultrasound beam primarily limits ______ resolution.`,
          answer: `lateral`,
        },
        {
          id: "retina_2_46",
          type: "fillBlank",
          label: "B-Scan Ultrasonography",
          text: `The curved geometry of the globe can reduce ______ resolution.`,
          answer: `axial`,
        },
      ],
    },

    // ULTRASOUND BIOMICROSCOPY
    {
      slug: "ultrasound-biomicroscopy",
      title: "Ultrasound Biomicroscopy",
      description: "UBM frequency, resolution and tissue penetration, anterior-segment applications, and selected uses in posterior-segment practice.",
      pages: [
        {
          id: "retina_2_47",
          type: "note",
          label: "Ultrasound Biomicroscopy",
          text: `
Ultrasound biomicroscopy (UBM) uses high-frequency ultrasound at approximately **50 MHz**. This high frequency provides **high resolution** but limited tissue penetration.

Its routine applications are mainly limited to the **anterior chamber**, **ciliary body**, and **anterior vitreous interface**. However, UBM also has applications in a retina clinic, including:

* Intraocular tumors
* Iris cysts
* Intraocular foreign bodies (IOFBs)
* Anterior suprachoroidal effusion
* Cyclodialysis cleft
* Assessment of IOL position
* Examination in the presence of hyphema
`,
        },
      ],
    },
  ],
};
