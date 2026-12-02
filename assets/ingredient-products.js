const shelfIngredientProducts = (() => {
  function formula(name, source, ingredients, notes = '', exampleKeys = []) {
    return {name, source, ingredients, notes, exampleKeys};
  }

  function product(photo, ...formulas) {
    return {photo, formulas};
  }

  // The examples use the formula's role in a face routine. The catalogue retains
  // secondary ingredients, rinse-off products and other formats.
  const groups = {
    'Face serums, toners and moisturisers': [
      product('anua-rice-toner', formula('Anua Rice 70 Glow Milky Toner',
        'https://www.watsons.co.th/en/anua-anua-rice-70-glow-milky-toner-250-ml./p/BP_328778',
        {ceramides: 'Ceramides NP, AP and EOP', niacinamide: 'Niacinamide', panthenol: 'Panthenol',
          hyaluronic: 'Hyaluronic acid', vitamin: 'Ascorbic acid listed in the full formula'},
        'The pack highlights rice and ceramides. The full ingredient list also includes niacinamide.', ['ceramides'])),
      product('anua-heartleaf-toner', formula('Anua Heartleaf 77 Hyaluron Soothing Toner',
        'https://www.watsons.co.th/en/anua-anua-heartleaf-77-hyaluron-toner-250ml/p/BP_332917',
        {hyaluronic: 'Hyaluronic acid', panthenol: 'Panthenol'}, 'Heartleaf water (Houttuynia cordata).', ['hyaluronic', 'panthenol'])),
      product('anua-pdrn-mist', formula('Anua PDRN Hyaluronic Acid Hydrating Capsule Mist',
        'https://www.watsons.co.th/en/anua-anua-pdrn-hyaluronic-acid-hydrating-capsule-mist-100-ml./p/BP_328526',
        {pdrn: 'Sodium DNA', hyaluronic: 'Hyaluronic acid and sodium hyaluronate', panthenol: 'Panthenol', peptides: 'Dipeptide-15'},
        '', ['pdrn', 'hyaluronic', 'panthenol'])),
      product('anua-pdrn-serum', formula('Anua PDRN Hyaluronic Acid Capsule 100 Serum',
        'https://anua.com/products/pdrn-hyaluronic-acid-capsule-100-serum',
        {pdrn: 'Sodium DNA', hyaluronic: 'Hyaluronic acid', niacinamide: 'Niacinamide', collagen: 'Hydrolysed collagen'},
        '', ['pdrn', 'hyaluronic'])),
      product('anua-pdrn-cream', formula('Anua PDRN Hyaluronic Acid 100 Moisturizing Cream',
        'https://anua.com/products/pdrn-hyaluronic-acid-100-moisturizing-cream',
        {pdrn: 'Sodium DNA', hyaluronic: 'Hyaluronic acid', niacinamide: 'Niacinamide', collagen: 'Hydrolysed collagen',
          centella: 'Centella asiatica leaf extract'}, 'Also lists squalane.', ['pdrn', 'hyaluronic'])),
      product('anua-niacinamide-txa-serum', formula('Anua Niacinamide 10 + TXA 3 Serum',
        'https://www.watsons.co.th/en/anua-anua-niacinamide-10-txa-3-serum-30-ml./p/BP_328779',
        {niacinamide: '10% niacinamide', hyaluronic: 'Hyaluronic acid', centella: 'Centella asiatica extract', ceramides: 'Ceramide NP'},
        'Also contains 3% tranexamic acid.', ['niacinamide'])),
      product('boots-vitamin-c-serum', formula('Boots Vitamin C Brightening Booster Serum',
        'https://store.boots.co.th/products/63ca11fdafbbd6dd786fcc00',
        {hyaluronic: 'Sodium hyaluronate', vitamin: 'Vitamin C derivatives: 3-O-ethyl ascorbic acid and ascorbyl tetraisopalmitate.'}, '', ['vitaminWithSpf'])),
      product('cosrx-niacinamide-serum', formula('COSRX The Niacinamide 15 Serum',
        'https://www.cosrx.com/products/the-niacinamide-15-serum-%EB%B2%88%EB%93%A4',
        {niacinamide: '15% niacinamide'}, 'Also lists zinc PCA and acetyl glucosamine.', ['niacinamide'])),
      product('cosrx-5-pdrn-serum', formula('COSRX 5 PDRN Collagen Intense Vitalizing Serum',
        'https://www.cosrx.com/collections/all/products/cosrx-5-pdrn-collagen-intense-vitalizing-serum',
        {pdrn: 'Sodium DNA', collagen: 'Hydrolysed collagen', niacinamide: 'Niacinamide', panthenol: 'Panthenol',
          centella: 'Centella asiatica extract', peptides: 'Acetyl hexapeptide-8', hyaluronic: 'Hyaluronic acid'},
        '', ['pdrn', 'collagen', 'niacinamide'])),
      product('cosrx-rice-mask', formula('COSRX Ultimate Nourishing Rice Overnight Spa Mask',
        'https://www.cosrx.com/collections/collection-1/products/ultimate-nourishing-rice-overnight-spa-mask',
        {niacinamide: 'Niacinamide'}, 'An overnight mask with rice extract.')),
      product('her-hyness-pore-refine-cream', formula('Her Hyness Power Glow Pore Refine Cream',
        'https://www.herhynessbeauty.com/products/power-glow-pore-refine-cream-30-ml',
        {niacinamide: 'Niacinamide'},
        'Also lists squalane, tranexamic acid, willow bark extract and aminopropyl ascorbyl phosphate.', ['niacinamide'])),
      product('her-hyness-prebio-serum', formula('Her Hyness Prebio Complete Anti-Acne Serum',
        'https://www.herhynessbeauty.com/en/products/prebio-complete-anti-acne-serum-30-ml',
        {niacinamide: 'Niacinamide'}, 'Also lists bakuchiol and willow bark extract.', ['niacinamide'])),
      product('medicube-jelly-cream', formula('Medicube Collagen Jelly Cream (110 ml)',
        'https://www.central.co.th/en/medicube-collagen-jelly-cream-110-ml-cds13634629',
        {collagen: 'Collagen, soluble collagen and hydrolysed collagen', niacinamide: 'Niacinamide'}, '', ['collagen'])),
      product('medicube-wrapping-mask', formula('Medicube Collagen Night Wrapping Mask',
        'https://www.watsons.co.th/en/medicube-medicube-collagen-night-wrapping-mask-75-ml./p/BP_330518',
        {collagen: 'Collagen extract', ceramides: 'Ceramide NP', niacinamide: 'Niacinamide', hyaluronic: 'Sodium hyaluronate'},
        '', ['collagen', 'ceramides', 'niacinamide'])),
      product('mediheal-collagen-snail-cream', formula('Mediheal Youth Synergy Collagen × Snail Lifting Cream',
        'https://www.belieef.com/mediheal-youth-synergy-lifting-cream-collagen-x-snail-50ml-399921.html',
        {collagen: 'Collagen, as stated on the packaging'}, 'The pictured packaging also features snail.', ['collagen'])),
      product('mediheal-pdrn-squalane', formula('Mediheal PDRN Lifting Serum with Squalane',
        'https://us.oliveyoung.com/products/UA92324746',
        {pdrn: 'Sodium DNA', niacinamide: 'Niacinamide', hyaluronic: 'Sodium hyaluronate', panthenol: 'Panthenol',
          ceramides: 'Ceramide NP', peptides: 'Oligopeptide-1'}, 'Also contains squalane.', ['pdrn'])),
      product('medipeel-melanon-x', formula('Medi-Peel Melanon X Dark Spot Cream',
        'https://medipeel.co.kr/product/detail.html?product_no=2658',
        {niacinamide: 'Niacinamide in a dark spot cream'},
        'The pictured tube lists tranexamic acid, ascorbic acid and niacinamide.', ['niacinamide'])),
      product('numbuzin-no-9-essence', formula('numbuzin No.9+ NAD+ Bio Lifting-sil Essence',
        'https://us.numbuzin.com/products/no-9-nad-bio-lifting-sil-essence',
        {copperPeptides: 'Copper tripeptide-1', peptides: 'Palmitoyl tripeptide-5 and other non-copper peptides',
          niacinamide: 'Niacinamide', hyaluronic: 'Sodium hyaluronate', panthenol: 'Panthenol'},
        'Also lists NAD+ and ascorbic acid polypeptide, a vitamin C derivative.', ['peptides', 'copperPeptides'])),
      product('realbarrier-pdrn-serum', formula('Real Barrier PDRN Glow Repair Serum',
        'https://us.oliveyoung.com/products/UA77861885',
        {pdrn: 'Sodium DNA', niacinamide: 'Niacinamide', ceramides: 'Ceramide NP', hyaluronic: 'Sodium hyaluronate'},
        'The pictured label also features vitamin B12.', ['pdrn'])),
      product('srichand-pdrn-serum', formula('Srichand Phyto Camellia PDRN Bright Glowing Serum',
        'https://srichand.com/product/srichand-phyto-camellia-pdrn-bright-glowing-serum-30-ml/',
        {pdrn: 'Camellia-derived sodium DNA', niacinamide: '5% niacinamide on the pictured pack',
          hyaluronic: 'Sodium hyaluronate', ceramides: 'Ceramide NP', peptides: 'Acetyl hexapeptide-1 and palmitoyl peptides'},
        'Also lists collagen amino acids.', ['pdrn', 'niacinamide'])),
      product('srichand-pdrn-essence', formula('Srichand Phyto Camellia PDRN Bright Glowing Essence (60 ml)',
        'https://www.watsons.co.th/th/srichand-%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%88%E0%B8%B1%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B9%8C-%E0%B9%84%E0%B8%9F%E0%B9%82%E0%B8%95-%E0%B8%84%E0%B8%B2%E0%B8%A1%E0%B8%B4%E0%B8%A5%E0%B9%80%E0%B8%A5%E0%B8%B5%E0%B8%A2-%E0%B8%9E%E0%B8%B5%E0%B8%94%E0%B8%B5%E0%B8%AD%E0%B8%B2%E0%B8%A3%E0%B9%8C%E0%B9%80%E0%B8%AD%E0%B9%87%E0%B8%99-%E0%B9%84%E0%B8%9A%E0%B8%A3%E0%B9%8C%E0%B8%97-%E0%B9%82%E0%B8%81%E0%B8%A5%E0%B8%A7%E0%B9%8C%E0%B8%AD%E0%B8%B4%E0%B9%89%E0%B8%87-%E0%B9%80%E0%B8%AD%E0%B8%AA%E0%B9%80%E0%B8%8B%E0%B8%99%E0%B8%AA%E0%B9%8C-60%E0%B8%A1%E0%B8%A5./p/BP_326076',
        {pdrn: 'Camellia-derived sodium DNA', niacinamide: 'Niacinamide (2% on the pictured pack)',
          panthenol: 'Panthenol', hyaluronic: 'Sodium hyaluronate', ceramides: 'Ceramide NP', peptides: 'Acetyl hexapeptide-1'},
        '', ['pdrn', 'niacinamide'])),
      product('vc100-multi-stick', formula('VC100 Multi Stick Skin Balm', null,
        {niacinamide: 'Niacinamide, listed on the packaging'},
        'The label also lists ascorbyl dipalmitate (vitamin C derivative) and retinyl palmitate (vitamin A ester).', ['niacinamide'])),
      product('vt-pdrn-and-reedle',
        formula('VT PDRN Essence 100 (outer bottles)', 'https://globalvt-cosmetics.com/products/pdrn-essence-100',
          {pdrn: 'Ginseng-derived sodium DNA', niacinamide: 'Niacinamide', ceramides: 'Ceramides NP, NS, AS, EOP and AP', panthenol: 'Panthenol'},
          'Also lists squalane.', ['pdrn', 'ceramides']),
        formula('VT Reedle Shot 100 (slim bottle)', 'https://globalvt-cosmetics.com/products/vt-reedle-shot-100',
          {niacinamide: 'Niacinamide', centella: 'Centella asiatica extract', hyaluronic: 'Sodium hyaluronate', panthenol: 'Panthenol'},
          'Contains silica spicules.')),
      product('vt-pdrn-reedle-cream', formula('VT PDRN Reedle Shot Cream',
        'https://sungsinsa.com/products/vt-cosmetics-pdrn-reedle-shot-cream-50ml',
        {pdrn: 'Sodium DNA', centella: 'Centella asiatica extract', niacinamide: 'Niacinamide', hyaluronic: 'Sodium hyaluronate',
          panthenol: 'Panthenol', ceramides: 'Ceramide NP', peptides: 'Acetyl hexapeptide-8', copperPeptides: 'Copper tripeptide-1'},
        'A cream with silica spicules.')),
    ],
    'Cleansers, exfoliants and spicule serums': [
      product('anua-double-cleansing',
        formula('Anua Heartleaf Quercetinol Pore Deep Cleansing Foam (left)',
          'https://anua.com/products/double-cleansing-duo-set-of-2',
          {hyaluronic: 'Hyaluronic acid in a rinse-off cleanser'},
          'Also lists betaine salicylate and capryloyl salicylic acid.'),
        formula('Anua Heartleaf Pore Control Cleansing Oil (right)',
          'https://anua.com/products/heartleaf-pore-control-cleansing-oil-200ml', {},
          'Heartleaf extract, jojoba seed oil and olive fruit oil.')),
      product('detclear-enzymatic-powder', formula('DETclear Fruits Enzyme Powder Wash',
        'https://www.ratzillacosme.com/skin/meishoku-detclear-bright-peel-fruits-enzyme-powder-wash/',
        {bha: 'Salicylic acid in a rinse-off powder'}, 'Also lists papain, malic acid and tartaric acid.')),
      product('detclear-peeling-jelly', formula('DETclear Fruits Peeling Jelly (unscented)',
        'https://www.ratzillacosme.com/skin/detclear-bright-peel-fruits-peeling-jelly-unscented-type/', {},
        'Malic and tartaric acids (AHAs) and black willow bark extract.')),
      product('medicube-exosome-shots',
        formula('Medicube One Day Exosome Shot 7500 (blue bottle)', 'https://medicube.us/products/exosome-shot',
          {pha: 'Gluconolactone', niacinamide: 'Niacinamide', panthenol: 'Panthenol'},
          'Also lists betaine salicylate, citric acid and hydrolysed sponge.'),
        formula('Medicube PDRN Pink Collagen Exosome Shot 7500 (pink bottle)', 'https://us.oliveyoung.com/products/UA46301908',
          {pdrn: 'Sodium DNA', collagen: 'Collagen extract', retinol: 'Retinol', niacinamide: 'Niacinamide',
            panthenol: 'Panthenol', hyaluronic: 'Hyaluronic acid', peptides: 'Palmitoyl pentapeptide-4'},
          'Contains hydrolysed sponge.')),
      product('medicube-zero-pore-serum', formula('Medicube Zero Pore One Day Serum (15.2% acid blend)',
        'https://medicube.us/collections/zero-line/products/new-zero-line-full-set',
        {aha: 'Glycolic and lactic acids', bha: 'Salicylic acid', pha: 'Gluconolactone', niacinamide: 'Niacinamide',
          hyaluronic: 'Hyaluronic acid', centella: 'Centella asiatica extract'}, '', ['aha', 'bha', 'pha'])),
      product('medipeel-super-nine', formula('Medi-Peel Extra Super 9+ 2.0',
        'https://medipeel.co.kr/product/detail.html?product_no=2714',
        {aha: 'Lactic acid', bha: 'Salicylic acid', pha: 'Gluconolactone', hyaluronic: 'Sodium hyaluronate',
          centella: 'Centella asiatica extract', copperPeptides: 'Copper tripeptide-1', peptides: 'Acetyl hexapeptide-8'},
        'Targeted rinse-off solution for blackheads.')),
      product('melano-cc-enzyme-wash', formula('Melano CC Deep Clear Enzyme Facial Wash',
        'https://jp.rohto.com/en/melanocc/deep-clear',
        {vitamin: 'Ascorbic acid in a rinse-off cleanser'}, 'Also features a protease enzyme and kaolin.')),
      product('suisai-enzyme-wash', formula('suisai Beauty Clear Paste Wash',
        'https://www.kao.com/sg/products/suisai/susai_pastewash_00/',
        {peptides: 'Dipeptide-15 in a rinse-off cleanser'}, 'Also features protease, lipase, kaolin and a ceramide analogue.')),
      product('sulwhasoo-cleansing-foam', formula('Sulwhasoo Gentle Cleansing Foam (400 ml)',
        'https://us.sulwhasoo.com/products/gentle-cleansing-foam-400ml', {},
        'Cleansing agents include potassium cocoyl glycinate and cocamidopropyl betaine.')),
    ],
    'Sun protection and lip care': [
      product('sunplay-skin-aqua-spf', formula('Sunplay Skin Aqua Tone Up UV Milk and Essences',
        'https://www.watsons.co.th/en/all-brands/list/170193/sunplay',
        {spf: 'SPF 50+ PA++++ on the pictured packaging'}, '', ['spf'])),
      product('laneige-grapefruit-mask', formula('Laneige Lip Sleeping Mask EX Grapefruit',
        'https://membership.laneige.com/sg/en/product/lip-sleeping-mask-ex.html', {},
        'Lip care with shea butter, murumuru seed butter and coconut oil on the regional ingredient list.')),
    ],
    'Hair and body care': [
      product('matsukiyo-lucido-hair-sprays',
        formula('matsukiyo Hair Water (left)', 'https://www.matsukiyococokara-online.com/store/catalog/product/view/id/4529594250487',
          {}, 'Ceramide 3 and sodium hyaluronate in a hair styling spray.'),
        formula('Lucido-L Triple Beauty Vitamin Spray for Dry Hair (right)',
          'https://www.watsons.co.th/en/lucido-l-lucido-l-hair-make-supplement-triple-beauty-vitamin-spray-for-dry-hair-200-ml./p/BP_297075',
          {}, 'Magnesium ascorbyl phosphate, retinyl palmitate and tocopherol.')),
      product('theratis-loreal-hair-oils',
        formula('THERATIS Moonlight Sleek Hair Oil (left)',
          'https://www.watsons.com.sg/theratis-moonlight-sleek-hair-oil-to-hydrate-scalp-hair-100ml/p/BP_75966',
          {}, 'Ceramide NG, jojoba oil and hydrolysed keratin.'),
        formula('L’Oréal Elseve Extraordinary Oil Cherry Wood (right)',
          'https://www.loreal-paris.co.th/elseve/extraordinary-oil/extraordinary-oil-cherry-wood',
          {}, 'Dimethicone, dimethiconol and tocopherol.')),
      product('pinnara-coconut-oil', formula('Pinnara Coconut Oil Serum',
        'https://www.watsons.co.th/en/pinnara-pinnara-coconut-oil-with-vitamin-ce-85-ml./p/BP_327330',
        {}, 'Coconut oil with vitamins C and E as stated on the pack. The pack front does not specify the vitamin C form.')),
    ],
  };

  const products = Object.values(groups).flat();
  const make = (tag, copy, className) => {
    const element = document.createElement(tag);
    if (copy) element.textContent = copy;
    if (className) element.className = className;
    return element;
  };

  function photoCard(photo, name) {
    const item = make('li');
    item.dataset.productPhoto = photo;
    const figure = make('figure');
    const frame = make('a', '', 'product-photo-frame');
    const photoVersion = photo === 'anua-rice-toner' ? 'rice-original-2' : 'upload-3';
    frame.href = 'assets/routine-products/' + photo + '.webp?v=' + photoVersion;
    frame.setAttribute('aria-label', 'Enlarge photo of ' + name);
    const image = make('img');
    image.src = frame.href;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    const caption = make('figcaption', name);
    frame.append(image);
    figure.append(frame, caption);
    item.append(figure);
    return {item, caption};
  }

  function sourceLink(text, source) {
    const link = make('a', text);
    link.href = source;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function photoList(className = '') {
    const list = make('ul', '', ('pair-photo-list ' + className).trim());
    list.setAttribute('role', 'list');
    return list;
  }

  return (first, second) => {
    const keys = [first, second];
    const matches = products.flatMap(({photo, formulas}) => formulas.map(entry => ({
      ...entry, photo, keys: keys.filter(key => entry.exampleKeys.includes(key) ||
        (key === 'vitamin' && keys.includes('spf') && entry.exampleKeys.includes('vitaminWithSpf'))),
    }))).filter(entry => entry.keys.length);
    const section = make('section', '', 'pair-photo-examples');
    section.append(make('h3', 'Photographed product examples'));
    const row = photoList('pair-example-row');
    section.append(row);
    const sources = make('ul');
    const addedSources = new Set();
    const both = matches.filter(entry => entry.keys.length === 2);
    const matchGroups = [both, ...keys.map(key => matches.filter(entry => entry.keys.length === 1 && entry.keys[0] === key))];
    const selectors = ['first-ingredient', 'second-ingredient'];
    matchGroups.forEach((entries, groupIndex) => {
      if (!entries.length && (groupIndex === 0 || both.length)) return;
      const title = groupIndex === 0 ? 'Both in one formula'
        : document.getElementById(selectors[groupIndex - 1]).selectedOptions[0].textContent;
      const vitaminWithSpf = groupIndex > 0 && keys[groupIndex - 1] === 'vitamin' && keys.includes('spf');
      const label = vitaminWithSpf ? 'Vitamin C serum before sunscreen' : title;
      if (!entries.length) {
        const key = keys[groupIndex - 1];
        const message = key === 'vitamin' ? 'No dedicated leave-on L-ascorbic acid serum is pictured in this collection.'
          : 'No photographed example for this selection.';
        section.append(make('p', label + ': ' + message, 'pair-photo-empty'));
        return;
      }
      for (const entry of entries) {
        const {item, caption} = photoCard(entry.photo, entry.name);
        caption.append(make('strong', label, 'pair-example-label'));
        caption.append(make('span', entry.keys.map(key => entry.ingredients[key]).join(' · '), 'pair-photo-ingredients'));
        row.append(item);
        if (entry.source && !addedSources.has(entry.source)) {
          const line = make('li');
          line.append(sourceLink(entry.name, entry.source));
          sources.append(line);
          addedSources.add(entry.source);
        }
      }
    });
    if (!row.childElementCount) row.remove();
    return {section, sources: sources.childElementCount ? sources : undefined};
  };
})();
