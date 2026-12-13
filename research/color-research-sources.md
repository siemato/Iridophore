# Color research sources

Open-access source list for the color-language work, grouped by research field, with the
relation graph embedded: the field-level graph, then every source-to-source edge. This file
is self-contained: every source, link and relation lives in it, no external document needed.

## How this list was made

- 194 sources, gathered by live web search in the color-system thread, filtered to openly
  accessible full text (PMC, arXiv, open textbooks and lecture notes, standards bodies,
  institutional repositories, author-hosted PDFs, SEP/IEP, open-source docs).
- Each row records the direct link, the field it belongs to, its type and topic tags. Tags are
  what generate the relation edges: two sources sharing a tag are linked with a relation typed
  by their field pair (e.g. physics → anatomy `explains`; CVD → design `constrains`).
- Verification level: **search-result**. Every link was returned by a live search; the full
  texts were not read for this list. Treat OA status as likely, not audited: check the link
  before citing. Where a DOI resolves to an OA venue the note says so.
- Closed primaries are never linked directly: where a primary text is paywalled, the list
  carries openly available secondary sources that explain or quote it with context (knowledge
  by proxy), e.g. Moon & Spencer via a critical commentary, Albers via a JAIC article. A
  paywalled classic is included only when a legitimate free copy was found.

## Field map

| Field | Sources | What it covers |
|---|---|---|
| Physics of light & colorimetry | 13 | spectra, illuminants, CIE observers, chromaticity, ocular optics |
| Ocular anatomy & photoreception | 16 | retina, cone mosaic, phototransduction, opponent pathways, macular pigment |
| Color perception & psychology | 22 | constancy, contrast, categorical perception, color naming and language |
| CVD, clinical & accessibility | 11 | prevalence, simulation, clinical testing, WCAG/APCA contrast |
| Mathematical & computational color science | 14 | spectral bases, appearance models, ΔE, gamut mapping, Fourier spectroscopy |
| Display & imaging engineering | 14 | primaries, transfer functions (HDR), OLED/QD, ICC color management, calibration |
| Materials & media production | 16 |  |
| Design practice & color systems | 24 | data-viz palettes, CVD-safe palettes, design tokens, dark mode, brand color |
| Interface practice & HCI | 18 |  |
| Architecture & environment | 18 |  |
| Art history & aesthetics | 16 |  |
| Philosophy & theory of color | 12 | color ontology and relationalism, qualia, enactivism |
| **Total** | **194** | **280 relation edges** |

## Physics of light & colorimetry

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R1-01 | [CIE 1931 colour-matching functions, 2 degree observer](https://cie.co.at/datatable/cie-1931-colour-matching-functions-2-degree-observer) | CIE | dataset | cmf-observer, colorimetry |
| R1-03 | [CIE standard illuminant D65](https://cie.co.at/datatable/cie-standard-illuminant-d65) | CIE | dataset | illuminant, colorimetry |
| R1-04 | [Colour matching functions (CVRL online data)](http://www.cvrl.org/cmfs.htm) | CVRL | tool-doc | cmf-observer, cone-fundamentals |
| R1-05 | [CIE Colour Matching Functions and Cone Fundamentals: Problems and Modifications](https://library.imaging.org/admin/apis/public/api/ist/website/downloadArticle/cic/32/1/3) |  | paper | cmf-observer, cone-fundamentals |
| R1-06 | [Metamer mismatching underlies color difference sensitivity](https://pmc.ncbi.nlm.nih.gov/articles/PMC8626845/) |  | paper | metamerism, color-difference |
| R1-07 | [Metamer Mismatch Bodies: Foundations, Methods, and Applications in Color Science](https://doi.org/10.1088/1742-6596/3128/1/012011) |  | paper | metamerism, spectral-basis |
| R1-08 | [Numerical study of the contribution of the cornea and crystalline lens to the longitudinal chromatic aberration of the human eye](https://opticaapplicata.pwr.edu.pl/files/pdf/1998/no1/optappl_2801p51.pdf) |  | paper | eye-optics, colorimetry |
| R1-09 | [Comprehensive characterization of human color discrimination thresholds](https://pmc.ncbi.nlm.nih.gov/articles/PMC13427347/) |  | paper | color-difference, color-contrast |
| R1-10 | [Linear Models of Illumination](https://pages.hmc.edu/ruye/e180/lectures/color2/node12.html) | E180 colour lecture notes (Harvey Mudd) | lecture-notes | illuminant, spectral-basis |
| R1-11 | [Colorimetry, 4th Edition (CIE 015:2018)](https://law.resource.org/pub/us/cfr/ibr/inc/ansi/cie.015.2018.pdf) | CIE | standard | colorimetry |
| R1-12 | [The von Kries chromatic adaptation transform and its generalization](https://eprints.whiterose.ac.uk/157987/3/COL-19-0664%28Final-LCJ%29.pdf) |  | paper | chromatic-adaptation, colorimetry |
| R1-13 | [Light Emission (Physically Based Rendering, 4th ed.)](https://www.pbr-book.org/4ed/Radiometry,_Spectra,_and_Color/Light_Emission) | Pharr, Jakob & Humphreys | textbook | illuminant, spectral-basis |
| R1-14 | [Munsell Renotation Data](https://www.rit-mcsl.org/MunsellRenotation/all.dat) | Munsell Color Science Laboratory, RIT | dataset | colorimetry, color-appearance-model |

## Ocular anatomy & photoreception

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R2-01 | [Morphology of the normative human cone photoreceptor mosaic and a publicly available adaptive optics montage repository](https://pmc.ncbi.nlm.nih.gov/articles/PMC11455974/) |  | paper | photoreceptor-mosaic, cone-fundamentals |
| R2-03 | [Variation in rod and cone density from the fovea to the mid-periphery in healthy human retinas using adaptive optics scanning laser ophthalmoscopy](https://ncbi.nlm.nih.gov/pmc/articles/PMC4985666/) |  | paper | photoreceptor-mosaic |
| R2-04 | [Light responses of mammalian cones](https://pmc.ncbi.nlm.nih.gov/articles/PMC9413617/) |  | paper | phototransduction, cone-fundamentals |
| R2-05 | [Photoreceptor physiology and evolution: cellular and molecular basis of rod and cone phototransduction](https://pmc.ncbi.nlm.nih.gov/articles/PMC9790638/) |  | paper | phototransduction |
| R2-06 | [Structure of Cone Photoreceptors](https://ncbi.nlm.nih.gov/pmc/articles/PMC2740621/) |  | paper | photoreceptor-mosaic, phototransduction |
| R2-08 | [Rod and Cone Visual Pigments and Phototransduction through Pharmacological, Genetic, and Physiological Approaches](https://pmc.ncbi.nlm.nih.gov/articles/PMC3265844/) |  | paper | phototransduction, cone-fundamentals |
| R2-09 | [Color opponency: tutorial](https://ncbi.nlm.nih.gov/pmc/articles/PMC6022826/) |  | paper | opponent-pathways |
| R2-10 | [A new transformation of cone responses to opponent color responses](https://pmc.ncbi.nlm.nih.gov/articles/PMC8084791/) |  | paper | opponent-pathways, cone-fundamentals |
| R2-11 | [Transmission of blue (S) cone signals through the primate lateral geniculate nucleus](https://pmc.ncbi.nlm.nih.gov/articles/PMC2655435/) |  | paper | opponent-pathways, retina-neural |
| R2-12 | [Directional sensitivity of the retina: 75 years of Stiles–Crawford effect](https://pmc.ncbi.nlm.nih.gov/articles/PMC2572678/) |  | paper | eye-optics, cone-fundamentals |
| R2-13 | [Macular Pigment and Its Contribution to Vision](https://pmc.ncbi.nlm.nih.gov/articles/PMC3725486/) |  | paper | macular-pigment, eye-optics |
| R2-14 | [The Verriest Lecture: Short-wave-sensitive cone pathways across the life span](https://pmc.ncbi.nlm.nih.gov/articles/PMC5330185/) |  | paper | cone-fundamentals, retina-neural |
| R2-15 | [Melanopsin and the intrinsically photosensitive retinal ganglion cells: biophysics to behavior](https://pmc.ncbi.nlm.nih.gov/articles/PMC6944442/) |  | paper | iprgc, retina-neural |
| R2-16 | [Vision under mesopic and scotopic illumination](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2014.01594/full) |  | paper | phototransduction, rod-cone |
| R2-17 | [Infant color perception: Insight into perceptual development](https://pmc.ncbi.nlm.nih.gov/articles/PMC9314692/) |  | paper | color-development, cone-fundamentals |
| R2-18 | [Vision through Healthy Aging Eyes](https://pmc.ncbi.nlm.nih.gov/articles/PMC8544709/) |  | paper | eye-optics |

## Color perception & psychology

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R3-01 | [Sensory, computational and cognitive components of human colour constancy](https://pmc.ncbi.nlm.nih.gov/articles/PMC1609194/) |  | paper | color-constancy |
| R3-02 | [Surface Color Perception and Equivalent Illumination Models](https://pmc.ncbi.nlm.nih.gov/articles/PMC3249236/) |  | paper | color-constancy, illuminant |
| R3-04 | [What predicts the strength of simultaneous color contrast?](https://pmc.ncbi.nlm.nih.gov/articles/PMC5852948/) |  | paper | color-contrast |
| R3-05 | [An empirical explanation of color contrast](https://pmc.ncbi.nlm.nih.gov/articles/PMC18850/) |  | paper | color-contrast |
| R3-06 | [Large enhancement of simultaneous color contrast by white flanking contours](https://pmc.ncbi.nlm.nih.gov/articles/PMC7674406/) |  | paper | color-contrast |
| R3-07 | [Color naming reflects optimal partitions of color space](https://ncbi.nlm.nih.gov/pmc/articles/PMC1783097/) | Regier, Kay & Cook | paper | color-naming, color-categorization |
| R3-08 | [Categorical perception of color is lateralized to the right hemisphere in infants, but to the left hemisphere in adults](https://pmc.ncbi.nlm.nih.gov/articles/PMC2265127/) |  | paper | color-categorization |
| R3-09 | [Universality of Color Categorization](https://linguistics.berkeley.edu/kay/univ.col.cats.complt.pdf) |  | paper | color-categorization, color-language |
| R3-10 | [World Color Survey](https://linguistics.berkeley.edu/kay/color.ency.pdf) |  | paper | color-naming, color-language |
| R3-12 | [Berlin and Kay Theory](https://sites.socsci.uci.edu/~kjameson/ECST/Hardin_BerlinKayTheory.pdf) |  | book-chapter | color-categorization, color-language |
| R3-13 | [Effect of Color Terms on Color Perception](https://vpnl.stanford.edu/sites/vpnl/files/media/file/winawer_witthoft_color_terms_springer_2012_0.pdf) | Winawer et al. | book-chapter | color-language, color-naming |
| R3-15 | [Individual differences and their implications for color perception](https://pmc.ncbi.nlm.nih.gov/articles/PMC7430749/) |  | paper | individual-differences, cone-fundamentals |
| R3-16 | [Color category and inter-item interaction influence color working memory codependently](https://pmc.ncbi.nlm.nih.gov/articles/PMC11383193/) |  | paper | color-memory, color-categorization |
| R3-17 | [Feeling Blue or Seeing Red? Similar Patterns of Emotion Associations With Colour Patches and Colour Terms](https://journals.sagepub.com/doi/10.1177/2041669520902484) | Jonauskaite et al. (2020) | paper | color-emotion, color-language |
| R3-18 | [Aesthetic response to color combinations: preference, harmony, and similarity](https://pmc.ncbi.nlm.nih.gov/articles/PMC3037488/) |  | paper | color-harmony, color-emotion |
| R3-19 | [Preference for three-color combinations in varying proportions](https://jov.arvojournals.org/article.aspx?articleid=2135739) |  | paper | color-harmony |
| R3-20 | [An ecological valence theory of human color preference](https://www.pnas.org/doi/10.1073/pnas.0906172107) | Palmer & Schloss (2010) | paper | color-emotion |
| R3-21 | [A Critical Analysis of Chromotherapy and Its Scientific Evolution](https://pmc.ncbi.nlm.nih.gov/articles/PMC1297510/) |  | paper | color-health, color-emotion |
| R3-22 | [Color Vision Losses in Autism Spectrum Disorders](https://pmc.ncbi.nlm.nih.gov/articles/PMC5492848/) |  | paper | individual-differences |
| R3-23 | [Visual Perception in Migraine: A Narrative Review](https://www.mdpi.com/2411-5150/5/2/20) |  | paper | color-health |
| R3-24 | [Exploring the Effect of Red and Blue on Cognitive Task Performances](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2016.00784/full) |  | paper | color-cognition, color-emotion |
| R3-25 | [Color Naming, Lens Aging, and Grue](https://ncbi.nlm.nih.gov/pmc/articles/PMC2586906/) |  | paper | color-naming, eye-optics |

## CVD, clinical & accessibility

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R4-01 | [Prevalence of color vision deficiency in Africa: Systematic review and meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC11616826/) |  | paper | cvd-prevalence |
| R4-02 | [A Global Perspective of Color Vision Deficiency: Awareness, Diagnosis, and Lived Experiences](https://pmc.ncbi.nlm.nih.gov/articles/PMC12385717/) |  | paper | cvd-prevalence, cvd-testing |
| R4-03 | [An Integrative Review for Clinical Evaluation of Color Vision: The Right Test for the Right Disease](https://pmc.ncbi.nlm.nih.gov/articles/PMC12487792/) |  | paper | cvd-testing |
| R4-04 | [A Physiologically-based Model for Simulation of Color Vision Deficiency](https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/Machado_Oliveira_Fernandes_CVD_Vis2009_final.pdf) | Machado, Oliveira & Fernandes (2009) | paper | cvd-simulation |
| R4-05 | [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) | W3C | standard | accessibility-standard, contrast-metric |
| R4-06 | [Understanding Success Criterion 1.4.3: Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) | W3C WAI | standard | accessibility-standard, contrast-metric |
| R4-07 | [APCA model (W3C Silver task force wiki)](https://www.w3.org/WAI/GL/task-forces/silver/wiki/User:Myndex/APCA_model) | Myndex / W3C Silver | tool-doc | contrast-metric |
| R4-09 | [APCA Reviewed](https://git.apcacontrast.com/documentation/independent-review.html) | APCA docs | tool-doc | contrast-metric |
| R4-10 | [Can we estimate which colors our participants see? Comparing results from different gamma correction methods](https://pmc.ncbi.nlm.nih.gov/articles/PMC12032511/) |  | paper | display-calibration, cvd-simulation |
| R4-11 | [The limitation of standard pseudo-isochromatic plates in identifying colour vision deficiencies when compared with genetic testing](https://pmc.ncbi.nlm.nih.gov/articles/PMC9614865/) |  | paper | cvd-testing |
| R4-12 | [Computerized simulation of color appearance for dichromats](https://vision.psychol.cam.ac.uk/jdmollon/papers/Dichromat_simulation.pdf) | Brettel, Viénot & Mollon (1997) | paper | cvd-simulation |

## Mathematical & computational color science

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R5-01 | [Spectral Reflectance Estimation Using Projector with Unknown Spectral Power Distribution](https://arxiv.org/abs/2012.10083) |  | preprint | spectral-basis |
| R5-03 | [Optimized Basis Functions for Coding Reflectances Spectra Minimizing the Visual Color Difference](https://www.imaging.org/common/uploaded%20files/pdfs/Papers/1997/RP-0-67/2422.pdf) |  | paper | spectral-basis, color-difference |
| R5-04 | [Reproducing Spectral Reflectances from Tristimulus Colors](https://cs.uwaterloo.ca/~thachisu/rgb2spec.pdf) |  | paper | spectral-basis, metamerism |
| R5-05 | [A Gamut-Mapping Framework for Color-Accurate Reproduction of HDR Images](https://arxiv.org/abs/1711.08925) |  | preprint | gamut-mapping |
| R5-06 | [The CIEDE2000 color-difference formula: Implementation notes, supplementary test data, and mathematical observations](https://hajim.rochester.edu/ece/sites/gsharma/papers/CIEDE2000CRNAFeb05.pdf) | Sharma, Wu & Dalal (2005) | paper | color-difference |
| R5-07 | [A perceptual color space for image processing (OKLab)](https://bottosson.github.io/posts/oklab/) | Björn Ottosson | tool-doc | oklab, color-appearance-model |
| R5-08 | [Better than Lab? Gamut reduction CIE Lab & OKLab](https://www.w3.org/Graphics/Color/Workshop/slides/lilley/lilley.html) | W3C Color Workshop slides | paper | gamut-mapping, oklab |
| R5-09 | [Comprehensive color solutions: CAM16, CAT16, and CAM16-UCS](http://cel.zju.edu.cn/_upload/article/files/d5/01/670800954450872ada0e211c3f4b/3b635de8-6bad-426b-8a2c-a4f5df7c679d.pdf) | Li et al. (2017) | paper | color-appearance-model |
| R5-10 | [Fourier Transform Spectroscopy](https://www.physics.utoronto.ca/~phy326/fts/fts2006.pdf) | University of Toronto PHY326 notes | lecture-notes | spectroscopy-math |
| R5-11 | [The Michelson Interferometer and Fourier Transform Spectroscopy (Quantum Tutorials)](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Quantum_Tutorials_(Rioux)/04:_Spectroscopy/4.27:_The_Michelson_Interferometer_and_Fourier_Transform_Spectroscopy) | LibreTexts | textbook | spectroscopy-math |
| R5-12 | [Optimising metameric spectra for integrative lighting to modulate the circadian system without affecting visual appearance](https://www.nature.com/articles/s41598-021-02136-y) |  | paper | metamerism, spectral-basis |
| R5-13 | [Unique hue data for colour appearance models. Part I: Loci of unique hues and hue uniformity](http://pages.cvc.uab.es/dimos/papers/CRA2011_Xiao.pdf) | Xiao et al. (2011) | paper | unique-hues, color-appearance-model |
| R5-14 | [A Color-Pair Based Approach for Accurate Color Harmony Estimation](http://graphics.cs.uh.edu/wp-content/papers/2019/2019-PG-ColorHarmonyEstimation.pdf) |  | paper | color-harmony |
| R5-15 | [Palette-based color harmonization](https://cragl.cs.gmu.edu/harmonization/Palette-based%20color%20harmonization%20(Jianchao%20Tan,%20Jose%20Echevarria,%20Yotam%20Gingold%202025%20TVCG).pdf) | Tan, Echevarria & Gingold (2025) | paper | color-harmony |

## Display & imaging engineering

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R6-01 | [sRGB (Three Component Color Encoding Registry)](https://registry.color.org/rgb-registry/srgb) | ICC | spec | display-primaries, color-management |
| R6-02 | [IEC 61966-2-1: Default RGB colour space – sRGB](https://personalpages.manchester.ac.uk/staff/d.h.foster/Tutorial_HSI2RGB/IEC_61966-2-1.pdf) | IEC | standard | display-primaries, transfer-function |
| R6-03 | [Recommendation ITU-R BT.2100-3: Image parameter values for high dynamic range television](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.2100-3-202502-I!!PDF-E.pdf) | ITU-R | standard | hdr-transfer, transfer-function |
| R6-04 | [Hybrid Log-Gamma and Displayed Light](https://downloads.bbc.co.uk/rd/pubs/papers/HDR/BBC_HDRTV_HLG_and_Displayed_Light.pdf) | BBC R&D | paper | hdr-transfer, transfer-function |
| R6-05 | [Report ITU-R BT.2390-12: High dynamic range television for production and international programme exchange](https://www.itu.int/dms_pub/itu-r/opb/rep/R-REP-BT.2390-12-2025-PDF-E.pdf) | ITU-R | standard | hdr-transfer |
| R6-06 | [P-141: Optical Efficiency Improvement of QD-OLED Technology with Structural Design and Material Selection](https://sid.org/Portals/sid/Files/SID-Digest/docs/P-141.pdf) |  | paper | oled, display-primaries |
| R6-07 | [66-2: From Scene to Display: A Quantitative Analysis of Real-World Color Gamut](https://sid.org/Portals/sid/Files/SID-Digest/docs/66-2.pdf) |  | paper | gamut-mapping, display-primaries |
| R6-08 | [ICC Specifications](https://www.color.org/icc%5Fspecs2/) | International Color Consortium | spec | color-management |
| R6-09 | [Recent consumer OLED monitors can be suitable for vision science](https://arxiv.org/pdf/2410.17019) |  | paper | oled, display-calibration |
| R6-10 | [A non-device-specific approach to display characterization based on linear, nonlinear, and hybrid search algorithms](https://doi.org/10.1167/13.6.20) |  | paper | display-calibration |
| R6-11 | [Calibration of head mounted displays for vision research with virtual reality](https://doi.org/10.1167/jov.23.6.7) |  | paper | display-calibration |
| R6-13 | [Image Quality Evaluation of HDR Displays](https://eprints.whiterose.ac.uk/id/eprint/117511/1/Image%20QualityEvaluation%20of%20HDR%20Displays.pdf) |  | paper | hdr-transfer, display-calibration |
| R6-14 | [Methods for the Measurement of the performance of Studio Monitors (EBU TECH 3325)](https://tech.ebu.ch/files/live/sites/tech/files/shared/tech/tech3325.pdf) | EBU | standard | display-calibration, color-management |
| R6-15 | [Display calibration](https://www.color.org/displaycalibration/) | International Color Consortium | tool-doc | color-management |

## Materials & media production

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R11-01 | [A Simple and Efficient Error-Diffusion Algorithm](https://perso.liris.cnrs.fr/victor.ostromoukhov/publications/pdf/SIGGRAPH01_varcoeffED.pdf) |  | paper | halftoning |
| R11-02 | [Color Digital Halftoning Taking Colorimetric Color Reproduction Into Account](https://www.imaging.org/common/uploaded%20files/pdfs/Papers/1999/RP-0-93/1814.pdf) |  | paper | halftoning, colorimetry |
| R11-03 | [Modelling the total appearance of gonio-apparent surfaces using stereo vision](https://etheses.whiterose.ac.uk/id/eprint/13305/1/JUNG_MH_Design_PhD_2015.pdf) |  | thesis | material-appearance |
| R11-04 | [Measuring Visual Appearance - A Framework for the Future](https://eprintspublications.npl.co.uk/2792/1/COAM19.pdf) |  | paper | material-appearance |
| R11-05 | [Description and Characterization of Interference Pigments](https://web.ua.es/es/gvc/documentos/docs/cramer/cramer5.pdf) |  | paper | pigments, material-appearance |
| R11-06 | [A Study of ellipsoidal variance as a function of mean CIELAB values in a textile data set](https://repository.rit.edu/cgi/viewcontent.cgi?article=5563&context=theses) |  | thesis | textiles, color-difference |
| R11-07 | [The Academy Color Encoding System (ACES): A Professional Color-Management Framework for Production, Post-Production and Archival of Still and Motion Pictures](https://www.mdpi.com/2313-433X/3/4/40) |  | paper | color-management, film |
| R11-08 | [Video Color Grading via Look-Up Table Generation](https://openaccess.thecvf.com/content/ICCV2025/papers/Shin_Video_Color_Grading_via_Look-Up_Table_Generation_ICCV_2025_paper.pdf) |  | paper | film, color-management |
| R11-09 | [INFRA-ART: An Open Access Spectral Library of Art-related Materials as a Digital Support Tool for Cultural Heritage Science](https://dl.acm.org/doi/fullHtml/10.1145/3593427) |  | paper | pigments, spectral-basis |
| R11-10 | [Affordable method for measuring fluorescence using Gaussian distributions and bounded MESE](https://doi.org/10.1364/oe.495459) |  | paper | fluorescence, spectral-basis |
| R11-11 | [Spectral analysis and minimization of moire patterns in color separation](https://infoscience.epfl.ch/entities/publication/7c9c1d2c-6718-47f2-833f-42e8e54fa1dd) |  | paper | halftoning |
| R11-12 | [Colloidal Quantum Nanostructures: Emerging Materials for Display Applications](https://pmc.ncbi.nlm.nih.gov/articles/PMC6001641/) |  | paper | display-primaries, material-appearance |
| R11-13 | [An Artist's guide to four-color printing: A Prototype of a guide to educate artists about four-color offset printing](https://repository.rit.edu/cgi/viewcontent.cgi?article=5874&context=theses) |  | thesis | halftoning |
| R11-14 | [Comparison of Visual and Instrumental Assessment of Colour Differences on Finished Wooden Surfaces](https://doi.org/10.5552/drvind.2020.1954) |  | paper | material-appearance |
| R11-15 | [The effects of kiln atmosphere on glaze color and texture](https://hdl.handle.net/10057/1399) |  | thesis | material-color, material-appearance |
| R11-16 | [Color Reproduction of Metallic-Ink Images](https://infoscience.epfl.ch/entities/publication/c6781242-2b1a-47d4-accf-3df05b7574e7) |  | paper | halftoning, material-appearance |

## Design practice & color systems

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R7-01 | [ColorBrewer.org: An Online Tool for Selecting Colour Schemes for Maps](https://www.cs.rpi.edu/~cutler/classes/visualization/S20/papers/colorbrewer.pdf) |  | paper | data-viz |
| R7-02 | [Color Universal Design (CUD) / Colorblind Barrier Free](https://jfly.uni-koeln.de/color/) | Okabe & Ito | tool-doc | data-viz, cvd-accommodation |
| R7-03 | [matplotlib colormaps (perceptual map rationale)](http://bids.github.io/colormap/) | Smith & van der Walt | tool-doc | data-viz |
| R7-04 | [Optimizing colormaps with consideration for color vision deficiency to enable accurate interpretation of scientific data](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0199239) |  | paper | data-viz, cvd-accommodation |
| R7-05 | [Design Tokens Color Module](https://www.designtokens.org/tr/third-editors-draft/color/) | DTCG | spec | design-tokens |
| R7-06 | [DTCG format: token types (technical report)](https://github.com/design-tokens/community-group/blob/main/technical-reports/format/types.md) | DTCG | spec | design-tokens |
| R7-07 | [Dark theme (Material Design)](https://m2.material.io/design/color/dark-theme.html) | Google | tool-doc | dark-mode |
| R7-08 | [Dark Mode: How Users Think About It and Issues to Avoid](https://www.nngroup.com/articles/dark-mode-users-issues/) | Nielsen Norman Group | tool-doc | dark-mode |
| R7-09 | [Color adjustment of brand logos for dark mode display](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0339392) |  | paper | dark-mode, brand-color |
| R7-10 | [A Method to Measure Visual Similarity within a Brand Portfolio](http://proceedings.emac-online.org/pdfs/A2019-9101.pdf) |  | paper | brand-color |
| R7-11 | [Color Analytics for Data-Driven Brand Communications](https://www.nes.ru/files/Preprints-resh/WP292.pdf) |  | paper | brand-color |
| R7-13 | [Styling charts for accessibility (Best Practices for Data Visualisation)](https://royal-statistical-society.github.io/datavisguide/docs/styling.html) | Royal Statistical Society | tool-doc | data-viz, cvd-accommodation |
| R7-14 | [Color associations with masculine and feminine brand personality among Chinese consumers](https://spectrum.library.concordia.ca/id/eprint/979896/1/Zhang_Msc_S2015.pdf) |  | thesis | brand-color |
| R7-15 | [The Elements of Color](https://monoskop.org/images/4/46/Itten_Johannes_The_Elements_of_Color.pdf) | Johannes Itten | book | color-harmony |
| R7-16 | [Itten's seven colour contrasts - a review: Part I. Early contrast theories and the road to Itten's contrast theory](https://www.aic-publishing.org/ojs/index.php/JAIC/article/view/287) |  | paper | color-harmony, color-contrast |
| R7-17 | [The Laws of Contrast of Colour](https://www.gutenberg.org/ebooks/76939) | Michel Eugene Chevreul | book | color-harmony, color-contrast |
| R7-18 | [Between harmony and beauty: Some considerations on the Moon & Spencer's color harmony theory](http://human.kanagawa-u.ac.jp/gakkai/publ/pdf/no172/17204.pdf) |  | paper | color-harmony |
| R7-19 | [Colour Aesthetic Measures and Their Potential Usage](https://eprints.qut.edu.au/2042/1/2042.pdf) |  | paper | color-harmony |
| R7-20 | [Computational production of colour harmony. Part 1: A prototype colour harmonization tool](https://homepages.ecs.vuw.ac.nz/~marslast/PUBS/CRAP11a.pdf) |  | paper | color-harmony |
| R7-21 | [Colour Harmony](https://stephenwestland.co.uk/pdf/westland_laycock_cheung_henry_mahyar_CDC_2007.pdf) | Westland et al. (2007) | paper | color-harmony |
| R7-22 | [Theory of Colour Harmony and Its Application](https://hrcak.srce.hr/file/300968) |  | paper | color-harmony |
| R7-23 | [The Modeling of Harmonious Color Combinations for improved Usability and UX](https://elearningblog.tugraz.at/wp-content/uploads/alt/publication/09_ITI.pdf) |  | paper | color-harmony |
| R7-24 | [Colour as pronoun: Josef Albers's colour deixis](https://www.aic-publishing.org/ojs/index.php/JAIC/article/download/6/3) |  | paper | color-harmony, color-contrast |
| R7-25 | [Color theories and psychological color preferences](https://commons.und.edu/cgi/viewcontent.cgi?article=10361&context=theses) |  | thesis | color-harmony, color-emotion |

## Interface practice & HCI

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R12-01 | [Colour in human-centred interface design - A systematic literature review](https://aaltodoc.aalto.fi/handle/123456789/136539) |  | paper | ui-color |
| R12-02 | [Effect of font size, italics, and colour count on web usability](https://pmc.ncbi.nlm.nih.gov/articles/PMC3866130/) |  | paper | ui-color, legibility |
| R12-03 | [Semantic colors: Using abstraction to create scalable design systems](https://doi.org/10.30574/wjaets.2025.15.3.1083) |  | paper | ui-color, design-tokens |
| R12-04 | [How bold can we be? The impact of adjusting font grade on readability in light and dark polarities](https://dl.acm.org/doi/full/10.1145/3544548.3581552) |  | paper | legibility, dark-mode |
| R12-05 | [Accessible Color Sequences for Data Visualization](https://arxiv.org/html/2107.02270) |  | paper | data-viz, cvd-accommodation |
| R12-06 | [Navigating color integrity in data visualization](https://pmc.ncbi.nlm.nih.gov/articles/PMC11117063/) |  | paper | data-viz |
| R12-07 | [Designing for Colour Vision Deficiency: A Scoping Review of Resources That Support Designers in Choosing Accessible Colours](https://dl.acm.org/doi/full/10.1145/3663547.3746370) |  | paper | cvd-accommodation, ui-color |
| R12-08 | [forced-colors CSS media feature](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors) | MDN | tool-doc | ui-color, accessibility-standard |
| R12-09 | [Visual Coding of Status for Technical Operations Systems](https://rosap.ntl.bts.gov/view/dot/71676) |  | paper | ui-color, color-coding |
| R12-10 | [Graphical Encoding for Information Visualization: Using Icon Color, Shape, and Size To Convey Nominal and Quantitative Data](https://vtechworks.lib.vt.edu/server/api/core/bitstreams/b9c7ccd9-7d12-44dc-bd1d-95e33935f5bc/content) |  | paper | data-viz, color-coding |
| R12-11 | [Using Semantic and Industry-Specific Colors](https://www.sap.com/design-system/fiori-design-web/v1-84/foundations/best-practices/ui-elements/how-to-use-semantic-colors) | SAP Fiori Design System | tool-doc | ui-color |
| R12-12 | [Research on Color Design of Human-computer Interaction Interface of Mobile App](https://dl.acm.org/doi/full/10.1145/3700906.3700972) |  | paper | ui-color |
| R12-13 | [The impact of syntax colouring on program comprehension](https://advait.org/files/sarkar_2015_syntax_colouring.pdf) |  | paper | ui-color, legibility |
| R12-14 | [Control Room Modernization End State Design Philosophy](https://lwrs.inl.gov/content/uploads/11/2024/03/Control_Room_Modernization_End-State_Design_Philosophy-1.pdf) | Idaho National Laboratory | paper | ui-color, color-coding |
| R12-15 | [Button States: Communicate Interaction](https://www.nngroup.com/articles/button-states-communicate-interaction/) | NN/g | tool-doc | ui-color |
| R12-16 | [F81: Failure of Success Criterion 1.4.1 due to identifying required or error fields using color differences only](https://www.w3.org/WAI/WCAG22/Techniques/failures/F81) | W3C WAI | standard | ui-color, accessibility-standard |
| R12-17 | [Color Psychology in Video Games: A Systematic Literature Review](https://visualreview.net/revVISUAL/article/view/5727) |  | paper | ui-color, color-emotion |
| R12-18 | [App icon similarity and its impact on visual search efficiency on mobile touch devices](https://pmc.ncbi.nlm.nih.gov/articles/PMC6191407/) |  | paper | ui-color, legibility |

## Architecture & environment

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R10-01 | [Strategies in colour choice for architectural built environment](https://aic-publishing.org/ojs/index.php/JAIC/article/view/195) |  | paper | architecture |
| R10-02 | [Perception of Color in Architecture and Urban Space](https://www.mdpi.com/2075-5309/13/8/2000) |  | paper | architecture |
| R10-03 | [Color in architecture. From material appearance to chromatic concept](https://argument.uauim.ro/en/issues/15/343/) |  | paper | architecture, material-color |
| R10-04 | [The Impact of Color in Healthcare Environments: A Systematic Review and Research Agenda](https://brieflands.com/journals/semj/articles/146676) |  | paper | architecture, color-health |
| R10-05 | [Forming Spaces with Colour and Light: Trends in Architectural Practice and Swedish Colour Research](https://aic-publishing.org/ojs/index.php/JAIC/article/view/44) |  | paper | architecture, color-light |
| R10-06 | [Wayfinding and signage for people walking](https://queenslandwalks.org.au/wp-content/uploads/2021/03/Guideline-Wayfinding-and-signage-for-people-walking-2.pdf) |  | tool-doc | architecture, wayfinding |
| R10-07 | [Colour as Pathway of Light: Searching the Shadow in Luis Barragan](https://aic-publishing.org/ojs/index.php/JAIC/article/view/82) |  | paper | architecture, art-history |
| R10-08 | [Effects of workspace wall colors on productivity and emotion via immersive VR and physiological data](https://www.nature.com/articles/s41598-026-35133-0) |  | paper | architecture, color-productivity |
| R10-09 | [Effect of Color Temperature and Illuminance on Psychology, Physiology, and Productivity: An Experimental Study](https://www.mdpi.com/1996-1073/15/12/4477) |  | paper | architecture, color-light |
| R10-10 | [How to Construct an Urban Color System? Taking the Historic Center of Macau as an Example](https://www.mdpi.com/2075-5309/14/9/2874) |  | paper | architecture |
| R10-11 | [A study on color visual perception of museum exhibition space based on eye movement experiments](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1431161/full) |  | paper | architecture |
| R10-12 | [The effect of classroom wall color on learning performance: A virtual reality experiment](https://www.sciopen.com/article/10.1007/s12273-022-0923-y) |  | paper | architecture, color-productivity |
| R10-13 | [Positive effect of colors and art in patient rooms on patient recovery after total hip or knee arthroplasty: A randomized controlled trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC8921019/) |  | paper | architecture, color-health |
| R10-14 | [Bright paint makes interior-space surfaces appear farther away](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0201976) |  | paper | architecture |
| R10-15 | [Façade colour and aesthetic response: Examining patterns of response within the context of urban design and planning policy in Sydney](https://hdl.handle.net/2123/4093) |  | thesis | architecture |
| R10-16 | [Semantic analysis of color, light and transparency in Islamic architecture of Iran](https://revistas.udes.edu.co/innovaciencia/es/article/download/1793/1963/11526) |  | paper | architecture |
| R10-17 | [Tutorial: Color Rendering and Its Applications in Lighting](https://www.tandfonline.com/doi/full/10.1080/15502724.2014.989802) |  | paper | architecture, color-light |
| R10-18 | [Perception and Emotions of Colored Atmospheres at the Restaurant](https://www.macs.hw.ac.uk/texturelab/files/publications/perceptions/Perception_and_Emotions_of_Colored_Atmospheres_at_the_Restaurant.pdf) |  | paper | architecture |

## Art history & aesthetics

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R9-01 | [Intersecting Colors: Josef Albers and His Contemporaries](https://www.fulcrum.org/concern/monographs/5m60qt39t?locale=en) |  | book | art-history, color-harmony |
| R9-02 | [Goethe's Theory of Colours](https://www.gutenberg.org/ebooks/50572) | Johann Wolfgang von Goethe | book | art-history, color-harmony |
| R9-03 | [The Embodiment of Color in Ancient Mediterranean Art](https://escholarship.org/uc/item/5p21q1tx) |  | paper | art-history, material-color |
| R9-04 | [The Myth of the Impressionist Optical Mixture](https://hipatiapress.com/hpjournals/index.php/brac/en/article/view/1105) |  | paper | art-history, color-contrast |
| R9-05 | [Concerning the Spiritual in Art](https://www.gutenberg.org/ebooks/5321) | Wassily Kandinsky | book | art-history, color-music |
| R9-06 | [The Color of Music: Synesthesia or emotion-mediated cross-modal associations?](https://escholarship.org/uc/item/7kc9w651) |  | paper | color-music |
| R9-07 | [Colour in Ruskin's Teachings](https://ora.ox.ac.uk/objects/uuid:2e863bb7-1c0f-4213-a8e1-97ffcc631ce5/files/r3j333311g) |  | paper | art-history |
| R9-08 | [Colour Matters](https://books.openbookpublishers.com/10.11647/obp.0501.pdf) |  | book | art-history |
| R9-09 | [Neo-Impressionist Color Theory](https://smarthistory.org/neo-impressionist-color-theory/) |  | paper | art-history, color-contrast |
| R9-10 | [The Term "Colour Field": A Reframing](https://roberthobbs.net/essay_files/The_Term_Colour_Field.pdf) |  | paper | art-history |
| R9-11 | [The Flat-Footed Boogie-Woogie: Clement Greenberg and the Washington Color School](https://www.tate.org.uk/research/tate-papers/32/greenberg-washington-color-school) |  | paper | art-history |
| R9-12 | [Survey on Van Gogh's early painting technique through the non-invasive and multi analytical study of Head of peasant](https://www.nature.com/articles/s40494-020-00445-5) |  | paper | art-history, pigments |
| R9-13 | [Color and Geometry in the Alhambra](https://bop.unibe.ch/manazir/article/view/8382) |  | paper | art-history |
| R9-14 | [Tools and Materials Illustrating the Japanese Method of Colour-Printing](https://www.gutenberg.org/files/44458/44458-h/44458-h.html) | Edward Strange | book | art-history |
| R9-15 | [On Screen and in Living Colours: Vision and Early Colour Photography](https://19.bbk.ac.uk/article/17141/galley/42486/download/) |  | paper | art-history |
| R9-16 | [Owen Jones and the Grammar of Ornament](https://www.vam.ac.uk/articles/owen-jones-and-the-grammar-of-ornament) | V&A | tool-doc | art-history |

## Philosophy & theory of color

| ID | Source | By | Type | Tags |
|---|---|---|---|---|
| R8-01 | [Color (Stanford Encyclopedia of Philosophy)](https://plato.stanford.edu/entries/color/) | SEP | book-chapter | color-ontology |
| R8-03 | [Color: Color Science—Some Complexities (Stanford Encyclopedia of Philosophy)](https://plato.stanford.edu/entries/color/color-science-complexities.html) | SEP | book-chapter | color-ontology, colorimetry |
| R8-04 | [Color Relationalism](https://aardvark.ucsd.edu/color/routledge_relationalism.pdf) | Jonathan Cohen | paper | color-ontology |
| R8-06 | [Color Relationalism and Color Phenomenology](https://aardvark.ucsd.edu/color/look_relational.pdf) | Jonathan Cohen | paper | color-ontology, qualia |
| R8-07 | [Qualia: The Knowledge Argument (Stanford Encyclopedia of Philosophy)](https://plato.stanford.edu/entries/qualia-knowledge/) | SEP | book-chapter | qualia |
| R8-08 | [Qualia (Stanford Encyclopedia of Philosophy)](https://plato.stanford.edu/entries/qualia/) | SEP | book-chapter | qualia |
| R8-10 | [Epiphenomenal Qualia](https://openlearninglibrary.mit.edu/assets/courseware/v1/fbbebd3e97e4a6807cfdce97f73a58f1/asset-v1%3AMITx%2B24.09x%2B3T2019%2Btype%40asset%2Bblock/22_jackson_epiphenomenal_qualia.pdf) | Frank Jackson (1982) | paper | qualia |
| R8-11 | [24.00F19 Lecture Handout 8: The Knowledge Argument against Physicalism](https://ocw.mit.edu/courses/24-00-problems-of-philosophy-fall-2019/54e0405255cfc37d264406da2fc96e6e_MIT24_00F19_lecturehandout8.pdf) | MIT OCW | lecture-notes | qualia |
| R8-12 | [Colour perception in the sensorimotor contingency theory](https://hdl.handle.net/11858/00-001M-0000-0013-DF46-3) |  | paper | enactivism |
| R8-13 | [Implications of a sensorimotor theory of vision for scene perception and colour sensation](https://hdl.handle.net/11858/00-001M-0000-0013-E248-6) |  | paper | enactivism |
| R8-14 | [Color for Philosophers: Unweaving the Rainbow](https://www.sfu.ca/~kathleea/colour/docs/Hardin-ColourForPhilosophers.pdf) | C. L. Hardin | book | color-ontology, colorimetry |
| R8-15 | [Phenomenology of Perception (selections)](http://faculty.las.illinois.edu/rrushing/581b/ewExternalFiles/Merleau-Ponty%2C%20Phenom%20of%20Perception%20Selections.pdf) | Maurice Merleau-Ponty | book-chapter | phenomenology, color-ontology |

## Relation graph

Field-level view of the source graph (edge labels are relation × count):

```mermaid
graph LR
  physics["Physics of light & colorimetry"]
  anatomy["Ocular anatomy & photoreception"]
  perception["Color perception & psychology"]
  cvd["CVD, clinical & accessibility"]
  math["Mathematical & computational color science"]
  display["Display & imaging engineering"]
  materials["Materials & media production"]
  design["Design practice & color systems"]
  hci["Interface practice & HCI"]
  architecture["Architecture & environment"]
  art["Art history & aesthetics"]
  philosophy["Philosophy & theory of color"]
  hci -->|informs ×5| design
  art -->|informs ×4| design
  physics -->|explains ×4| anatomy
  physics -->|explains ×3| materials
  cvd -->|constrains ×2| hci
  physics -->|derives-from ×2| math
  physics -->|informs ×2| perception
  perception -->|informs ×2| design
  math -->|implements ×2| materials
  perception -->|informs ×2| architecture
  materials -->|constrains ×2| display
  anatomy -->|constrains ×2| perception
  art -->|informs ×2| materials
  physics -->|informs ×2| math
  perception -->|informs ×2| philosophy
  cvd -->|constrains ×2| design
  cvd -->|informs ×2| hci
  perception -->|informs ×2| art
  philosophy -->|informs ×2| art
  anatomy -->|informs ×2| architecture
  math -->|informs ×2| materials
  math -->|informs ×2| design
  perception -->|informs ×1| hci
  math -->|informs ×1| perception
  math -->|implements ×1| design
  philosophy -->|informs ×1| materials
  cvd -->|constrains ×1| display
  math -->|implements ×1| display
  materials -->|informs ×1| architecture
  anatomy -->|informs ×1| math
  display -->|implements ×1| physics
  philosophy -->|critiques ×1| perception
  design -->|extends ×1| art
  art -->|informs ×1| architecture
  architecture -->|applies ×1| physics
  materials -->|extends ×1| display
  materials -->|derives-from ×1| physics
  materials -->|informs ×1| math
  hci -->|validates ×1| design
  hci -->|summarizes ×1| design
  design -->|informs ×1| architecture
  philosophy -->|informs ×1| architecture
  display -->|informs ×1| materials
  math -->|derives-from ×1| physics
  design -->|informs ×1| art
  design -->|informs ×1| hci
  materials -->|informs ×1| display
  hci -->|extends ×1| design
  hci -->|implements ×1| design
```

### All source-to-source relations

Every one of the 280 edges, with the reason it exists (IDs resolve to the tables above):

| From | To | Relation | Why |
|---|---|---|---|
| R12-08 | R12-16 | informs | shared topic: accessibility-standard |
| R4-05 | R12-16 | constrains | shared topic: accessibility-standard |
| R4-05 | R4-06 | informs | shared topic: accessibility-standard |
| R10-01 | R10-02 | informs | shared topic: architecture |
| R10-02 | R10-03 | informs | shared topic: architecture |
| R10-03 | R10-04 | informs | shared topic: architecture |
| R10-04 | R10-05 | informs | shared topic: architecture |
| R10-05 | R10-06 | informs | shared topic: architecture |
| R10-06 | R10-07 | informs | shared topic: architecture |
| R10-07 | R10-08 | informs | shared topic: architecture |
| R10-08 | R10-09 | informs | shared topic: architecture |
| R10-09 | R10-10 | informs | shared topic: architecture |
| R10-10 | R10-11 | informs | shared topic: architecture |
| R10-11 | R10-12 | informs | shared topic: architecture |
| R10-12 | R10-13 | informs | shared topic: architecture |
| R10-13 | R10-14 | informs | shared topic: architecture |
| R10-14 | R10-15 | informs | shared topic: architecture |
| R10-15 | R10-16 | informs | shared topic: architecture |
| R10-16 | R10-17 | informs | shared topic: architecture |
| R10-17 | R10-18 | informs | shared topic: architecture |
| R9-01 | R9-02 | informs | shared topic: art-history |
| R9-02 | R9-03 | informs | shared topic: art-history |
| R9-03 | R9-04 | informs | shared topic: art-history |
| R9-04 | R9-05 | informs | shared topic: art-history |
| R9-05 | R9-07 | informs | shared topic: art-history |
| R9-07 | R9-08 | informs | shared topic: art-history |
| R9-08 | R9-09 | informs | shared topic: art-history |
| R9-09 | R9-10 | informs | shared topic: art-history |
| R9-10 | R9-11 | informs | shared topic: art-history |
| R9-11 | R9-12 | informs | shared topic: art-history |
| R9-12 | R9-13 | informs | shared topic: art-history |
| R9-13 | R9-14 | informs | shared topic: art-history |
| R9-14 | R9-15 | informs | shared topic: art-history |
| R9-15 | R9-16 | informs | shared topic: art-history |
| R7-09 | R7-10 | informs | shared topic: brand-color |
| R7-10 | R7-11 | informs | shared topic: brand-color |
| R7-11 | R7-14 | informs | shared topic: brand-color |
| R1-01 | R1-04 | informs | shared topic: cmf-observer |
| R1-04 | R1-05 | informs | shared topic: cmf-observer |
| R1-14 | R5-07 | derives-from | shared topic: color-appearance-model |
| R5-07 | R5-09 | informs | shared topic: color-appearance-model |
| R5-09 | R5-13 | informs | shared topic: color-appearance-model |
| R3-07 | R3-08 | informs | shared topic: color-categorization |
| R3-08 | R3-09 | informs | shared topic: color-categorization |
| R3-09 | R3-12 | informs | shared topic: color-categorization |
| R3-12 | R3-16 | informs | shared topic: color-categorization |
| R12-09 | R12-10 | informs | shared topic: color-coding |
| R12-10 | R12-14 | informs | shared topic: color-coding |
| R3-01 | R3-02 | informs | shared topic: color-constancy |
| R1-09 | R3-04 | informs | shared topic: color-contrast |
| R3-04 | R3-05 | informs | shared topic: color-contrast |
| R3-05 | R3-06 | informs | shared topic: color-contrast |
| R3-06 | R7-16 | informs | shared topic: color-contrast |
| R7-16 | R7-17 | informs | shared topic: color-contrast |
| R7-17 | R7-24 | informs | shared topic: color-contrast |
| R9-04 | R7-24 | informs | shared topic: color-contrast |
| R9-04 | R9-09 | informs | shared topic: color-contrast |
| R1-06 | R1-09 | informs | shared topic: color-difference |
| R1-09 | R11-06 | explains | shared topic: color-difference |
| R5-03 | R11-06 | implements | shared topic: color-difference |
| R5-03 | R5-06 | informs | shared topic: color-difference |
| R3-17 | R12-17 | informs | shared topic: color-emotion |
| R3-17 | R3-18 | informs | shared topic: color-emotion |
| R3-18 | R3-20 | informs | shared topic: color-emotion |
| R3-20 | R3-21 | informs | shared topic: color-emotion |
| R3-21 | R3-24 | informs | shared topic: color-emotion |
| R3-24 | R7-25 | informs | shared topic: color-emotion |
| R3-18 | R3-19 | informs | shared topic: color-harmony |
| R5-14 | R3-19 | informs | shared topic: color-harmony |
| R5-14 | R5-15 | informs | shared topic: color-harmony |
| R5-15 | R7-15 | implements | shared topic: color-harmony |
| R7-15 | R7-16 | informs | shared topic: color-harmony |
| R7-17 | R7-18 | informs | shared topic: color-harmony |
| R7-18 | R7-19 | informs | shared topic: color-harmony |
| R7-19 | R7-20 | informs | shared topic: color-harmony |
| R7-20 | R7-21 | informs | shared topic: color-harmony |
| R7-21 | R7-22 | informs | shared topic: color-harmony |
| R7-22 | R7-23 | informs | shared topic: color-harmony |
| R7-23 | R7-24 | informs | shared topic: color-harmony |
| R7-24 | R7-25 | informs | shared topic: color-harmony |
| R9-01 | R7-25 | informs | shared topic: color-harmony |
| R10-04 | R10-13 | informs | shared topic: color-health |
| R3-21 | R10-13 | informs | shared topic: color-health |
| R3-21 | R3-23 | informs | shared topic: color-health |
| R3-09 | R3-10 | informs | shared topic: color-language |
| R3-10 | R3-12 | informs | shared topic: color-language |
| R3-12 | R3-13 | informs | shared topic: color-language |
| R3-13 | R3-17 | informs | shared topic: color-language |
| R10-05 | R10-09 | informs | shared topic: color-light |
| R10-09 | R10-17 | informs | shared topic: color-light |
| R11-07 | R11-08 | informs | shared topic: color-management |
| R11-08 | R6-01 | constrains | shared topic: color-management |
| R6-01 | R6-08 | informs | shared topic: color-management |
| R6-08 | R6-14 | informs | shared topic: color-management |
| R6-14 | R6-15 | informs | shared topic: color-management |
| R9-05 | R9-06 | informs | shared topic: color-music |
| R3-07 | R3-10 | informs | shared topic: color-naming |
| R3-10 | R3-13 | informs | shared topic: color-naming |
| R3-13 | R3-25 | informs | shared topic: color-naming |
| R8-01 | R8-03 | informs | shared topic: color-ontology |
| R8-03 | R8-04 | informs | shared topic: color-ontology |
| R8-04 | R8-06 | informs | shared topic: color-ontology |
| R8-06 | R8-14 | informs | shared topic: color-ontology |
| R8-14 | R8-15 | informs | shared topic: color-ontology |
| R10-08 | R10-12 | informs | shared topic: color-productivity |
| R1-01 | R1-03 | informs | shared topic: colorimetry |
| R1-03 | R1-08 | informs | shared topic: colorimetry |
| R1-08 | R1-11 | informs | shared topic: colorimetry |
| R1-11 | R1-12 | informs | shared topic: colorimetry |
| R1-12 | R1-14 | informs | shared topic: colorimetry |
| R1-14 | R11-02 | explains | shared topic: colorimetry |
| R8-03 | R11-02 | informs | shared topic: colorimetry |
| R8-03 | R8-14 | informs | shared topic: colorimetry |
| R1-05 | R2-01 | explains | shared topic: cone-fundamentals |
| R2-01 | R2-04 | informs | shared topic: cone-fundamentals |
| R2-04 | R2-08 | informs | shared topic: cone-fundamentals |
| R2-08 | R2-10 | informs | shared topic: cone-fundamentals |
| R2-10 | R2-12 | informs | shared topic: cone-fundamentals |
| R2-12 | R2-14 | informs | shared topic: cone-fundamentals |
| R2-14 | R2-17 | informs | shared topic: cone-fundamentals |
| R2-17 | R3-15 | constrains | shared topic: cone-fundamentals |
| R4-06 | R4-07 | informs | shared topic: contrast-metric |
| R4-07 | R4-09 | informs | shared topic: contrast-metric |
| R12-05 | R12-07 | informs | shared topic: cvd-accommodation |
| R12-07 | R7-02 | informs | shared topic: cvd-accommodation |
| R7-02 | R7-04 | informs | shared topic: cvd-accommodation |
| R7-04 | R7-13 | informs | shared topic: cvd-accommodation |
| R4-01 | R4-02 | informs | shared topic: cvd-prevalence |
| R4-04 | R4-10 | informs | shared topic: cvd-simulation |
| R4-10 | R4-12 | informs | shared topic: cvd-simulation |
| R4-02 | R4-03 | informs | shared topic: cvd-testing |
| R4-03 | R4-11 | informs | shared topic: cvd-testing |
| R12-04 | R7-07 | informs | shared topic: dark-mode |
| R7-07 | R7-08 | informs | shared topic: dark-mode |
| R7-08 | R7-09 | informs | shared topic: dark-mode |
| R12-05 | R12-06 | informs | shared topic: data-viz |
| R12-06 | R12-10 | informs | shared topic: data-viz |
| R12-10 | R7-01 | informs | shared topic: data-viz |
| R7-01 | R7-02 | informs | shared topic: data-viz |
| R7-02 | R7-03 | informs | shared topic: data-viz |
| R7-03 | R7-04 | informs | shared topic: data-viz |
| R12-03 | R7-05 | informs | shared topic: design-tokens |
| R7-05 | R7-06 | informs | shared topic: design-tokens |
| R4-10 | R6-09 | constrains | shared topic: display-calibration |
| R6-09 | R6-10 | informs | shared topic: display-calibration |
| R6-10 | R6-11 | informs | shared topic: display-calibration |
| R6-11 | R6-13 | informs | shared topic: display-calibration |
| R6-13 | R6-14 | informs | shared topic: display-calibration |
| R11-12 | R6-01 | constrains | shared topic: display-primaries |
| R6-01 | R6-02 | informs | shared topic: display-primaries |
| R6-02 | R6-06 | informs | shared topic: display-primaries |
| R6-06 | R6-07 | informs | shared topic: display-primaries |
| R8-12 | R8-13 | informs | shared topic: enactivism |
| R1-08 | R2-12 | explains | shared topic: eye-optics |
| R2-12 | R2-13 | informs | shared topic: eye-optics |
| R2-13 | R2-18 | informs | shared topic: eye-optics |
| R2-18 | R3-25 | constrains | shared topic: eye-optics |
| R5-05 | R5-08 | informs | shared topic: gamut-mapping |
| R5-08 | R6-07 | implements | shared topic: gamut-mapping |
| R11-01 | R11-02 | informs | shared topic: halftoning |
| R11-02 | R11-11 | informs | shared topic: halftoning |
| R11-11 | R11-13 | informs | shared topic: halftoning |
| R11-13 | R11-16 | informs | shared topic: halftoning |
| R6-03 | R6-04 | informs | shared topic: hdr-transfer |
| R6-04 | R6-05 | informs | shared topic: hdr-transfer |
| R6-05 | R6-13 | informs | shared topic: hdr-transfer |
| R1-03 | R1-10 | informs | shared topic: illuminant |
| R1-10 | R1-13 | informs | shared topic: illuminant |
| R1-13 | R3-02 | informs | shared topic: illuminant |
| R3-15 | R3-22 | informs | shared topic: individual-differences |
| R12-02 | R12-04 | informs | shared topic: legibility |
| R12-04 | R12-13 | informs | shared topic: legibility |
| R12-13 | R12-18 | informs | shared topic: legibility |
| R11-03 | R11-04 | informs | shared topic: material-appearance |
| R11-04 | R11-05 | informs | shared topic: material-appearance |
| R11-05 | R11-12 | informs | shared topic: material-appearance |
| R11-12 | R11-14 | informs | shared topic: material-appearance |
| R11-14 | R11-15 | informs | shared topic: material-appearance |
| R11-15 | R11-16 | informs | shared topic: material-appearance |
| R11-15 | R10-03 | informs | shared topic: material-color |
| R9-03 | R11-15 | informs | shared topic: material-color |
| R1-06 | R1-07 | informs | shared topic: metamerism |
| R1-07 | R5-04 | derives-from | shared topic: metamerism |
| R5-04 | R5-12 | informs | shared topic: metamerism |
| R5-07 | R5-08 | informs | shared topic: oklab |
| R6-06 | R6-09 | informs | shared topic: oled |
| R2-09 | R2-10 | informs | shared topic: opponent-pathways |
| R2-10 | R2-11 | informs | shared topic: opponent-pathways |
| R2-01 | R2-03 | informs | shared topic: photoreceptor-mosaic |
| R2-03 | R2-06 | informs | shared topic: photoreceptor-mosaic |
| R2-04 | R2-05 | informs | shared topic: phototransduction |
| R2-05 | R2-06 | informs | shared topic: phototransduction |
| R2-06 | R2-08 | informs | shared topic: phototransduction |
| R2-08 | R2-16 | informs | shared topic: phototransduction |
| R11-05 | R11-09 | informs | shared topic: pigments |
| R9-12 | R11-09 | informs | shared topic: pigments |
| R8-06 | R8-07 | informs | shared topic: qualia |
| R8-07 | R8-08 | informs | shared topic: qualia |
| R8-08 | R8-10 | informs | shared topic: qualia |
| R8-10 | R8-11 | informs | shared topic: qualia |
| R2-11 | R2-14 | informs | shared topic: retina-neural |
| R2-14 | R2-15 | informs | shared topic: retina-neural |
| R1-07 | R1-10 | informs | shared topic: spectral-basis |
| R1-13 | R11-09 | explains | shared topic: spectral-basis |
| R11-09 | R11-10 | informs | shared topic: spectral-basis |
| R5-01 | R11-10 | implements | shared topic: spectral-basis |
| R5-01 | R5-03 | informs | shared topic: spectral-basis |
| R5-03 | R5-04 | informs | shared topic: spectral-basis |
| R5-10 | R5-11 | informs | shared topic: spectroscopy-math |
| R6-02 | R6-03 | informs | shared topic: transfer-function |
| R12-01 | R12-02 | informs | shared topic: ui-color |
| R12-02 | R12-03 | informs | shared topic: ui-color |
| R12-03 | R12-07 | informs | shared topic: ui-color |
| R12-07 | R12-08 | informs | shared topic: ui-color |
| R12-08 | R12-09 | informs | shared topic: ui-color |
| R12-09 | R12-11 | informs | shared topic: ui-color |
| R12-11 | R12-12 | informs | shared topic: ui-color |
| R12-12 | R12-13 | informs | shared topic: ui-color |
| R12-13 | R12-14 | informs | shared topic: ui-color |
| R12-14 | R12-15 | informs | shared topic: ui-color |
| R12-15 | R12-16 | informs | shared topic: ui-color |
| R12-16 | R12-17 | informs | shared topic: ui-color |
| R12-17 | R12-18 | informs | shared topic: ui-color |
| R1-01 | R2-01 | explains | CMFs define the standard observer whose cone mosaic anatomy describes |
| R1-04 | R2-08 | explains | cone fundamentals are derived from visual pigment absorbance |
| R1-06 | R5-06 | informs | metamer mismatch sensitivity bounds what a uniform color-difference metric must capture |
| R2-09 | R5-09 | informs | opponent coding is a building block of appearance models |
| R3-07 | R8-01 | informs | empirical color-naming results feed philosophical debates about color categories |
| R3-04 | R8-06 | informs | contrast phenomena are test cases for relationalist phenomenology |
| R4-04 | R7-04 | constrains | CVD simulation defines what a CVD-safe colormap must satisfy |
| R4-06 | R7-02 | constrains | WCAG contrast requirements bound accessible palette choices |
| R6-01 | R1-01 | implements | sRGB is defined in terms of CIE colorimetry |
| R8-12 | R3-01 | critiques | sensorimotor accounts challenge computational constancy explanations |
| R7-17 | R7-16 | informs | Chevreul's simultaneous-contrast law is the root of Itten's contrast theory |
| R9-02 | R7-17 | informs | Goethe's colour aesthetics precede Chevreul's contrast laws |
| R7-24 | R9-01 | extends | the Albers essay builds on the Albers monograph scholarship |
| R9-05 | R7-15 | informs | Kandinsky's Bauhaus colour teaching shaped Itten's |
| R9-01 | R10-07 | informs | Albers's colour pedagogy informed Barragan's chromatic architecture |
| R10-05 | R1-13 | applies | architectural colour-and-light practice applies radiometric principles |
| R11-07 | R6-01 | extends | ACES extends sRGB-era encoding into a mastering framework |
| R11-02 | R1-11 | derives-from | colorimetric halftoning derives from CIE colorimetry |
| R11-09 | R5-04 | informs | INFRA-ART spectral data feeds spectral reconstruction |
| R12-01 | R7-05 | informs | interface colour research informs design-token abstractions |
| R12-04 | R7-08 | validates | readability experiments test the dark-mode guidance NN/g summarizes |
| R12-07 | R7-02 | summarizes | the CVD design scoping review surveys the CUD palette among its resources |
| R4-05 | R12-08 | informs | WCAG principles inform forced-colors support |
| R7-02 | R10-06 | informs | CVD-safe palettes inform wayfinding signage colour |
| R10-08 | R10-04 | extends | the VR workspace experiment extends healthcare-environment evidence |
| R3-04 | R10-02 | informs | simultaneous-contrast research informs architectural colour perception |
| R3-06 | R9-04 | informs | contrast-enhancement evidence bears on the impressionist optical-mixture claim |
| R3-17 | R9-06 | informs | colour-emotion findings inform colour-music cross-modality |
| R8-01 | R9-08 | informs | the SEP Color entry frames the humanities account in Colour Matters |
| R8-14 | R9-08 | informs | Hardin's colour science for philosophers grounds Colour Matters |
| R8-15 | R10-03 | informs | Merleau-Ponty's phenomenology informs chromatic architectural concepts |
| R2-15 | R10-09 | informs | ipRGC biology explains non-visual effects of colour temperature |
| R2-16 | R10-06 | informs | mesopic vision constrains wayfinding legibility at night |
| R4-01 | R12-07 | informs | CVD prevalence defines the population the design resources serve |
| R5-01 | R11-09 | informs | spectral-estimation methods are what the art-materials library feeds |
| R5-13 | R7-16 | informs | unique-hue data underlies Itten's contrast classification |
| R6-09 | R11-08 | informs | OLED display characteristics constrain film colour grading |
| R5-06 | R1-09 | derives-from | CIEDE2000 was fitted to human discrimination thresholds |
| R1-06 | R5-12 | informs | metamer-mismatch sensitivity motivates metameric-spectra optimization |
| R5-14 | R7-20 | informs | harmony estimation informs the prototype harmonization tool |
| R7-18 | R7-19 | extends | the Moon-Spencer commentary extends the aesthetic-measures analysis |
| R7-17 | R9-09 | informs | Chevreul's contrast laws informed Neo-Impressionist theory |
| R5-06 | R11-06 | informs | CIEDE2000 frames the textile colour-variance analysis |
| R10-01 | R10-10 | extends | the Macau urban colour system extends architectural colour-choice strategies |
| R4-06 | R12-02 | constrains | WCAG contrast minimum constrains web colour usability |
| R7-04 | R12-10 | informs | CVD-safe colormap work informs icon colour encoding |
| R2-15 | R2-18 | informs | ipRGCs and aging ocular media jointly shape non-visual light reception |
| R3-21 | R3-17 | critiques | chromotherapy claims outrun the colour-emotion evidence |
| R3-22 | R3-15 | informs | individual differences include clinical populations |
| R3-25 | R3-10 | informs | lens aging confounds colour-naming data like the World Color Survey |
| R11-12 | R6-06 | informs | quantum-dot materials research underpins QD-OLED primaries |
| R12-05 | R7-04 | extends | accessible colour-sequence work extends CVD colormap optimization |
| R11-13 | R11-01 | applies | the artist's printing guide applies halftoning fundamentals |
| R10-12 | R10-08 | extends | the classroom VR study extends workspace colour-performance findings |
| R10-13 | R10-04 | validates | the RCT tests claims from the healthcare-environment review |
| R10-14 | R10-02 | informs | spaciousness findings inform architectural colour perception |
| R12-03 | R7-05 | implements | semantic colour systems implement token abstractions |

## Honest gaps

- Verification is search-result level; no full text was read for this list.
- A few links are DOIs resolving to OA venues (JOV, IOP Conference Series) rather than
  direct PDFs; the redirect should be free but is worth checking.
- Coverage is uneven by nature of what search surfaced: engineering display measurement and
  color-appearance modeling have fewer primary sources than vision science and philosophy.
- No relation has been *argued* for here: edges encode shared topics, not endorsed dependencies.
