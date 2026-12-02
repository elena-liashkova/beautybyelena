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
  niacinamideVitamin: ['The Ordinary · Niacinamide 10% + Zinc 1% directions', 'https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html', 'The brand directs users to apply this niacinamide serum and vitamin C products in different routines.'],
  layeredVitaminNiacinamide: ['L’Oréal Paris · Layering its vitamin C and niacinamide serums', 'https://www.lorealparisusa.com/beauty-magazine/skin-care/skin-care-essentials/niacinamide-and-vitamin-c', 'This brand gives same-routine directions for its Revitalift 12% Pure Vitamin C and Bright Reveal Niacinamide serums.'],
  salicylic: ['DermNet · Salicylic acid and other topical treatments', 'https://dermnetnz.org/topics/salicylic-acid'],
  aha: ['FDA · Alpha hydroxy acids and sun sensitivity', 'https://www.fda.gov/cosmetics/cosmetic-ingredients/alpha-hydroxy-acids'],
  pha: ['Cutis · Polyhydroxy acids in skincare', 'https://pubmed.ncbi.nlm.nih.gov/15002656/'],
  peptides: ['Cleveland Clinic · Peptides for skin', 'https://health.clevelandclinic.org/peptides-for-skin'],
  peptideFormula: ['The Ordinary · Multi-Peptide + HA Serum ingredient list', 'https://theordinary.com/en-us/multi-peptide-ha-serum-769915231885.html', 'The ingredient list gives an example of one serum with peptides and sodium hyaluronate.'],
  copperPeptides: ['The Ordinary · Multi-Peptide + Copper Peptides 1% directions', 'https://theordinary.com/en-us/multi-peptide-copper-peptides-1-serum-100625.html', 'The brand recommends using this serum separately from direct acids, retinoids and strong antioxidants such as vitamin C.'],
  copperPeptideFormula: ['The Ordinary · Multi-Peptide + Copper Peptides 1% ingredient list', 'https://theordinary.com/en-us/multi-peptide-copper-peptides-1-serum-100625.html', 'The serum lists copper tripeptide-1, other peptides and sodium hyaluronate.'],
  copperRetinolFormula: ['Anua · Retinol 0.1 Caffeine Revitalizing Eye Cream ingredient list', 'https://anua.com/products/retinol-0-1-caffeine-revitalizing-eye-cream', 'This eye cream lists retinol, soluble collagen and copper tripeptide-1.'],
  copperMoisturiser: ['COSRX · The Blue Peptide Bakuchiol Plump Bounce Cream ingredient list', 'https://www.cosrx.com/collections/moisturizer-cream/products/the-blue-peptide-bakuchiol-plump-bounce-cream', 'The cream lists copper tripeptide-1, niacinamide, ceramides, panthenol and hydrolysed collagen.'],
  peptideBarrierMoisturiser: ['Oathology · Copper Peptide Barrier Therapy Gel Moisturizer ingredient list', 'https://oathology.com/products/cu-peptide-63-barrier-therapy', 'The gel lists copper tripeptide-1, other peptides, Centella asiatica extract, ceramides and panthenol.'],
  peptideDirections: ['The Ordinary · Multi-Peptide + HA Serum directions', 'https://theordinary.com/en-us/multi-peptide-ha-serum-769915231885.html', 'The brand gives directions to use this serum apart from its listed direct acids, salicylic acid and direct vitamin C.'],
  azelaic: ['DermNet · Azelaic acid', 'https://dermnetnz.org/topics/azelaic-acid'],
  rosacea: ['American Academy of Dermatology · Rosacea treatment and sun protection', 'https://www.aad.org/public/diseases/rosacea/treatment/diagnosis-treat'],
  azelaicDirections: ['DailyMed · Finacea 15% azelaic acid gel directions', 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=consumer&setid=6c5e836c-2851-4524-b91d-12ffadffd9ba', 'The directions for this prescription gel advise avoiding peeling agents.'],
  azelaicSuspension: ['The Ordinary · Azelaic Acid Suspension 10% directions', 'https://theordinary.com/en-us/azelaic-acid-suspension-10-exfoliator-100407.html', 'The brand lists peptides, copper peptides, direct acids, direct vitamin C and retinoids among the ingredients to use apart from this product.'],
  azelaicVitaminDirections: ['SkinCeuticals UK · Azelaic acid and vitamin C routine', 'https://www.skinceuticals.co.uk/en_GB/the-dos-and-donts-of-mixing-azelaic-acid.html', 'The brand describes a routine with its own azelaic acid and vitamin C products.'],
  azelaicBhaFormula: ['Paula’s Choice · 10% Azelaic Acid Booster ingredient list', 'https://www.paulaschoice.com.au/collections/redness-or-sensitivity/products/10-azelaic-acid-booster', 'This product contains azelaic acid and salicylic acid.'],
  azelaicSerum: ['Anua · Azelaic Acid 10 Hyaluron Redness Soothing Serum ingredient list', 'https://anua.com/products/azelaic-acid-10-hyaluron-redness-soothing-serum', 'The formula lists azelaic acid, niacinamide, sodium hyaluronate, panthenol, Centella asiatica extract and ceramide NP.'],
  ceramides: ['American Academy of Dermatology · Moisturisers with ceramides', 'https://www.aad.org/public/darker-skin/secrets/dry-skin/dry-skin-remedies-darker-skin'],
  ceramideBenefits: ['Cleveland Clinic · Ceramides and the skin barrier', 'https://health.clevelandclinic.org/ceramides'],
  ceramideSpfFormula: ['CeraVe · AM Facial Moisturizing Lotion SPF 30 ingredient list', 'https://www.cerave.com/skincare/moisturizers/am-facial-moisturizing-lotion-with-sunscreen', 'The US sunscreen formula lists ceramides NP, AP and EOP, niacinamide and sodium hyaluronate.'],
  centellaSpfFormula: ['SKIN1004 · Hyalu-Cica Water-Fit Sun Serum UV ingredient list', 'https://www.skin1004.com/products/hyalu-cica-water-fit-sun-serum-uv', 'This SPF 50 formula lists Centella asiatica extract and panthenol.'],
  ahaBhaGel: ['CeraVe · Acne Control Gel ingredient list', 'https://www.cerave.com/skincare/acne/acne-control-gel', 'The formula lists 2% salicylic acid, glycolic and lactic acids, niacinamide and ceramides.'],
  vitaminMoisturisingSerum: ['CeraVe · Skin Renewing Vitamin C Serum ingredient list', 'https://www.cerave.com/skincare/facial-serums/skin-renewing-vitamin-c-serum', 'The formula lists ascorbic acid, panthenol, ceramides and sodium hyaluronate.'],
  vitaminBhaSerum: ['L’Oréal Paris · Revitalift 12% Pure Vitamin C Serum ingredient list', 'https://www.lorealparisusa.com/skin-care/face-serums/vitamin-c-vitamin-e-salicylic-acid-serum', 'The formula lists ascorbic acid, salicylic acid and acetyl dipeptide-1 cetyl ester.'],
  vitaminPhaSerum: ['NeoStrata · 15% Vitamin C + PHA Serum ingredient list', 'https://www.neostrata.com/products/15-vitamin-c-pha-serum-1', 'This serum lists L-ascorbic acid and the PHA gluconolactone.'],
  phaPad: ['COSRX · One Step Original Clear Skin Calming Pad ingredient list', 'https://www.cosrx.com/products/one-step-original-clear-skin-calming-pad-new', 'The formula lists gluconolactone, niacinamide, panthenol, ceramide NP, hyaluronic acid and Centella asiatica extract.'],
  phaPeptideSerum: ['NeoStrata · Tri-Therapy Lifting Serum ingredient list', 'https://www.neostrata.com/products/new-tri-therapy-lifting-serum-with-microdipeptide229%C2%AE', 'This serum lists glycolic acid, gluconolactone and acetyl dipeptide-31 amide.'],
  exfoliatingToner: ['SKIN1004 · Poremizing Clear Toner ingredient list', 'https://www.skin1004.com/products/poremizing-clear-toner', 'The formula lists glycolic acid, salicylic acid, gluconolactone, Centella asiatica extract and panthenol.'],
  vitaminNiacinamideSerum: ['COSRX · The Vitamin C 23 Serum ingredient list', 'https://www.cosrx.com/collections/vitamin-c/products/the-vitamin-c-23-serum', 'The formula lists ascorbic acid and niacinamide.'],
  vitaminCentellaDirections: ['COSRX · The Vitamin C 23 Serum layering FAQ', 'https://www.cosrx.com/pages/faq_the-vitamin-c-23', 'The brand lists centella as an option alongside this serum and advises against layering it with AHA or BHA exfoliants.'],
  retinolPeptideCream: ['Olay · Retinol24 Night Moisturizer ingredient list', 'https://www.olay.com/products/olay-retinol24-night-moisturizer', 'The formula lists retinol, niacinamide and peptides including palmitoyl pentapeptide-4.'],
  retinolCentellaSerum: ['SKIN1004 · Retinol 0.2 Boosting Shot Ampoule ingredient list', 'https://www.skin1004.com/products/retinol-0-2-boosting-shot-ampoule', 'The formula lists retinol, retinal, Centella asiatica extract and panthenol.'],
  acneMoisturiser: ['American Academy of Dermatology · Moisturiser with acne treatments', 'https://www.aad.org/public/diseases/acne/skin-care/moisturizer'],
  benzoyl: ['NHS · Benzoyl peroxide', 'https://www.nhs.uk/medicines/benzoyl-peroxide/'],
  benzoylCleanser: ['DailyMed · CeraVe Acne Foaming Cream Cleanser label', 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d9c11b75-14ee-46e3-9b1d-c349a102e2fd', 'This rinse-off 4% benzoyl peroxide wash lists niacinamide, ceramides, sodium hyaluronate and glycolic acid among its inactive ingredients.'],
  benzoylVitamin: ['Dermatology Times · Vitamin C and benzoyl peroxide advice', 'https://www.dermatologytimes.com/view/facial-care-advice-patients-acne', 'Dermatologist Zoe Diana Draelos advises applying benzoyl peroxide and vitamin C at different times.'],
  acneGuideline: ['American Academy of Dermatology · Acne treatment guideline', 'https://www.aad.org/member/clinical-quality/guidelines/acne'],
  centella: ['Cleveland Clinic · Centella asiatica in skincare', 'https://health.clevelandclinic.org/centella-asiatica-for-skin'],
  panthenol: ['Journal of Cosmetic Science · Panthenol and skin hydration', 'https://pubmed.ncbi.nlm.nih.gov/21982351/'],
  moisturiserStudy: ['PubMed · Study of a moisturiser with centella, ceramide and panthenol', 'https://pubmed.ncbi.nlm.nih.gov/40682399/', 'This observational study examined a single finished formula containing all three ingredients.'],
  panthenolCeramideFormula: ['CeraVe · Healing Ointment ingredient list', 'https://www.cerave.com/skincare/moisturizers/healing-ointment', 'The US formula lists panthenol along with ceramides NP, AP and EOP.'],
  collagen: ['Materials · Review of collagen in cosmetics', 'https://pubmed.ncbi.nlm.nih.gov/32977407/'],
  topicalPdrn: ['PubMed · Study of a topical PDRN formula', 'https://pubmed.ncbi.nlm.nih.gov/42430369/'],
  pdrnSerumFormula: ['Anua · PDRN Hyaluronic Acid Capsule 100 Serum ingredient list', 'https://anua.com/products/pdrn-hyaluronic-acid-capsule-100-serum', 'The formula lists Sodium DNA (PDRN), hydrolysed collagen, niacinamide and forms of hyaluronic acid.'],
  pdrnMaskFormula: ['Anua · PDRN Hyaluronic Acid Capsule 100 Serum Mask ingredient list', 'https://anua.com/products/pdrn-hyaluronic-acid-capsule-100-serum-mask', 'The formula lists Sodium DNA (PDRN), hydrolysed collagen and panthenol.'],
  pdrnCreamFormula: ['SKIN1004 · PDRN 1.5 Cream ingredient list', 'https://www.skin1004.com/products/pdrn-1-5-cream', 'This cream lists Sodium DNA (PDRN), ceramide NP and Centella asiatica extract.'],
  pdrnPeptideFormula: ['medicube · PDRN Pink Peptide Serum ingredients', 'https://medicube.us/products/rose-pdrn-pink-peptide-serum', 'The Salmon DNA formula lists Sodium DNA, hydrolysed collagen, copper tripeptide-1 and other peptides.'],
  pdrnRetinolFormula: ['medicube · PDRN Pink Collagen Exosome Shot ingredient list', 'https://medicube.us/products/pdrn-pink-collagen-exosome-shot', 'This formula lists retinol, Sodium DNA and collagen extract.'],
  vitaminPdrnFormula: ['medicube · PDRN Pink Collagen Jelly Gel Mask ingredient list', 'https://medicube.us/products/pdrn-pink-collagen-gel-mask', 'This mask lists ascorbic acid, Sodium DNA, hydrolysed collagen and both copper and non-copper peptides.'],
  collagenCentellaFormula: ['COSRX · 5 PDRN Collagen Intense Vitalizing Serum ingredient list', 'https://www.cosrx.com/products/cosrx-5-pdrn-collagen-intense-vitalizing-serum', 'This serum lists hydrolysed collagen, Centella asiatica extract, Sodium DNA and acetyl hexapeptide-8.'],
  phaPdrnFormula: ['COSRX · PDRN Exosome Skinplaning Glaze Mask ingredient list', 'https://www.cosrx.com/collections/pdrn/products/cosrx-pdrn-exosome-skinplaning-glaze-mask', 'This mask lists gluconolactone, hydrolysed collagen and Sodium DNA.'],
  azelaicPdrnFormula: ['Mary&May · Spicule Azelaic PDRN Spot Cream ingredient list', 'https://marynmay.com/collections/bestsellers/products/mary-may-spicule-azelaic-pdrn-spot-cream-15g', 'This spot cream lists azelaic acid, salicylic acid and Sodium DNA (PDRN).'],
  copperPhaFormula: ['DailyMed · Dr. Different Cica Metal Cream ingredient list', 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d3be6163-3630-462e-bfc2-21b0372d5252', 'This cream lists gluconolactone and copper tripeptide-1. The label identifies them as inactive ingredients.'],
  benzoylCentellaFormula: ['DailyMed · 5% benzoyl peroxide cream ingredient list', 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=567ceafc-b75a-9777-e063-6394a90ae160', 'This cream lists Centella asiatica extract among its inactive ingredients.'],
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
  collagen: { name: 'Collagen', purpose: 'Helping skin feel moisturised and soft.', description: 'Hydrolysed collagen is collagen broken down into smaller fragments. In skincare, it helps hold moisture at the skin’s surface.', timing: 'Morning or evening', products: kormesicMasks('Matsutake Facial Mask contains hydrolysed collagen'), references: ['collagen'] },
  pdrn: { name: 'PDRN', purpose: 'Hydration in some serums and masks.', description: 'PDRN stands for polydeoxyribonucleotide, a mixture of DNA fragments. Some products list it as Sodium DNA. Research on topical PDRN is still limited and depends on the formula studied.', timing: 'Timing varies by product', products: [], references: ['topicalPdrn', 'pdrnSerumFormula'] },
  aloe: { name: 'Aloe leaf extract', description: 'An extract from aloe leaves, listed in the Matsutake and Reishi masks.', products: kormesicMasks('Matsutake and Reishi Facial Masks') },
  reishi: { name: 'Reishi extract', description: 'A mushroom extract listed in the Reishi mask.', products: kormesicMasks('Reishi Facial Mask') },
  sodiumHyaluronate: { name: 'Sodium hyaluronate', description: 'A water-binding salt of hyaluronic acid.', products: [...kormesicMasks('Reishi Facial Mask')] },
};

const together = 'Can usually be used together';
const alternate = 'Use with caution';
const check = 'Check the product directions';
const combinedFormula = 'Together in one product';
const centellaPanthenolPair = [combinedFormula, '', 'Layering separate products depends on the ingredients and strengths of both products.', ['cicaplastFormula']];
const unassessedPair = ['Limited evidence for this combination', 'Timing depends on both products', 'The sources reviewed do not establish the safety of layering these two separate products. This is not evidence that the ingredients are incompatible. Check both product directions; ask your prescriber about prescription treatments.', ['patch']];
const sensitiveExfoliation = 'If your skin feels dry, is peeling or stings, pause exfoliation until it settles.';
const copperLayering = [check, 'Follow your serum’s instructions', 'Check your copper peptide serum’s directions before adding a separate leave-on exfoliant. The Ordinary advises using its copper peptide serum apart from direct acids.', ['copperPeptides']];
const benzoylExfoliation = [check, 'Follow your acne treatment directions', 'Adding an exfoliant to a benzoyl peroxide routine may increase dryness or irritation. Ask a pharmacist or dermatologist before combining benzoyl peroxide with another acne treatment.', ['exfoliation', 'benzoyl'], sensitiveExfoliation];
const multipleExfoliants = [check, 'Start with one exfoliant', 'Some products already contain both exfoliants. Follow the directions on that formula. If you use separate products, start with one to see how your skin tolerates it.', ['exfoliatingToner', 'exfoliation', 'pha'], sensitiveExfoliation];
const azelaicExfoliation = [check, 'Follow the treatment and exfoliant directions', 'Check the azelaic acid directions before adding a separate exfoliant. If you use prescription azelaic acid, follow your prescriber’s instructions.', ['azelaicDirections', 'exfoliation']];
const azelaicPeptides = [check, 'Follow both labels', 'The Ordinary advises using its Azelaic Acid Suspension 10% apart from peptide products. Check the directions for your own azelaic acid and peptide formulas.', ['azelaicSuspension', 'patch']];
const hydratingProductSpf = [together, 'Morning', 'If the hydrating product is suitable for daytime use, apply it as directed and finish your skincare routine with broad-spectrum sunscreen.', ['pdrnSerumFormula', 'skincareOrder', 'spf']];

const productExamples = {
  ahaBhaGel: 'CeraVe Acne Control Gel',
  azelaicPdrnFormula: 'Mary&May Spicule Azelaic PDRN Spot Cream',
  azelaicSerum: 'Anua Azelaic Acid 10 Hyaluron Redness Soothing Serum',
  benzoylCentellaFormula: 'the 5% benzoyl peroxide cream listed on DailyMed',
  benzoylCleanser: 'CeraVe Acne Foaming Cream Cleanser',
  ceramideSpfFormula: 'CeraVe AM Facial Moisturizing Lotion SPF 30',
  collagenCentellaFormula: 'COSRX 5 PDRN Collagen Intense Vitalizing Serum',
  copperMoisturiser: 'COSRX The Blue Peptide Bakuchiol Plump Bounce Cream',
  copperPeptideFormula: 'The Ordinary Multi-Peptide + Copper Peptides 1% Serum',
  copperRetinolFormula: 'Anua Retinol 0.1 Caffeine Revitalizing Eye Cream',
  cosrxPdrn: 'COSRX 5 PDRN Collagen Intense Vitalizing Serum',
  exfoliatingToner: 'SKIN1004 Poremizing Clear Toner',
  medicubePdrn: 'medicube Ultra Light PDRN Pink Peptide Serum',
  pdrnCreamFormula: 'SKIN1004 PDRN 1.5 Cream',
  pdrnMaskFormula: 'Anua PDRN Hyaluronic Acid Capsule 100 Serum Mask',
  pdrnPeptideFormula: 'medicube PDRN Pink Peptide Serum',
  pdrnRetinolFormula: 'medicube PDRN Pink Collagen Exosome Shot',
  pdrnSerumFormula: 'Anua PDRN Hyaluronic Acid Capsule 100 Serum',
  peptideBarrierMoisturiser: 'Oathology Copper Peptide Barrier Therapy Gel Moisturizer',
  peptideFormula: 'The Ordinary Multi-Peptide + HA Serum',
  phaPad: 'COSRX One Step Original Clear Skin Calming Pad',
  phaPdrnFormula: 'COSRX PDRN Exosome Skinplaning Glaze Mask',
  phaPeptideSerum: 'NeoStrata Tri-Therapy Lifting Serum',
  retinolCentellaSerum: 'SKIN1004 Retinol 0.2 Boosting Shot Ampoule',
  retinolPeptideCream: 'Olay Retinol24 Night Moisturizer',
  vitaminMoisturisingSerum: 'CeraVe Skin Renewing Vitamin C Serum',
  vitaminPdrnFormula: 'medicube PDRN Pink Collagen Jelly Gel Mask',
  vitaminPhaSerum: 'NeoStrata 15% Vitamin C + PHA Serum'
};

function foundInFormula(reference, additionalReferences = [], skinNote) {
  const example = `The ingredient list for ${productExamples[reference]} includes both. Layering separate products depends on the ingredients and strengths of both products.`;
  return [combinedFormula, '', example, [reference, ...additionalReferences], skinNote];
}

// The lookup accepts either selection order.
const pairs = {
  'vitamin/niacinamide': [check, 'Follow both product labels', 'Some serums contain both ingredients. Directions for layering separate serums vary by brand. Check the instructions for the two products you use.', ['vitaminNiacinamideSerum', 'niacinamideVitamin', 'layeredVitaminNiacinamide']],
  'vitamin/hyaluronic': [together, 'Morning or night', 'A vitamin C serum and a simple moisturiser with hyaluronic acid can share a routine if you tolerate both. Some vitamin C serums already contain a form of hyaluronic acid.', ['vitamin', 'order', 'vitaminMoisturisingSerum']],
  'vitamin/retinol': [alternate, 'Vitamin C in the morning · Retinol at night', 'Start with separate routines, especially if your skin is sensitive. Use sunscreen in the morning and introduce retinol gradually.', ['clinicRetinol', 'retinol', 'spf']],
  'vitamin/aha': [check, 'Follow both labels', 'Separate leave-on products can irritate skin. Introduce one at a time and check both labels for layering directions. Use sun protection during AHA use and for a week after stopping.', ['vitaminCentellaDirections', 'exfoliation', 'aha', 'patch']],
  'vitamin/bha': [check, 'Follow both labels', 'Some serums contain both ingredients. If you use separate products, check both labels and introduce them one at a time, particularly with leave-on salicylic acid.', ['vitaminBhaSerum', 'vitaminCentellaDirections', 'salicylic', 'patch']],
  'vitamin/pha': foundInFormula('vitaminPhaSerum'),
  'vitamin/ceramides': foundInFormula('vitaminMoisturisingSerum'),
  'vitamin/panthenol': foundInFormula('vitaminMoisturisingSerum'),
  'vitamin/centella': [check, 'Follow both labels', 'Some vitamin C serums can be used alongside a centella product. Check each formula’s directions, especially if either product also contains an exfoliant.', ['vitaminCentellaDirections', 'patch']],
  'vitamin/peptides': [check, 'Follow both labels', 'Some finished products contain both. The Ordinary advises using its Multi-Peptide + HA Serum apart from direct vitamin C. Check the directions for the products you use.', ['peptideDirections', 'vitaminPdrnFormula']],
  'vitamin/azelaic': [check, 'Follow both labels', 'Layering directions vary by product. The Ordinary gives separate-use directions for its Azelaic Acid Suspension 10% and direct vitamin C. SkinCeuticals describes a routine that uses both types of product. Follow your prescriber’s directions for prescription azelaic acid.', ['azelaicSuspension', 'azelaicVitaminDirections', 'azelaic']],
  'vitamin/benzoyl': [check, 'Follow the acne treatment directions', 'If you use separate leave-on products with benzoyl peroxide and L-ascorbic acid, apply them at different times. Follow the directions for your acne treatment, including whether to rinse it off.', ['benzoylVitamin', 'benzoyl']],
  'vitamin/collagen': foundInFormula('vitaminPdrnFormula'),
  'vitamin/pdrn': foundInFormula('vitaminPdrnFormula'),
  'vitamin/spf': [together, 'Morning', 'If you use a leave-on L-ascorbic acid serum, apply it after cleansing. Finish with sunscreen before makeup.', ['vitamin', 'order', 'spf']],
  'niacinamide/hyaluronic': [together, 'Morning or night', 'A hydrating hyaluronic acid product can share a routine with niacinamide. If one product is a serum and the other a moisturiser, apply the serum first unless the labels direct otherwise.', ['niacinamide', 'order', 'ceramideSpfFormula']],
  'niacinamide/retinol': [together, 'Evening · Sunscreen the next morning', 'A niacinamide moisturiser can fit into a retinol routine if you already tolerate both formulas. Follow the retinol label for how to apply it with your moisturiser.', ['clinicRetinol', 'retinol', 'retinolPeptideCream'], 'If your skin is sensitive, introduce retinol slowly and watch for dryness or irritation.'],
  'niacinamide/aha': foundInFormula('ahaBhaGel', ['exfoliation', 'aha'], 'When adding a separate AHA exfoliant, introduce it on its own first and follow its sun protection directions.'),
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
  'hyaluronic/benzoyl': [together, 'Follow the benzoyl peroxide directions', 'A simple hyaluronic acid moisturiser can help if benzoyl peroxide dries your skin. Follow the treatment label, including whether to rinse it off.', ['acneMoisturiser', 'benzoyl', 'benzoylCleanser']],
  'hyaluronic/azelaic': foundInFormula('azelaicSerum'),
  'hyaluronic/spf': [together, 'Morning', 'Use your hydrating layer or moisturiser first, then finish with sunscreen. Some sunscreens already contain a form of hyaluronic acid.', ['order', 'spf', 'ceramideSpfFormula']],
  'ceramides/spf': [together, 'Morning', 'If you use separate products, apply your ceramide moisturiser first and finish with sunscreen. You can also use a sunscreen that contains ceramides, such as CeraVe AM Facial Moisturizing Lotion SPF 30. Apply it as directed.', ['order', 'spf', 'ceramideSpfFormula']],
  'centella/spf': [together, 'Morning', 'If you use a moisturiser with centella, apply it before sunscreen. Some sunscreens already contain Centella asiatica extract.', ['order', 'spf', 'centellaSpfFormula']],
  'panthenol/spf': [together, 'Morning', 'If you use a moisturiser with panthenol, apply it before sunscreen. Some sunscreens already contain panthenol.', ['order', 'spf', 'centellaSpfFormula']],
  'retinol/aha': [alternate, 'Alternate evenings when starting', 'If you use a separate leave-on AHA, start by using it on different days from retinol. Layering them can increase dryness and irritation. Use sun protection during AHA use and for a week after stopping.', ['clinicRetinol', 'exfoliation', 'aha'], sensitiveExfoliation],
  'retinol/bha': [alternate, 'Use at different times if your labels allow', 'If you use separate retinol and leave-on salicylic acid products, start with different routines to limit dryness and irritation. For example, use salicylic acid in the morning and retinol at night. Follow any prescription directions.', ['clinicRetinol', 'salicylic']],
  'retinol/peptides': foundInFormula('retinolPeptideCream'),
  'retinol/centella': foundInFormula('retinolCentellaSerum'),
  'retinol/panthenol': foundInFormula('retinolCentellaSerum'),
  'retinol/collagen': foundInFormula('copperRetinolFormula'),
  'retinol/pdrn': foundInFormula('pdrnRetinolFormula'),
  'retinol/spf': ['Day and night routine', 'Retinol at night · Sunscreen in the morning', 'Use retinol at night according to its directions. Wear broad-spectrum sunscreen during the day.', ['retinol', 'spf']],
  'aha/bha': [check, 'Start with one exfoliant', 'Some products already contain both acids. Follow the directions on that formula. If you use separate exfoliating products, start with one to see how your skin tolerates it.', ['ahaBhaGel', 'exfoliation', 'aha', 'salicylic'], sensitiveExfoliation],
  'aha/azelaic': azelaicExfoliation,
  'bha/azelaic': [check, 'Follow the treatment and exfoliant directions', 'Some finished formulas contain azelaic acid and salicylic acid. If you use them as separate leave-on products, check both labels first. Finacea 15% gel has its own instructions about peeling agents.', ['azelaicBhaFormula', 'azelaicDirections', 'exfoliation']],
  'pha/azelaic': azelaicExfoliation,
  'aha/ceramides': foundInFormula('ahaBhaGel'),
  'bha/ceramides': foundInFormula('ahaBhaGel'),
  'aha/centella': foundInFormula('exfoliatingToner'),
  'aha/panthenol': foundInFormula('exfoliatingToner'),
  'bha/centella': foundInFormula('exfoliatingToner'),
  'bha/panthenol': foundInFormula('exfoliatingToner'),
  'aha/peptides': [check, 'Follow both labels', 'Some finished formulas contain both. For separate products, check the peptide label before adding a leave-on AHA. Use sun protection during AHA use and for a week after stopping.', ['peptideDirections', 'phaPeptideSerum', 'aha']],
  'bha/peptides': [check, 'Follow both labels', 'Some finished formulas contain both. The Ordinary advises using its Multi-Peptide + HA Serum apart from salicylic acid. Check the directions for your own products.', ['peptideDirections', 'vitaminBhaSerum']],
  'bha/pdrn': foundInFormula('azelaicPdrnFormula'),
  'aha/spf': [together, 'Daily sun protection · Follow the AHA label', 'AHAs can increase sun sensitivity. Use sunscreen, wear protective clothing and limit sun exposure during AHA use and for a week after stopping. This also applies when you use the AHA at night.', ['aha', 'spf']],
  'bha/spf': [together, 'Sunscreen in the morning · Follow the BHA label', 'Use salicylic acid as directed and finish your morning skincare with sunscreen.', ['salicylic', 'order', 'spf']],
  'pha/spf': [together, 'Sunscreen in the morning · Follow the PHA label', 'Use the PHA product as directed. Finish your morning skincare routine with broad-spectrum sunscreen.', ['pha', 'order', 'spf']],
  'pha/ceramides': foundInFormula('phaPad'),
  'pha/centella': foundInFormula('phaPad'),
  'pha/panthenol': foundInFormula('phaPad'),
  'pha/peptides': foundInFormula('phaPeptideSerum'),
  'pha/copperPeptides': [check, 'Follow both labels', 'Some products list both gluconolactone and a copper peptide. For a separate leave-on PHA exfoliant, check the instructions for your copper peptide serum.', ['copperPhaFormula', 'copperPeptides']],
  'pha/collagen': foundInFormula('phaPdrnFormula'),
  'pha/pdrn': foundInFormula('phaPdrnFormula'),
  'retinol/pha': [check, 'Follow both labels', 'Treat a leave-on PHA as an exfoliant. If either product is new to you, introduce it on its own first. Separate evenings are a cautious option if your skin is easily irritated.', ['exfoliation', 'pha', 'retinol', 'patch'], sensitiveExfoliation],
  'aha/pha': multipleExfoliants,
  'bha/pha': multipleExfoliants,
  'benzoyl/aha': [check, 'Follow the acne treatment directions', 'Adding a separate leave-on AHA to a benzoyl peroxide routine may increase dryness or irritation. Some rinse-off benzoyl peroxide washes list glycolic acid among their inactive ingredients. Follow the directions for your treatment.', ['benzoyl', 'exfoliation', 'benzoylCleanser', 'aha'], sensitiveExfoliation],
  'benzoyl/bha': [check, 'Follow your acne treatment directions', 'These acne treatments can both dry or irritate your skin. Ask a pharmacist or dermatologist before combining separate salicylic acid and benzoyl peroxide treatments.', ['salicylic', 'benzoyl']],
  'benzoyl/pha': benzoylExfoliation,
  'benzoyl/spf': [together, 'Sunscreen during the day · Follow the treatment label', 'Follow your benzoyl peroxide directions and use broad-spectrum sunscreen during the day.', ['benzoyl', 'spf']],
  'benzoyl/retinol': [check, 'Follow the product label or your treatment plan', 'Both products can dry or irritate the skin. Check with a pharmacist or dermatologist before adding a separate retinol product to a benzoyl peroxide acne routine. Follow the instructions for a prescribed combination.', ['benzoyl', 'clinicRetinol', 'acneGuideline'], 'Take particular care if your skin is already dry, peeling or easily irritated.'],
  'benzoyl/ceramides': [together, 'Follow the benzoyl peroxide directions', 'A ceramide moisturiser can help if your acne treatment dries your skin. For acne-prone skin, look for a moisturiser labelled non-comedogenic. Some benzoyl peroxide washes also contain ceramides.', ['acneMoisturiser', 'ceramides', 'benzoylCleanser']],
  'benzoyl/azelaic': [check, 'Follow your acne treatment directions', 'Both products can irritate skin. Ask a pharmacist or dermatologist before combining them as separate acne treatments.', ['benzoyl', 'acneGuideline', 'azelaic']],
  'benzoyl/panthenol': [together, 'Follow the benzoyl peroxide directions', 'A simple moisturiser with panthenol can help with dryness during a benzoyl peroxide routine. Follow the treatment label for application and rinsing.', ['acneMoisturiser', 'benzoyl', 'panthenol']],
  'benzoyl/centella': foundInFormula('benzoylCentellaFormula'),
  'retinol/ceramides': [together, 'Evening · Sunscreen the next morning', 'A simple ceramide moisturiser can help skin hold on to moisture while you introduce retinol. Follow your retinol product’s directions for how to apply it with moisturiser.', ['clinicRetinol', 'ceramides'], 'If your skin is sensitive, introduce retinol slowly.'],
  'azelaic/ceramides': [together, 'Follow the azelaic acid directions', 'A plain moisturiser can help with dryness. If you use prescription azelaic acid, apply it as directed and check your clinician’s instructions for the rest of your routine.', ['azelaic', 'ceramides', 'acneMoisturiser']],
  'azelaic/retinol': [check, 'Follow the label or your treatment plan', 'Either product may sting or dry the skin. If both are new to you, introduce one at a time. Ask your prescriber about adding retinol to prescribed azelaic acid.', ['azelaic', 'clinicRetinol', 'azelaicSuspension', 'patch']],
  'azelaic/peptides': azelaicPeptides,
  'azelaic/copperPeptides': azelaicPeptides,
  'azelaic/pdrn': foundInFormula('azelaicPdrnFormula'),
  'azelaic/centella': foundInFormula('azelaicSerum'),
  'azelaic/panthenol': foundInFormula('azelaicSerum'),
  'azelaic/spf': [together, 'Sunscreen in the morning · Follow the azelaic acid directions', 'Use azelaic acid as directed. If you use it in the morning, finish your skincare routine with sunscreen.', ['rosacea', 'order', 'spf']],
  'peptides/hyaluronic': foundInFormula('peptideFormula'),
  'peptides/ceramides': foundInFormula('peptideBarrierMoisturiser'),
  'peptides/centella': foundInFormula('peptideBarrierMoisturiser'),
  'peptides/panthenol': foundInFormula('peptideBarrierMoisturiser'),
  'peptides/spf': [together, 'Morning if the peptide formula allows', 'If your peptide product is suitable for daytime use, apply it as directed and use sunscreen as the final skincare step.', ['peptideDirections', 'order', 'spf']],
  'centella/ceramides': foundInFormula('azelaicSerum'),
  'panthenol/ceramides': [together, 'Morning or evening', 'Panthenol helps moisturise the skin and ceramides help the skin barrier retain moisture. CeraVe Healing Ointment contains both. If using a lightweight panthenol serum and a ceramide moisturiser, apply the serum first.', ['panthenolCeramideFormula', 'moisturiserStudy', 'order']],
  'centella/panthenol': centellaPanthenolPair,
  'collagen/hyaluronic': foundInFormula('pdrnSerumFormula'),
  'collagen/niacinamide': foundInFormula('pdrnSerumFormula'),
  'collagen/panthenol': foundInFormula('pdrnMaskFormula'),
  'collagen/peptides': foundInFormula('pdrnPeptideFormula'),
  'collagen/copperPeptides': foundInFormula('copperMoisturiser'),
  'collagen/ceramides': foundInFormula('copperMoisturiser'),
  'collagen/centella': foundInFormula('collagenCentellaFormula'),
  'collagen/spf': hydratingProductSpf,
  'pdrn/collagen': foundInFormula('pdrnSerumFormula'),
  'pdrn/hyaluronic': foundInFormula('pdrnSerumFormula'),
  'pdrn/niacinamide': foundInFormula('pdrnSerumFormula'),
  'pdrn/panthenol': foundInFormula('pdrnMaskFormula'),
  'pdrn/centella': foundInFormula('pdrnCreamFormula'),
  'pdrn/ceramides': foundInFormula('pdrnCreamFormula'),
  'pdrn/peptides': foundInFormula('pdrnPeptideFormula'),
  'pdrn/copperPeptides': foundInFormula('pdrnPeptideFormula'),
  'pdrn/spf': hydratingProductSpf,
  'copperPeptides/vitamin': [check, 'Follow both labels', 'Some finished formulas list both. The Ordinary directs users to apply its copper peptide serum apart from direct vitamin C. Check the directions for your own products.', ['copperPeptides', 'vitaminPdrnFormula']],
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

// Safety review: distinguish irritation, formula-specific directions and efficacy.
// An INCI example is evidence about one finished formula, not arbitrary layering.
Object.assign(sources, {
  hydratingDirections: ['The Ordinary · Hyaluronic Acid 2% + B5 (with Ceramides)', 'https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html', 'The brand permits this hydrating serum with its glycolic acid and multi-peptide products. These are product-specific directions.'],
  layeringDirections: ['The Ordinary · Skincare layering guide', 'https://theordinary.com/en-lu/skincare-layering-guide.html', 'The guide describes HA + B5 with niacinamide or retinoids, and niacinamide with retinoids.'],
  biossanceCopper: ['Biossance · Copper Peptide Serum directions', 'https://www.biossance.com/p/squalane-and-copper-peptide-rapid-plumping-serum/13643574/', 'The FAQ permits this copper peptide serum with retinol. Other copper peptide products may have different instructions.'],
  biossanceCopperStability: ['Biossance · Copper Peptide Serum layering FAQ', 'https://www.biossance.com/p/squalane-and-copper-peptide-rapid-plumping-serum-travel-size/15082408/', 'The brand recommends separating this formula from L-ascorbic acid and AHA to preserve effectiveness. This is not evidence of toxicity.'],
  inkeyPha: ['The INKEY List · PHA Toner directions', 'https://www.theinkeylist.com/products/pha-toner', 'This toner contains niacinamide. Its directions advise separate use from other exfoliants, retinol and vitamin C.'],
  finaceaSafety: ['emc · Finacea 15% Gel prescribing information', 'https://www.medicines.org.uk/emc/medicine/18762/SPC/Finacea%2B15%2B%2BGel', 'No interaction studies have been performed. For rosacea, the instructions advise avoiding irritating products and peeling agents.'],
  adapaleneBpo: ['emc · Adapalene / Benzoyl Peroxide Zentiva patient leaflet', 'https://www.medicines.org.uk/emc/product/102257/pil', 'A fixed adapalene/BPO medicine. The leaflet says not to add other retinoid or BPO acne products and to avoid irritating or exfoliating cosmetics.'],
  tretinoinBpo: ['DailyMed · TWYNEO prescribing information', 'https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=654ae869-5bc0-40b3-a423-dcc3270c05d8&type=display', 'A specific tretinoin/BPO combination medicine. Its existence does not validate mixing separate retinol and BPO products. Irritation can still occur.'],
  activeDirections: ['SkinCeuticals UK · Combining skincare ingredients', 'https://www.skinceuticals.co.uk/en_GB/the-dos-and-donts-of-combining-skincare-ingredients.html', 'Brand guidance discusses irritation from strong actives and possible loss of vitamin C effectiveness with BPO. Efficacy advice is separate from a safety contraindication.'],
  cosrxPdrn: ['COSRX · 5 PDRN Collagen Intense Vitalizing Serum ingredients', 'https://www.cosrx.com/products/cosrx-5-pdrn-collagen-intense-vitalizing-serum', 'One formula lists DNA ingredients, hydrolysed collagen, niacinamide, panthenol, Centella, hyaluronic acid and acetyl hexapeptide-8. This is a formulation example, not a trial of separate products.'],
  medicubePdrn: ['medicube · Ultra Light PDRN Pink Peptide Serum ingredients', 'https://medicube.us/products/ultra-light-pdrn-pink-peptide-serum', 'One formula includes Sodium DNA, hydrolysed collagen, ceramide NP, niacinamide, hyaluronic acid and copper and non-copper peptides.'],
  cicaplastFormula: ['DailyMed · Cicaplast Balm B5 — inactive ingredients', 'https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=805cd262-2689-4818-8fed-ddefacbdde23&type=display#:~:text=Inactive%20ingredients', 'Dimethicone 1% appears at the top under “Active ingredient”. Look below “Other information” for “Inactive ingredients”, which lists panthenol and Centella asiatica leaf extract.']
});

ingredients.pdrn.description = 'PDRN stands for polydeoxyribonucleotide, a mixture of DNA fragments. Some topical products list Sodium DNA. Evidence about injections or microneedling does not establish the safety of ordinary skincare layering.';
ingredients.pdrn.references = ['pdrnSerumFormula', 'cosrxPdrn'];

function reviewedPair(a, b, value) {
  delete pairs[`${a}/${b}`];
  delete pairs[`${b}/${a}`];
  pairs[[a, b].sort().join('/')] = value;
}

reviewedPair('panthenol', 'ceramides', [together, 'Morning or evening', 'Panthenol and ceramides can share a skincare routine if both products suit your skin. Apply each product as directed. CeraVe Healing Ointment is one finished formula containing both.', ['panthenolCeramideFormula', 'hydratingDirections'], 'The formula example supports this practical guidance; it is not a safety trial of every two-product combination.']);

for (const second of ['hyaluronic', 'panthenol', 'niacinamide']) {
  reviewedPair('retinol', second, [together, 'Evening; sunscreen the next morning', 'A simple hydrating product can fit into a retinol routine. The Ordinary describes using retinoids with HA + B5 or niacinamide. Follow your retinol directions and introduce it gradually.', ['layeringDirections', 'retinol'], 'Hydration does not prevent all retinol irritation.']);
}
for (const second of ['hyaluronic', 'panthenol', 'ceramides']) {
  reviewedPair('peptides', second, [together, 'Morning or evening, if both products allow', 'The Ordinary permits its HA + B5 (with Ceramides) serum alongside its multi-peptide products. Check your own formulas, particularly if either contains additional actives.', ['hydratingDirections']]);
}

const irritationKeys = [
  ['retinol', 'aha'], ['retinol', 'bha'], ['retinol', 'pha'], ['retinol', 'vitamin'],
  ['benzoyl', 'aha'], ['benzoyl', 'bha'], ['benzoyl', 'pha'], ['benzoyl', 'azelaic'],
  ['aha', 'bha'], ['aha', 'pha'], ['bha', 'pha'],
  ['azelaic', 'aha'], ['azelaic', 'bha'], ['azelaic', 'pha'], ['vitamin', 'aha'], ['vitamin', 'bha']
];
for (const [a, b] of irritationKeys) {
  const pair = pairs[`${a}/${b}`] ?? pairs[`${b}/${a}`];
  const revised = [...pair];
  revised[0] = alternate;
  revised[4] = (revised[4] ? revised[4] + ' ' : '') + 'The concern is additional irritation, not a universal ban on all formulas containing these ingredients.';
  if (a === 'azelaic') {
    revised[2] = 'Finacea 15% Gel advises avoiding irritating products and peeling agents when treating rosacea. Check your own azelaic acid instructions before adding an exfoliant; this is not a blanket rule for every formula.';
    revised[3] = ['finaceaSafety', 'exfoliation'];
  }
  reviewedPair(a, b, revised);
}

reviewedPair('retinol', 'benzoyl', [alternate, 'Timing depends on your treatment plan', 'Separate retinol and benzoyl peroxide products may increase dryness and irritation. Ask a pharmacist or prescriber before adding retinol to acne treatment. Fixed adapalene/BPO and tretinoin/BPO medicines have their own directions; they are not the same as cosmetic retinol.', ['benzoyl', 'adapaleneBpo', 'tretinoinBpo'], 'Do not add extra retinoid or BPO acne products to the listed adapalene/BPO medicine.']);
reviewedPair('vitamin', 'niacinamide', [check, 'Morning or evening, as your products allow', 'There is no basis here for a blanket safety ban. COSRX includes both in The Vitamin C 23 Serum, while The Ordinary advises separate routines for its niacinamide and vitamin C products. Follow the instructions for the actual products you use.', ['vitaminNiacinamideSerum', 'niacinamideVitamin']]);
reviewedPair('vitamin', 'pha', [check, 'Timing depends on both products', 'Some finished serums combine these ingredients. The INKEY List advises using its PHA Toner separately from vitamin C. A combined formula does not establish the safety of layering any two separate products.', ['inkeyPha', 'vitaminPhaSerum']]);
reviewedPair('copperPeptides', 'retinol', [check, 'Evening, only if both products allow', 'Directions differ: The Ordinary advises separating its copper peptide serum from retinoids, while Biossance permits its own copper peptide serum with retinol. Check both products rather than treating all copper peptides as incompatible.', ['copperPeptides', 'biossanceCopper']]);
reviewedPair('copperPeptides', 'vitamin', [check, 'Separate routines for the cited serums', 'The cited copper peptide serums have instructions to separate use from pure vitamin C. Follow the directions for your own serum.', ['copperPeptides', 'biossanceCopperStability']]);
reviewedPair('copperPeptides', 'aha', [check, 'Separate routines for the cited serums', 'The Ordinary and Biossance advise separating these copper peptide serums from AHA products. This is a product-specific recommendation.', ['copperPeptides', 'biossanceCopperStability']]);
reviewedPair('vitamin', 'benzoyl', [check, 'Different times, if both product directions allow', 'SkinCeuticals recommends separating pure vitamin C and benzoyl peroxide to preserve vitamin C activity. Follow the acne treatment directions, including whether it is rinse-off or leave-on.', ['activeDirections', 'benzoyl']]);

for (const second of ['panthenol', 'centella', 'peptides']) reviewedPair('pdrn', second, foundInFormula('cosrxPdrn'));
for (const second of ['ceramides', 'copperPeptides']) reviewedPair('pdrn', second, foundInFormula('medicubePdrn'));

const effectivenessNotes = {
  'benzoyl/vitamin': 'Possible loss of vitamin C activity is an effectiveness issue. It does not by itself prove that the pair is harmful to health.',
  'aha/copperPeptides': 'Biossance explains its separation advice in terms of effectiveness. This does not establish toxicity of the ingredient pair.',
  'copperPeptides/vitamin': 'Biossance explains its separation advice in terms of effectiveness. This does not establish toxicity of the ingredient pair.'
};

function pairInformation(first, second) {
  const pair = findPair(first, second);
  if (!pair) return undefined;
  const status = pair[0];
  return {
    tone: status === together ? 'together' : status === alternate ? 'separate' : 'neutral',
    guidanceLabel: pair === centellaPanthenolPair ? '' : status === combinedFormula ? 'Product example' : 'How to use',
    evidence: status === combinedFormula ? 'Product ingredient list' : pair === unassessedPair ? 'Limited pair-specific evidence' : status === check ? 'Product-specific directions' : status === alternate ? 'Irritation precaution' : 'Routine guidance',
    effectiveness: effectivenessNotes[[first, second].sort().join('/')]
  };
}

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
    body.querySelector('h2').remove();
    body.querySelector('.review-read-more').remove();
    content.replaceChildren(photo, body);
    if (!reviewDialog.open) reviewDialog.showModal();
    content.scrollTop = 0;
  }

  for (const card of reviewCards) {
    const body = card.querySelector('.full-review-body');
    const name = body.querySelector('h2').textContent;
    const link = document.createElement('a');
    const hash = '#' + card.id;
    link.href = hash;
    link.className = 'text-link review-read-more';
    link.textContent = 'Read review';
    link.setAttribute('aria-label', 'Read review: ' + name);
    link.setAttribute('aria-haspopup', 'dialog');
    body.append(link);
    reviewsByHash.set(hash, { card, link, name, hash });

    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      history.replaceState(history.state, '', hash);
      showRequestedReview();
    });
  }

  reviewsGrid.classList.add('review-previews');
  window.addEventListener('hashchange', showRequestedReview);
  reviewDialog.addEventListener('close', () => {
    if (!activeReview) return;
    if (location.hash === activeReview.hash) history.replaceState(history.state, '', location.pathname + location.search);
    if (!activeReview.card.hidden) activeReview.link.focus({ preventScroll: true });
    content.replaceChildren();
    activeReview = undefined;
  });
  showRequestedReview();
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
    const information = pairInformation(first.value, second.value);
    result.dataset.tone = information.tone;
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
    if (information.guidanceLabel) {
      guidance.append(guidanceItem(information.guidanceLabel, advice, timing ? '' : 'pair-product-example'));
    }
    if (timing) guidance.append(whenToUse);
    if (skinNote) guidance.append(guidanceItem('Skin notes', skinNote, 'pair-skin-note'));
    if (information.effectiveness) guidance.append(guidanceItem('Effectiveness note', information.effectiveness, 'pair-effectiveness-note'));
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

    const pictured = typeof shelfIngredientProducts === 'function'
      ? shelfIngredientProducts(first.value, second.value, element) : {};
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
    links.append(element('summary', pair === unassessedPair ? 'General guidance — no pair-specific evidence' : 'Sources for this pair'), element('p', information.evidence, 'pair-evidence-label'), list);
    const guidanceBlock = guidance.childElementCount
      ? guidance
      : element('p', advice, 'pair-guidance pair-standalone-advice');
    if (pictured.sources) {
      links.append(element('p', 'Ingredient lists for pictured products', 'pair-evidence-label'), pictured.sources);
    }
    const photoSection = pictured.section ? [pictured.section] : [];
    result.replaceChildren(heading, names, guidanceBlock, ...photoSection, examples, links);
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
