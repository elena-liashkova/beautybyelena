(() => {
'use strict';
const sources = {
  order: ['Cleveland Clinic · Skincare product order', 'https://health.clevelandclinic.org/proper-skin-care-product-order'],
  vitamin: ['Cleveland Clinic · Vitamin C serum', 'https://health.clevelandclinic.org/vitamin-c-serum'],
  retinol: ['American Academy of Dermatology · Retinoid or retinol?', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol'],
  clinicRetinol: ['Cleveland Clinic · Retinol and other ingredients', 'https://my.clevelandclinic.org/health/treatments/23293-retinol'],
  hyaluronicBenefits: ['Cleveland Clinic · Hyaluronic acid', 'https://my.clevelandclinic.org/health/drugs/22915-hyaluronic-acid'],
  exfoliation: ['American Academy of Dermatology · Exfoliation', 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/safely-exfoliate-at-home'],
  spf: ['American Academy of Dermatology · Choosing sunscreen', 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/choosing-right-sunscreen'],
  patch: ['American Academy of Dermatology · Testing a skincare product', 'https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products'],
  niacinamide: ['The Ordinary · Niacinamide and layering', 'https://theordinary.com/en-ph/blog/what-is-niacinamide-for-skin.html'],
  niacinamideBenefits: ['Cleveland Clinic · Niacinamide for skin', 'https://health.clevelandclinic.org/niacinamide'],
  niacinamideVitamin: ['The Ordinary · Niacinamide and direct vitamin C', 'https://theordinary.com/en-ph/blog/what-is-niacinamide-for-skin.html', 'The brand gives separate-routine directions for its Niacinamide 10% + Zinc 1% and Vitamin C Suspension 23% + HA Spheres 2%.'],
  layeredVitaminNiacinamide: ['L’Oréal Paris · Layering its vitamin C and niacinamide serums', 'https://www.lorealparisusa.com/beauty-magazine/skin-care/skin-care-essentials/niacinamide-and-vitamin-c', 'This brand gives same-routine directions for its Revitalift 12% Pure Vitamin C and Bright Reveal Niacinamide serums.'],
  salicylic: ['DermNet · Salicylic acid and other topical treatments', 'https://dermnetnz.org/topics/salicylic-acid'],
  aha: ['FDA · Alpha hydroxy acids and sun sensitivity', 'https://www.fda.gov/cosmetics/cosmetic-ingredients/alpha-hydroxy-acids'],
  pha: ['Cutis · Polyhydroxy acids in skincare', 'https://pubmed.ncbi.nlm.nih.gov/15002656/'],
  peptides: ['Cleveland Clinic · Peptides for skin', 'https://health.clevelandclinic.org/peptides-for-skin'],
  peptideFormula: ['The Ordinary · Multi-Peptide + HA Serum ingredient list', 'https://theordinary.com/en-us/multi-peptide-ha-serum-769915231885.html', 'The ingredient list gives an example of one serum with peptides and sodium hyaluronate.'],
  copperPeptides: ['The Ordinary · Multi-Peptide + Copper Peptides 1% directions', 'https://theordinary.com/en-us/multi-peptide-copper-peptides-1-serum-100625.html', 'The brand recommends using this serum separately from direct acids, retinoids and strong antioxidants such as vitamin C.'],
  copperPeptideFormula: ['The Ordinary · Multi-Peptide + Copper Peptides 1% ingredient list', 'https://theordinary.com/en-us/multi-peptide-copper-peptides-1-serum-100625.html', 'The serum lists copper tripeptide-1, other peptides and sodium hyaluronate.'],
  copperRetinolFormula: ['Anua · Retinol 0.1 Caffeine Revitalizing Eye Cream ingredient list', 'https://anua.com/products/retinol-0-1-caffeine-revitalizing-eye-cream', 'This finished eye cream lists retinol and copper tripeptide-1.'],
  copperMoisturiser: ['COSRX · The Blue Peptide Bakuchiol Plump Bounce Cream ingredient list', 'https://www.cosrx.com/collections/moisturizer-cream/products/the-blue-peptide-bakuchiol-plump-bounce-cream', 'The cream lists copper tripeptide-1, niacinamide, ceramides and panthenol.'],
  peptideBarrierMoisturiser: ['Oathology · Copper Peptide Barrier Therapy Gel Moisturizer ingredient list', 'https://oathology.com/products/cu-peptide-63-barrier-therapy', 'The gel lists copper tripeptide-1, other peptides, Centella asiatica extract, ceramides and panthenol.'],
  peptideDirections: ['The Ordinary · Multi-Peptide + HA Serum directions', 'https://theordinary.com/en-us/multi-peptide-ha-serum-769915231885.html', 'The brand gives separate-routine directions for this serum and its listed direct acids.'],
  azelaic: ['DermNet · Azelaic acid', 'https://dermnetnz.org/topics/azelaic-acid'],
  rosacea: ['American Academy of Dermatology · Rosacea treatment and sun protection', 'https://www.aad.org/public/diseases/rosacea/treatment/diagnosis-treat'],
  azelaicDirections: ['DailyMed · Finacea 15% azelaic acid gel directions', 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=consumer&setid=6c5e836c-2851-4524-b91d-12ffadffd9ba', 'The directions for this prescription gel advise avoiding peeling agents.'],
  azelaicSerum: ['Anua · Azelaic Acid 10 Hyaluron Redness Soothing Serum ingredient list', 'https://anua.com/products/azelaic-acid-10-hyaluron-redness-soothing-serum', 'The formula lists azelaic acid, niacinamide, sodium hyaluronate, panthenol, Centella asiatica extract and ceramide NP.'],
  ceramides: ['American Academy of Dermatology · Moisturisers with ceramides', 'https://www.aad.org/public/darker-skin/secrets/dry-skin/dry-skin-remedies-darker-skin'],
  ceramideBenefits: ['Cleveland Clinic · Ceramides and the skin barrier', 'https://health.clevelandclinic.org/ceramides'],
  ceramideSpfFormula: ['CeraVe · AM Facial Moisturizing Lotion SPF 30 ingredient list', 'https://www.cerave.com/skincare/moisturizers/am-facial-moisturizing-lotion-with-sunscreen', 'The US sunscreen formula lists ceramides NP, AP and EOP, niacinamide and sodium hyaluronate.'],
  centellaSpfFormula: ['SKIN1004 · Hyalu-Cica Water-Fit Sun Serum UV ingredient list', 'https://www.skin1004.com/products/hyalu-cica-water-fit-sun-serum-uv', 'This SPF 50 formula lists Centella asiatica extract and panthenol.'],
  ahaBhaGel: ['CeraVe · Acne Control Gel ingredient list', 'https://www.cerave.com/skincare/acne/acne-control-gel', 'The formula lists 2% salicylic acid, glycolic and lactic acids, niacinamide and ceramides.'],
  vitaminMoisturisingSerum: ['CeraVe · Skin Renewing Vitamin C Serum ingredient list', 'https://www.cerave.com/skincare/facial-serums/skin-renewing-vitamin-c-serum', 'The formula lists ascorbic acid, panthenol, ceramides and sodium hyaluronate.'],
  vitaminBhaSerum: ['L’Oréal Paris · Revitalift 12% Pure Vitamin C Serum ingredient list', 'https://www.lorealparisusa.com/skin-care/face-serums/vitamin-c-vitamin-e-salicylic-acid-serum', 'The formula lists ascorbic acid and salicylic acid.'],
  vitaminPhaSerum: ['NeoStrata · 15% Vitamin C + PHA Serum ingredient list', 'https://www.neostrata.com/products/15-vitamin-c-pha-serum-1', 'This serum lists L-ascorbic acid and the PHA gluconolactone.'],
  phaPad: ['COSRX · One Step Original Clear Skin Calming Pad ingredient list', 'https://www.cosrx.com/products/one-step-original-clear-skin-calming-pad-new', 'The formula lists gluconolactone, niacinamide, panthenol, ceramide NP, hyaluronic acid and Centella asiatica extract.'],
  phaPeptideSerum: ['NeoStrata · Tri-Therapy Lifting Serum ingredient list', 'https://www.neostrata.com/products/new-tri-therapy-lifting-serum-with-microdipeptide229%C2%AE', 'This serum lists gluconolactone and acetyl dipeptide-31 amide.'],
  exfoliatingToner: ['SKIN1004 · Poremizing Clear Toner ingredient list', 'https://www.skin1004.com/products/poremizing-clear-toner', 'The formula lists glycolic acid, salicylic acid, gluconolactone, Centella asiatica extract and panthenol.'],
  vitaminNiacinamideSerum: ['COSRX · The Vitamin C 23 Serum ingredient list', 'https://www.cosrx.com/collections/vitamin-c/products/the-vitamin-c-23-serum', 'The formula lists ascorbic acid and niacinamide.'],
  vitaminCentellaDirections: ['COSRX · The Vitamin C 23 Serum layering FAQ', 'https://www.cosrx.com/pages/faq_the-vitamin-c-23', 'The brand lists centella as an option alongside this specific serum.'],
  retinolPeptideCream: ['Olay · Retinol24 Night Moisturizer ingredient list', 'https://www.olay.com/products/olay-retinol24-night-moisturizer', 'The formula lists retinol and palmitoyl pentapeptide-4.'],
  retinolCentellaSerum: ['SKIN1004 · Retinol 0.2 Boosting Shot Ampoule ingredient list', 'https://www.skin1004.com/products/retinol-0-2-boosting-shot-ampoule', 'The formula lists retinol, retinal, Centella asiatica extract and panthenol.'],
  acneMoisturiser: ['American Academy of Dermatology · Moisturiser with acne treatments', 'https://www.aad.org/public/diseases/acne/skin-care/moisturizer'],
  benzoyl: ['NHS · Benzoyl peroxide', 'https://www.nhs.uk/medicines/benzoyl-peroxide/'],
  benzoylCleanser: ['DailyMed · CeraVe Acne Foaming Cream Cleanser label', 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d9c11b75-14ee-46e3-9b1d-c349a102e2fd', 'This 4% benzoyl peroxide wash also lists niacinamide, ceramides and sodium hyaluronate.'],
  acneGuideline: ['American Academy of Dermatology · Acne treatment guideline', 'https://www.aad.org/member/clinical-quality/guidelines/acne'],
  centella: ['Cleveland Clinic · Centella asiatica in skincare', 'https://health.clevelandclinic.org/centella-asiatica-for-skin'],
  panthenol: ['Journal of Cosmetic Science · Panthenol and skin hydration', 'https://bv.fapesp.br/en/publicacao/100570/skin-moisturizing-effects-of-panthenol-based-formulations'],
  moisturiserStudy: ['PubMed · Study of a moisturiser with centella, ceramide and panthenol', 'https://pubmed.ncbi.nlm.nih.gov/40682399/', 'This observational study examined a single finished formula containing all three ingredients.'],
  applySunscreen: ['American Academy of Dermatology · How to apply sunscreen', 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen'],
  skincareOrder: ['American Academy of Dermatology · Sunscreen and makeup order', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
};

function kormesicMasks(variants) {
  return [['Kormesic Mushroom Sheet Masks', 'kormesic-mushroom-masks', variants]];
}

const ingredients = {
  vitamin: { name: 'Vitamin C (L-ascorbic acid)', purpose: 'Antioxidant care and fading the look of dark spots.', description: 'Often used in the morning, before moisturiser and sunscreen.', timing: 'Morning or evening', products: [], references: ['vitamin'] },
  niacinamide: { name: 'Niacinamide', purpose: 'Supporting the skin barrier and helping manage excess oil.', description: 'A form of vitamin B3 found in serums and moisturisers.', timing: 'Morning or evening', products: [], references: ['niacinamideBenefits'] },
  hyaluronic: { name: 'Hyaluronic acid', purpose: 'Binding water to help hydrate the skin.', description: 'Sodium hyaluronate, its sodium salt, is also listed on some labels.', timing: 'Morning or evening', products: [...kormesicMasks('Reishi Facial Mask contains sodium hyaluronate')], references: ['hyaluronicBenefits'] },
  retinol: { name: 'Retinol', purpose: 'Softening the look of fine lines and uneven texture.', description: 'Start slowly at night and protect your skin from the sun during the day. For prescription retinoids, follow your prescriber’s instructions.', timing: 'Evening', products: [], references: ['retinol'] },
  aha: { name: 'AHA (glycolic or lactic acid)', purpose: 'Exfoliating the skin’s surface to smooth rough texture.', description: 'AHAs can increase sun sensitivity. Follow the product directions and use sun protection.', timing: 'Timing varies by product', products: [], references: ['aha'] },
  bha: { name: 'Salicylic acid (BHA)', purpose: 'Helping clear clogged pores in acne-prone skin.', description: 'Check the strength and whether the product is rinse-off or leave-on.', timing: 'Timing varies by product', products: [], references: ['salicylic'] },
  pha: { name: 'PHA (polyhydroxy acids)', purpose: 'Gently exfoliating to smooth the skin’s surface.', description: 'Gluconolactone is one example. Some formulas are designed for sensitive skin, but tolerance varies.', timing: 'Timing varies by product', products: [], references: ['pha'] },
  peptides: { name: 'Peptides (without copper)', purpose: 'Targeting visible signs of ageing, such as fine lines, depending on the peptide.', description: 'Peptides are short chains of amino acids. Copper peptides, such as Copper Tripeptide-1, are bound to copper. Some formulas contain both copper peptides and other peptides.', timing: 'Morning or evening', products: [], references: ['peptides', 'copperPeptideFormula'] },
  copperPeptides: { name: 'Copper peptides', products: [] },
  azelaic: { name: 'Azelaic acid', purpose: 'Treating acne or rosacea-related bumps in certain formulas.', description: 'Follow the directions for your formula, as it may sting or irritate.', timing: 'Timing varies by treatment', products: [], references: ['azelaic'] },
  ceramides: { name: 'Ceramides', purpose: 'Helping the skin barrier retain moisture.', description: 'These lipids are often added to moisturisers for dry skin.', timing: 'Morning or evening', products: [], references: ['ceramideBenefits'] },
  benzoyl: { name: 'Benzoyl peroxide', purpose: 'Treating acne by reducing acne-causing bacteria.', description: 'Available in rinse-off and leave-on formulas. Follow the label or your prescriber’s directions.', timing: 'Timing varies by treatment', products: [], references: ['benzoyl'] },
  panthenol: { name: 'Panthenol', purpose: 'Moisturising the skin and supporting its barrier.', description: 'Panthenol is provitamin B5. Dexpanthenol is one form used in skincare.', timing: 'Morning or evening', products: [], references: ['panthenol'] },
  spf: { name: 'Sunscreen (routine step)', purpose: 'Protecting skin from UV rays and helping prevent sunburn.', description: 'Apply before makeup. Choose broad-spectrum, water-resistant SPF 30 or higher.', timing: 'Daytime', products: [], references: ['applySunscreen', 'skincareOrder'] },
  blackTruffle: { name: 'Truffle extract', description: 'An ingredient listed for the Black Truffle Facial Mask.', products: kormesicMasks('Black Truffle Facial Mask') },
  centella: { name: 'Centella asiatica extract', purpose: 'Helping soothe the skin.', description: 'A botanical extract from Centella asiatica, also known as gotu kola.', timing: 'Morning or evening', products: kormesicMasks('Black Truffle and Reishi Facial Masks'), references: ['centella'] },
  bifida: { name: 'Bifida ferment lysate', description: 'A fermentation-derived ingredient found in the Black Truffle mask.', products: kormesicMasks('Black Truffle Facial Mask') },
  aminoAcids: { name: 'Amino acids', description: 'A group of ingredients listed in the Black Truffle mask. Check the label for individual amino acids.', products: kormesicMasks('Black Truffle Facial Mask') },
  matsutake: { name: 'Matsutake extract', description: 'A mushroom extract listed in the Matsutake mask.', products: kormesicMasks('Matsutake Facial Mask') },
  squalane: { name: 'Squalane', description: 'An emollient used to soften the feel of skin.', products: kormesicMasks('Matsutake Facial Mask') },
  collagen: { name: 'Hydrolysed collagen', description: 'Collagen broken down into smaller fragments for use in cosmetics.', products: kormesicMasks('Matsutake Facial Mask') },
  aloe: { name: 'Aloe leaf extract', description: 'An extract from aloe leaves, listed in the Matsutake and Reishi masks.', products: kormesicMasks('Matsutake and Reishi Facial Masks') },
  reishi: { name: 'Reishi extract', description: 'A mushroom extract listed in the Reishi mask.', products: kormesicMasks('Reishi Facial Mask') },
  sodiumHyaluronate: { name: 'Sodium hyaluronate', description: 'A water-binding salt of hyaluronic acid.', products: [...kormesicMasks('Reishi Facial Mask')] },
};

const together = 'Can use together';
const alternate = 'Use in separate routines';
const check = 'Check the formulas';
const combinedFormula = 'Found together in some formulas';
const unassessedPair = ['Pair not yet assessed', 'Follow each product’s directions', 'Check the directions for both products. For prescription treatments, follow your prescriber’s instructions.', ['patch']];
const sensitiveExfoliation = 'If your skin feels dry, is peeling or stings, pause exfoliation until it settles.';
const copperLayering = [check, 'Follow your serum’s instructions', 'Check your copper peptide serum’s directions before layering it with the selected ingredient. Layering advice depends on the specific formula.', ['copperPeptides']];
const benzoylExfoliation = [check, 'Follow your acne treatment directions', 'Adding an exfoliant to a benzoyl peroxide routine may increase dryness or irritation. Ask a pharmacist or dermatologist before combining benzoyl peroxide with another acne treatment.', ['exfoliation', 'benzoyl'], sensitiveExfoliation];
const multipleExfoliants = [check, 'Start with one exfoliant', 'Some products already contain both exfoliants. Follow the directions on that formula. If you use separate products, start with one to see how your skin tolerates it.', ['exfoliatingToner', 'exfoliation', 'pha'], sensitiveExfoliation];
const moisturisingPair = [combinedFormula, 'Follow the product labels', 'A studied moisturiser contains both ingredients. If you use separate products, follow each label and check how your skin tolerates the full formulas.', ['moisturiserStudy', 'patch']];
const azelaicExfoliation = [check, 'Follow the treatment and exfoliant directions', 'Check the azelaic acid directions before adding a separate exfoliant. If you use prescription azelaic acid, follow your prescriber’s instructions.', ['azelaicDirections', 'exfoliation']];
const peptideExfoliation = [check, 'Follow the peptide product’s directions', 'Check your peptide product’s label before layering it with a separate exfoliant. Instructions can vary with the specific peptide formula.', ['peptideDirections', 'exfoliation']];

function foundInFormula(reference) {
  return [combinedFormula, 'Follow the product labels', 'See the ingredient list below for an example with both. If you use separate products, follow the directions for each formula.', [reference]];
}

// The lookup accepts either selection order.
const pairs = {
  'vitamin/niacinamide': [combinedFormula, 'Follow the directions for both products', 'Some serums contain both L-ascorbic acid and niacinamide. If you use separate products, follow their directions. Brands can give different layering advice for their formulas.', ['vitaminNiacinamideSerum', 'niacinamideVitamin', 'layeredVitaminNiacinamide']],
  'vitamin/hyaluronic': [together, 'Morning or night', 'A vitamin C serum and a simple moisturiser with hyaluronic acid can share a routine if you tolerate both. Some vitamin C serums already contain a form of hyaluronic acid.', ['vitamin', 'order', 'vitaminMoisturisingSerum']],
  'vitamin/retinol': [alternate, 'Vitamin C in the morning · Retinol at night', 'Start with separate routines, especially if your skin is sensitive. Use sunscreen in the morning and introduce retinol gradually.', ['clinicRetinol', 'retinol', 'spf']],
  'vitamin/aha': [check, 'Follow both labels', 'Concentration, formula and skin tolerance matter. If you are new to either product, introduce one at a time, particularly with a leave-on AHA. Use sun protection while using the AHA.', ['vitamin', 'exfoliation', 'aha', 'patch']],
  'vitamin/bha': [check, 'Follow both labels', 'Some serums contain both. If you use two separate products, introduce one at a time, particularly with a leave-on salicylic acid product.', ['vitaminBhaSerum', 'salicylic', 'patch']],
  'vitamin/pha': foundInFormula('vitaminPhaSerum'),
  'vitamin/ceramides': foundInFormula('vitaminMoisturisingSerum'),
  'vitamin/panthenol': foundInFormula('vitaminMoisturisingSerum'),
  'vitamin/centella': [check, 'Follow both labels', 'Some vitamin C serums can be used alongside a centella product. Check each formula’s directions, especially if either product also contains an exfoliant.', ['vitaminCentellaDirections', 'patch']],
  'vitamin/spf': [together, 'Morning', 'Apply your vitamin C serum after cleansing. Use sunscreen as the final skincare step before makeup.', ['vitamin', 'order', 'spf']],
  'niacinamide/hyaluronic': [together, 'Morning or night', 'A hydrating hyaluronic acid product can share a routine with niacinamide. If one product is a serum and the other a moisturiser, apply the serum first unless the labels direct otherwise.', ['niacinamide', 'order', 'ceramideSpfFormula']],
  'niacinamide/retinol': [together, 'Evening · Sunscreen the next morning', 'A niacinamide moisturiser can fit into a retinol routine if you already tolerate both formulas. Follow the retinol label for how to apply it with your moisturiser.', ['clinicRetinol', 'retinol'], 'If your skin is sensitive, introduce retinol slowly and watch for dryness or irritation.'],
  'niacinamide/aha': [combinedFormula, 'Follow the AHA label', 'Some formulas contain both. If you use separate products, introduce the AHA on its own first and use sun protection as directed on the label.', ['ahaBhaGel', 'exfoliation', 'aha']],
  'niacinamide/bha': foundInFormula('ahaBhaGel'),
  'niacinamide/pha': foundInFormula('phaPad'),
  'niacinamide/ceramides': foundInFormula('ceramideSpfFormula'),
  'niacinamide/azelaic': foundInFormula('azelaicSerum'),
  'niacinamide/panthenol': foundInFormula('azelaicSerum'),
  'niacinamide/centella': foundInFormula('azelaicSerum'),
  'niacinamide/benzoyl': foundInFormula('benzoylCleanser'),
  'niacinamide/copperPeptides': foundInFormula('copperMoisturiser'),
  'niacinamide/peptides': foundInFormula('retinolPeptideCream'),
  'niacinamide/spf': [together, 'Morning', 'If you use separate products, apply niacinamide before sunscreen. Some sunscreens already contain niacinamide.', ['niacinamide', 'order', 'spf', 'ceramideSpfFormula']],
  'hyaluronic/retinol': [together, 'Night', 'A simple moisturiser containing hyaluronic acid can fit into a retinol routine. Follow the retinol label and wear sunscreen the following day.', ['clinicRetinol', 'retinol']],
  'hyaluronic/aha': [together, 'Follow the AHA label', 'If you tolerate the AHA product, follow it with a simple hydrating moisturiser. Follow the acid’s label and use sun protection.', ['exfoliation', 'aha', 'order']],
  'hyaluronic/bha': [together, 'Follow the BHA label', 'Use a simple hydrating moisturiser after a salicylic acid product you already tolerate. Finish rinsing off any rinse-off treatment before applying the moisturiser.', ['exfoliation', 'order', 'salicylic']],
  'hyaluronic/pha': foundInFormula('phaPad'),
  'hyaluronic/ceramides': foundInFormula('vitaminMoisturisingSerum'),
  'hyaluronic/centella': foundInFormula('phaPad'),
  'hyaluronic/panthenol': foundInFormula('vitaminMoisturisingSerum'),
  'hyaluronic/benzoyl': foundInFormula('benzoylCleanser'),
  'hyaluronic/azelaic': foundInFormula('azelaicSerum'),
  'hyaluronic/spf': [together, 'Morning', 'Use your hydrating layer or moisturiser first, then finish with sunscreen. Some sunscreens already contain a form of hyaluronic acid.', ['order', 'spf', 'ceramideSpfFormula']],
  'ceramides/spf': [together, 'Morning', 'If you use separate products, apply your ceramide moisturiser first and finish with sunscreen. You can also use a sunscreen that contains ceramides, such as CeraVe AM Facial Moisturizing Lotion SPF 30. Apply it as directed.', ['order', 'spf', 'ceramideSpfFormula']],
  'centella/spf': [together, 'Morning', 'If you use a moisturiser with centella, apply it before sunscreen. Some sunscreens already contain Centella asiatica extract.', ['order', 'spf', 'centellaSpfFormula']],
  'panthenol/spf': [together, 'Morning', 'If you use a moisturiser with panthenol, apply it before sunscreen. Some sunscreens already contain panthenol.', ['order', 'spf', 'centellaSpfFormula']],
  'retinol/aha': [alternate, 'Alternate evenings when starting', 'If you use a separate leave-on AHA, start by using it on different days from retinol. Layering them can increase dryness and irritation. Use sunscreen during the day.', ['clinicRetinol', 'exfoliation', 'aha'], sensitiveExfoliation],
  'retinol/bha': [alternate, 'Use at different times if your labels allow', 'If you use separate retinol and leave-on salicylic acid products, start with different routines to limit dryness and irritation. For example, use salicylic acid in the morning and retinol at night. Follow any prescription directions.', ['clinicRetinol', 'salicylic']],
  'retinol/peptides': foundInFormula('retinolPeptideCream'),
  'retinol/centella': foundInFormula('retinolCentellaSerum'),
  'retinol/panthenol': foundInFormula('retinolCentellaSerum'),
  'retinol/spf': ['Day and night routine', 'Retinol at night · Sunscreen in the morning', 'Use retinol at night according to its directions. Wear broad-spectrum sunscreen during the day.', ['retinol', 'spf']],
  'aha/bha': [check, 'Start with one exfoliant', 'Some products already contain both acids. Follow the directions on that formula. If you use separate exfoliating products, start with one to see how your skin tolerates it.', ['ahaBhaGel', 'exfoliation', 'aha', 'salicylic'], sensitiveExfoliation],
  'aha/azelaic': azelaicExfoliation,
  'bha/azelaic': azelaicExfoliation,
  'pha/azelaic': azelaicExfoliation,
  'aha/ceramides': foundInFormula('ahaBhaGel'),
  'bha/ceramides': foundInFormula('ahaBhaGel'),
  'aha/centella': foundInFormula('exfoliatingToner'),
  'aha/panthenol': foundInFormula('exfoliatingToner'),
  'bha/centella': foundInFormula('exfoliatingToner'),
  'bha/panthenol': foundInFormula('exfoliatingToner'),
  'aha/peptides': peptideExfoliation,
  'bha/peptides': peptideExfoliation,
  'aha/spf': [together, 'Daily sun protection · Follow the AHA label', 'AHAs can increase sun sensitivity. Use sun protection while using the AHA, including when you apply it at night, and for a week after stopping.', ['aha', 'spf']],
  'bha/spf': [together, 'Sunscreen in the morning · Follow the BHA label', 'Use salicylic acid as directed and finish your morning skincare with sunscreen.', ['salicylic', 'order', 'spf']],
  'pha/spf': [together, 'Sunscreen in the morning · Follow the PHA label', 'Use the PHA product as directed. If you use it in the morning, apply sunscreen as the last skincare step.', ['pha', 'order', 'spf']],
  'pha/ceramides': foundInFormula('phaPad'),
  'pha/centella': foundInFormula('phaPad'),
  'pha/panthenol': foundInFormula('phaPad'),
  'pha/peptides': foundInFormula('phaPeptideSerum'),
  'retinol/pha': [check, 'Follow both labels', 'Treat a leave-on PHA as an exfoliant. If either product is new to you, introduce it on its own first. Separate evenings are a cautious option if your skin is easily irritated.', ['exfoliation', 'pha', 'retinol', 'patch'], sensitiveExfoliation],
  'aha/pha': multipleExfoliants,
  'bha/pha': multipleExfoliants,
  'benzoyl/aha': benzoylExfoliation,
  'benzoyl/bha': [check, 'Follow your acne treatment directions', 'These acne treatments can both dry or irritate your skin. Ask a pharmacist or dermatologist before combining separate salicylic acid and benzoyl peroxide treatments.', ['salicylic', 'benzoyl']],
  'benzoyl/pha': benzoylExfoliation,
  'benzoyl/spf': [together, 'Sunscreen during the day · Follow the treatment label', 'Follow your benzoyl peroxide directions and use broad-spectrum sunscreen during the day.', ['benzoyl', 'spf']],
  'benzoyl/retinol': [check, 'Follow the product label or your treatment plan', 'Both products can dry or irritate the skin. Check with a pharmacist or dermatologist before adding a separate retinol product to a benzoyl peroxide acne routine. Follow the instructions for a prescribed combination.', ['benzoyl', 'clinicRetinol', 'acneGuideline'], 'Take particular care if your skin is already dry, peeling or easily irritated.'],
  'benzoyl/ceramides': [together, 'Follow the benzoyl peroxide directions', 'A ceramide moisturiser can help if your acne treatment dries your skin. For acne-prone skin, look for a moisturiser labelled non-comedogenic. Some benzoyl peroxide washes also contain ceramides.', ['acneMoisturiser', 'ceramides', 'benzoylCleanser']],
  'benzoyl/azelaic': [check, 'Follow your acne treatment directions', 'Both products can irritate skin. Ask a pharmacist or dermatologist before combining them as separate acne treatments.', ['benzoyl', 'acneGuideline', 'azelaic']],
  'retinol/ceramides': [together, 'Evening · Sunscreen the next morning', 'A simple ceramide moisturiser can help skin hold on to moisture while you introduce retinol. Follow your retinol product’s directions for how to apply it with moisturiser.', ['clinicRetinol', 'ceramides'], 'If your skin is sensitive, introduce retinol slowly.'],
  'azelaic/ceramides': [together, 'Follow the azelaic acid directions', 'A plain moisturiser can help with dryness. If you use prescription azelaic acid, apply it as directed and check your clinician’s instructions for the rest of your routine.', ['azelaic', 'ceramides', 'acneMoisturiser']],
  'azelaic/retinol': [check, 'Follow the label or your treatment plan', 'Either product may sting or dry the skin. If both are new to you, introduce one at a time. Ask your prescriber about adding retinol to prescribed azelaic acid.', ['azelaic', 'clinicRetinol', 'patch']],
  'azelaic/centella': foundInFormula('azelaicSerum'),
  'azelaic/panthenol': foundInFormula('azelaicSerum'),
  'azelaic/spf': [together, 'Sunscreen in the morning · Follow the azelaic acid directions', 'Use azelaic acid as directed. If you use it in the morning, finish your skincare routine with sunscreen.', ['rosacea', 'order', 'spf']],
  'peptides/hyaluronic': [combinedFormula, 'Follow the product labels', 'Some formulas combine peptides with a form of hyaluronic acid such as sodium hyaluronate. If you use separate products, follow the directions for each formula.', ['peptideFormula', 'patch']],
  'peptides/ceramides': foundInFormula('peptideBarrierMoisturiser'),
  'peptides/centella': foundInFormula('peptideBarrierMoisturiser'),
  'peptides/panthenol': foundInFormula('peptideBarrierMoisturiser'),
  'peptides/spf': [together, 'Morning if the peptide formula allows', 'If your peptide product is suitable for daytime use, apply it as directed and use sunscreen as the final skincare step.', ['peptideDirections', 'order', 'spf']],
  'centella/ceramides': moisturisingPair,
  'panthenol/ceramides': moisturisingPair,
  'centella/panthenol': moisturisingPair,
  'copperPeptides/vitamin': copperLayering,
  'copperPeptides/retinol': [check, 'Follow the directions for both products', 'Check the label before layering a separate copper peptide serum and retinol. Some finished formulas contain both, and some copper peptide serums are directed to be used separately.', ['copperPeptides', 'copperRetinolFormula']],
  'copperPeptides/aha': copperLayering,
  'copperPeptides/bha': copperLayering,
  'copperPeptides/hyaluronic': foundInFormula('copperPeptideFormula'),
  'copperPeptides/peptides': foundInFormula('copperPeptideFormula'),
  'copperPeptides/ceramides': foundInFormula('copperMoisturiser'),
  'copperPeptides/centella': foundInFormula('peptideBarrierMoisturiser'),
  'copperPeptides/panthenol': foundInFormula('copperMoisturiser'),
  'copperPeptides/spf': [together, 'Morning if the copper peptide formula allows', 'If your copper peptide product is suitable for daytime use, apply it as directed and use sunscreen as the final skincare step.', ['copperPeptides', 'order', 'spf']],
};

function findPair(first, second) {
  if (first === second || !Object.hasOwn(ingredients, first) || !Object.hasOwn(ingredients, second)) return undefined;
  return pairs[`${first}/${second}`] ?? pairs[`${second}/${first}`] ?? unassessedPair;
}

const reviewControls = document.querySelector('.review-controls');
const reviewsGrid = document.querySelector('.reviews-grid');
const reviewCards = [...document.querySelectorAll('.reviews-grid > .full-review')];
if (reviewControls && reviewCards.length > 1) {
  const buttons = [...reviewControls.querySelectorAll('[data-filter]')];
  const query = document.querySelector('#review-search');
  const count = document.querySelector('#review-count');
  const empty = document.querySelector('#no-reviews');
  const emptySearchMessage = empty.textContent;
  let activeFilter = 'All';

  function updateReviews() {
    const search = query.value.trim().toLowerCase();
    let visible = 0;
    for (const card of reviewCards) {
      const inCategory = activeFilter === 'All' || card.dataset.category === activeFilter;
      card.hidden = !inCategory || !card.dataset.search.toLowerCase().includes(search);
      if (!card.hidden) visible += 1;
    }
    count.textContent = `${visible} ${visible === 1 ? 'review' : 'reviews'}`;
    empty.hidden = visible > 0;
    if (visible === 0) empty.textContent = search ? emptySearchMessage : 'No reviews in this category yet.';
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      for (const item of buttons) item.setAttribute('aria-pressed', String(button === item));
      updateReviews();
    });
  }
  query.addEventListener('input', updateReviews);
  reviewControls.hidden = false;
  count.hidden = false;
  updateReviews();
}

const reviewDialog = document.querySelector('#review-dialog');
if (reviewsGrid && typeof reviewDialog?.showModal === 'function') {
  const title = reviewDialog.querySelector('h2');
  const content = reviewDialog.querySelector('.review-dialog-content');
  const reviewsByHash = new Map();
  let activeReview;
  let activeTrigger;

  function showRequestedReview() {
    const review = reviewsByHash.get(location.hash);
    if (!review) {
      if (reviewDialog.open) reviewDialog.close();
      return;
    }

    activeReview = review;
    title.textContent = review.name;
    const photo = review.card.querySelector('.product-media').cloneNode(true);
    const body = review.card.querySelector('.full-review-body').cloneNode(true);
    body.querySelector('.review-title').remove();
    body.querySelector('.review-read-more').remove();
    content.replaceChildren(photo, body);
    if (!reviewDialog.open) reviewDialog.showModal();
    content.scrollTop = 0;
  }

  for (const card of reviewCards) {
    const body = card.querySelector('.full-review-body');
    const name = body.querySelector('.review-title').textContent;
    const link = document.createElement('a');
    const hash = '#' + card.id;
    link.href = hash;
    link.className = 'text-link review-read-more';
    link.textContent = 'Read review';
    link.setAttribute('aria-label', 'Read review: ' + name);
    link.setAttribute('aria-haspopup', 'dialog');
    body.append(link);
    reviewsByHash.set(hash, { card, link, name, hash });

    link.addEventListener('click', openLinkedReview);
  }

  function openLinkedReview(event) {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = event.currentTarget;
    if (!reviewsByHash.has(link.hash)) return;
    event.preventDefault();
    activeTrigger = link;
    history.replaceState(history.state, '', link.hash);
    showRequestedReview();
  }

  for (const link of document.querySelectorAll('.empties-link')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', openLinkedReview);
  }

  reviewsGrid.classList.add('review-previews');
  window.addEventListener('hashchange', showRequestedReview);
  reviewDialog.addEventListener('close', () => {
    if (!activeReview) return;
    if (location.hash === activeReview.hash) history.replaceState(history.state, '', location.pathname + location.search);
    const trigger = activeTrigger ?? activeReview.link;
    if (!trigger.closest('[hidden]')) trigger.focus({ preventScroll: true });
    activeTrigger = undefined;
    content.replaceChildren();
    activeReview = undefined;
  });
  showRequestedReview();
}

const briefForm = document.querySelector('#collab-brief');
if (briefForm) {
  const status = briefForm.querySelector('.brief-status');
  const manual = briefForm.querySelector('.brief-manual');
  const preview = manual.querySelector('textarea');
  if (businessEmail) {
    briefForm.querySelector('button').textContent = 'Send brief';
    briefForm.querySelector('.brief-help').textContent = 'Opens a draft in your email app for you to send.';
  }

  briefForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(briefForm);
    const brand = data.get('brand').trim();
    const email = data.get('email').trim();
    const type = data.get('type');
    const brief = data.get('brief').trim();
    const message = ['Brand: ' + brand, 'Email: ' + email, 'Collaboration type: ' + type, '', brief].join('\n');
    manual.hidden = true;
    if (businessEmail) {
      const subject = encodeURIComponent('Collaboration brief from ' + brand);
      status.textContent = 'Your brief is ready in your email app.';
      window.location.href = 'mailto:' + businessEmail + '?subject=' + subject + '&body=' + encodeURIComponent(message);
      return;
    }
    try {
      await navigator.clipboard.writeText(message);
      status.textContent = 'Brief copied. Paste it into an Instagram message.';
    } catch {
      preview.value = message;
      manual.hidden = false;
      status.textContent = 'Your brief is ready to copy.';
      preview.focus();
      preview.select();
    }
  });
  briefForm.hidden = false;
}

const routineTabs = document.querySelector('#routine-tabs');
if (routineTabs) {
  const tabs = [...routineTabs.querySelectorAll('a')];
  const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
  routineTabs.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
  });

  function selectRoutine(index) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
  }

  function openRoutine(index) {
    selectRoutine(index);
    history.replaceState(history.state, '', tabs[index].hash);
  }

  function restoreRoutine() {
    const target = document.getElementById(location.hash.slice(1));
    selectRoutine(Math.max(0, panels.findIndex(panel => panel.contains(target))));
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', event => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      openRoutine(index);
    });
    tab.addEventListener('keydown', event => {
      let next;
      switch (event.key) {
        case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
        case 'ArrowRight': next = (index + 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        case ' ': next = index; break;
        default: return;
      }
      event.preventDefault();
      openRoutine(next);
      tabs[next].focus();
    });
  });

  restoreRoutine();
  window.addEventListener('hashchange', restoreRoutine);
}

const matchForm = document.querySelector('#match-form');
if (matchForm) {
  const first = document.querySelector('#first-ingredient');
  const second = document.querySelector('#second-ingredient');
  const result = document.querySelector('#match-result');

  function element(tag, content, className) {
    const node = document.createElement(tag);
    if (content) node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function guidanceItem(label, value, className) {
    const item = element('div', '', className);
    item.append(element('dt', label), element('dd', value));
    return item;
  }

  function updateResult() {
    if (first.value === second.value) {
      result.dataset.tone = 'neutral';
      result.replaceChildren(element('h2', 'Choose two different ingredients'), element('p', 'Change either selection and check the pair again.'));
      second.focus();
      return;
    }

    const pair = findPair(first.value, second.value);
    const [status, timing, advice, references, skinNote] = pair;
    const selected = [ingredients[first.value], ingredients[second.value]];
    result.dataset.tone = status === 'Can use together' ? 'together' : status === 'Use in separate routines' ? 'separate' : 'neutral';
    const heading = element('h2', status, 'pair-status');
    const names = element('p', selected.map(item => item.name).join(' + '), 'pair-names');
    const guidance = element('dl', '', 'pair-guidance');
    const whenToUse = guidanceItem('When to use', timing);
    const times = timing.match(/\b(?:morning|daytime|during the day|daily sun protection|evenings?|nights?)\b/gi) ?? [];
    const icons = [...new Set(times.map(time => /evening|night/i.test(time) ? '🌙' : '☀️'))];
    if (icons.length) {
      const marker = element('span', icons.join(' '), 'pair-timing-icons');
      marker.setAttribute('aria-hidden', 'true');
      whenToUse.querySelector('dd').prepend(marker, ' ');
    }
    guidance.append(guidanceItem('How to use', advice), whenToUse);
    if (skinNote) guidance.append(guidanceItem('Skin notes', skinNote, 'pair-skin-note'));
    const matchingProducts = new Map();

    for (const item of selected) {
      for (const [name, id, note] of item.products) {
        if (!matchingProducts.has(id)) matchingProducts.set(id, { name, notes: new Map() });
        matchingProducts.get(id).notes.set(item.name, note);
      }
    }

    const examples = element('div', '', 'pair-products');
    if (matchingProducts.size) {
      const list = element('ul', '', 'product-links');
      for (const [id, { name, notes }] of matchingProducts) {
        const item = element('li');
        const link = element('a', name);
        link.href = `reviews.html#${id}`;
        const productNotes = [...notes].map(([ingredient, note]) => notes.size > 1 ? `${ingredient}: ${note}` : note);
        item.append(link, element('small', productNotes.join(' · ')));
        list.append(item);
      }
      examples.append(element('h3', 'From my beauty shelf'), list);
    }

    const links = element('details', '', 'pair-sources');
    const list = element('ul');
    for (const key of references) {
      const [label, url, note] = sources[key];
      const item = element('li');
      const link = element('a', label);
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      item.append(link);
      if (note) item.append(element('p', note, 'pair-source-note'));
      list.append(item);
    }
    links.append(element('summary', pair === unassessedPair ? 'General skincare guidance' : 'Sources for this pair'), list);
    result.replaceChildren(heading, names, guidance, examples, links);
  }

  matchForm.addEventListener('submit', event => {
    event.preventDefault();
    updateResult();
  });

  first.value = 'vitamin';
  second.value = 'spf';
  updateResult();
}

const feedbackBoard = document.querySelector('.feedback-board');
const feedbackDialog = document.querySelector('#feedback-dialog');
if (feedbackBoard && typeof feedbackDialog?.showModal === 'function') {
  const title = feedbackDialog.querySelector('h3');
  const view = feedbackDialog.querySelector('.feedback-view');
  const image = view.querySelector('img');
  const zoom = feedbackDialog.querySelector('#feedback-zoom');
  let activeNote;

  for (const note of feedbackBoard.querySelectorAll('.feedback-note')) {
    note.setAttribute('aria-haspopup', 'dialog');
    note.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      event.preventDefault();
      activeNote = note;
      title.textContent = note.querySelector('.feedback-note-name').textContent;
      image.alt = note.dataset.imageAlt;
      image.width = Number(note.dataset.imageWidth);
      image.height = Number(note.dataset.imageHeight);
      image.src = note.href;

      view.classList.remove('is-zoomed');
      zoom.textContent = 'Zoom in';
      feedbackDialog.showModal();
      view.scrollTo(0, 0);
    });
  }

  zoom.addEventListener('click', () => {
    const enlarged = view.classList.toggle('is-zoomed');
    zoom.textContent = enlarged ? 'Zoom out' : 'Zoom in';
  });

  feedbackDialog.addEventListener('close', () => {
    activeNote?.focus({preventScroll: true});
    activeNote = undefined;
  });
}

})();
