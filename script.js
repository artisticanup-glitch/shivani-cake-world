/* ==========================================================================
   Shivani Cake World — Multipage Interactive Logic & Bilingual (EN / HI)
   ========================================================================== */

(function () {
  const PHONE_RAW = '918521166505';
  const LANG_STORAGE_KEY = 'scw_lang';

  const TRANSLATIONS = {
    en: {
      ribbon1: 'होलसेल रेट में खुदरा विक्रेता • Retail at Wholesale Rates',
      ribbon2: 'Free Home Delivery in Motihari',
      ribbonPhone: 'Mukesh Ji: +91 85211 66505',
      brandName: 'Shivani Cake World',
      brandSub: 'Motihari • Bihar',
      navHome: 'Home',
      navCollection: 'Cake Menu',
      navThemes: 'Photo & Themes',
      navWhy: 'Wholesale Promise',
      navCustom: 'Custom Order',
      navVisit: 'Visit Us',
      navCall: 'Call 8521166505',
      coutureTitle: 'Har Shubh Avsar Ki Mithas — Motihari',
      heroHindiBanner: 'शिवानी केक वर्ल्ड — होलसेल रेट में खुदरा विक्रेता • Free Home Delivery',
      heroDesc:
        "Freshly baked Birthday Cakes, Marriage Anniversary Cakes, and designer party tiers crafted by Mukesh Ji's team in Chhatauni Colony — delivered free to your doorstep across Motihari at genuine wholesale prices.",
      heroCtaPrimary: 'Customize & Order Cake',
      heroCtaMenu: 'Browse Cake Menu',
      heroCtaWhatsapp: 'WhatsApp Mukesh Ji',
      meta1Title: 'Wholesale Rate',
      meta1Sub: 'Single cake at factory-direct pricing',
      meta2Title: 'Free Delivery',
      meta2Sub: 'Doorstep delivery in Motihari',
      bridgeOwner: 'Mukesh Ji',
      meta3Title: '100% Fresh',
      meta3Sub: 'Birthday & Anniversary specialists',
      homeMenuTitle: 'Signature Celebration Medallions',
      btnViewAllCakes: 'View Full Cake Menu',
      medallionBtn: 'Order',
      storyTitle: 'Our Story in Chhatauni Colony, Motihari',
      storyP1:
        'Founded by Mukesh Ji on a simple promise — होलसेल रेट में खुदरा विक्रेता — Shivani Cake World brings fresh, generously frosted celebration cakes to Motihari families without boutique markups.',
      storyP2:
        'Whether it is a midnight birthday surprise or a two-tier marriage anniversary centerpiece, every cake is prepared fresh with custom lettering and delivered free to your door.',
      t1Title: 'Wholesale Pricing',
      t1Desc: 'Buy a single 500g cake or party tier at direct wholesale rates.',
      t2Title: 'Free Home Delivery',
      t2Desc: 'Zero delivery charge across Chhatauni Colony & Motihari.',
      t3Title: 'Birthday & Anniversary',
      t3Desc: 'Specialists in custom names, floral piping & celebration tiers.',
      t4Title: '100% Eggless Option',
      t4Desc: 'Pure veg eggless sponge available on every flavour and size.',
      occSectionTitle: 'Two Celebrations We Craft Every Day',
      occSectionSub: 'नोट- हमारे यहाँ बर्थ डे केक मैरेज एनिवर्सरी केक उपलब्ध है।',
      occ1Title: 'Birthday Cakes',
      occ1Desc: 'From Black Forest & Chocolate Truffle to colourful fruit cakes with custom birthday names and candles.',
      occ1Btn: 'Order Birthday Cake',
      occ2Title: 'Marriage Anniversary Cakes',
      occ2Desc: 'Elegant floral buttercream tiers, pearl accents, and heart-crafted anniversary cakes delivered free across Motihari.',
      occ2Btn: 'Order Anniversary Cake',
      btnReadPromise: 'Our Wholesale Promise',
      homeCtaTitle: 'Planning a Birthday or Anniversary in Motihari?',
      homeCtaDesc:
        'Design your custom cake online, preview the name message, and send your order directly to Mukesh Ji on WhatsApp — or visit our Chhatauni Colony bakery.',
      menuTitle: 'Signature Celebration Cakes',
      menuSubtitle:
        'Choose your favourite style and weight below. Every cake is available in 100% eggless or classic sponge at direct wholesale rates.',
      catAll: 'All Cakes',
      catBirthday: 'Birthday Specials',
      catAnniversary: 'Marriage Anniversary',
      catChocolate: 'Chocolate & Truffle',
      catFruit: 'Fruit & Cream',
      badgeBestseller: 'Bestseller',
      badgeSignature: 'Rich Cocoa',
      badgeAnniversary: 'Anniversary',
      badgeFresh: 'Fresh Berry',
      badgeKids: 'Party Hit',
      badgeCustom: 'Custom Made',
      catLabel1: 'Birthday • Classic',
      cake1Title: 'Royal Black Forest',
      cake1Desc: 'Soft chocolate sponge layered with airy whipped cream, juicy red cherries, and rich dark chocolate shavings.',
      catLabel2: 'Chocolate • Truffle',
      cake2Title: 'Dark Chocolate Truffle',
      cake2Desc: 'Velvety dark ganache over moist cocoa sponge, crowned with chocolate truffles and golden roasted hazelnuts.',
      catLabel3: 'Marriage Anniversary • Tier',
      cake3Title: 'Blush Rose Anniversary',
      cake3Desc: 'Graceful multi-tier cream cake hand-piped with pastel buttercream roses, edible pearls, and subtle gold leaf.',
      catLabel4: 'Fruit & Drip • Party',
      cake4Title: 'Strawberry Choco Drip',
      cake4Desc: 'Silky vanilla cream frosted with glossy dark chocolate drip and topped generously with fresh berries.',
      catLabel5: 'Birthday • Fresh Fruit',
      cake5Title: 'Birthday Fruit Fiesta',
      cake5Desc: 'Light vanilla sponge with juicy seasonal fruit slices, smooth whipped frosting, and colourful celebration accents.',
      catLabel6: 'Anniversary & Grand Events',
      cake6Title: 'Grand Golden Celebration',
      cake6Desc: 'Signature two-tier showstopper with chocolate drip, berries, and custom name plaque for weddings & milestones.',
      wholesaleLabel: 'Wholesale Rate',
      freeDelSmall: '+ Free Home Delivery',
      orderBtn: 'Order Now',
      whyTitle: 'Retail Cakes at Genuine Wholesale Rates',
      whySubtitle:
        'At Shivani Cake World, you never pay inflated showroom markups. Mukesh Ji brings bakery-direct wholesale pricing straight to your family table.',
      p1Title: 'Wholesale Rate Retail',
      p1Desc: 'होलसेल रेट में खुदरा विक्रेता — buy even a single 500g birthday cake at honest wholesale prices without bulk minimums.',
      p2Title: 'Free Home Delivery',
      p2Desc: 'Fast, careful scooter delivery straight to your home in Chhatauni Colony and across Motihari at zero extra delivery fee.',
      p3Title: 'Birthday & Anniversary',
      p3Desc: 'Dedicated fresh designs for birthdays, marriage anniversaries, engagements, and school or family celebrations.',
      p4Title: 'Direct With Mukesh Ji',
      p4Desc: 'Call or WhatsApp 8521166505 directly for instant flavor confirmation, custom message writing, and same-day dispatch.',
      aboutLeftTitle: 'Freshness & Quality Standards',
      aboutLeftDesc: 'Every celebration cake at Shivani Cake World is frosted fresh with soft sponge, balanced sweetness, and neat hand-piped lettering.',
      chk1: '100% Eggless options available for every flavour and weight',
      chk2: 'Custom name writing for Birthdays & Marriage Anniversaries',
      chk3: '500g, 1 Kg, 1.5 Kg, 2 Kg, and multi-tier party cakes ready on order',
      aboutRightTitle: 'How Free Home Delivery Works',
      aboutRightDesc: 'Our dedicated scooter rider delivers carefully boxed cakes directly from Dr. Jalaluddin Wali Gali, Chhatauni Colony across Motihari.',
      chk4: 'Zero delivery charges within Chhatauni Colony & Motihari town',
      chk5: 'Same-day dispatch on standard Birthday & Anniversary cakes',
      chk6: 'Direct phone coordination with Mukesh Ji on 8521166505',
      builderTitle: 'Design Your Cake & Send on WhatsApp',
      builderSubtitle:
        'Pick your occasion, flavour, weight, and custom name message. Preview your cake plaque live and send your order directly to Mukesh Ji.',
      lblOccasion: '1. Select Occasion',
      occBirthday: 'Birthday Cake',
      occAnniversary: 'Marriage Anniversary',
      occParty: 'Engagement / Party',
      lblFlavor: '2. Cake Flavour',
      lblWeight: '3. Cake Weight',
      lblDiet: '4. Preference',
      dietEggless: '100% Eggless',
      dietClassic: 'Classic Sponge',
      lblPlaque: '5. Message Written on Cake',
      lblName: 'Your Name',
      lblArea: 'Delivery Area in Motihari',
      sumShop: 'Bakery',
      sumFlavor: 'Flavour',
      sumPricing: 'Pricing',
      sumWholesale: 'Wholesale Rate Quote',
      sumDelivery: 'Delivery',
      sumFree: 'FREE Home Delivery (Motihari)',
      btnSendWa: 'Send Order on WhatsApp',
      btnCopyOrder: 'Copy Order Summary',
      btnCallDirect: 'Call Mukesh Ji: 8521166505',
      visitTitle: 'Visit Shivani Cake World in Motihari',
      visitSubtitle:
        'Drop by our Chhatauni Colony bakery or simply call Mukesh Ji for free doorstep delivery anywhere in Motihari.',
      addrLabel: 'Shop Address',
      ownerLabel: 'Owner & Direct Orders',
      ownerNote: 'Call or WhatsApp for instant wholesale quotes & custom cake photos',
      delivLabel: 'Home Delivery Service',
      delivTitle: 'Free Home Delivery across Motihari',
      delivNote: 'Birthday & Marriage Anniversary cakes delivered fresh to your doorstep',
      btnMaps: 'Open in Google Maps',
      btnCallNow: 'Call 8521166505',
      mapBadge: 'Chhatauni Colony • Ward No. 19 • Motihari',
      mapHeadline: 'Inside Dr. Jalaluddin Wali Gali, Chhatauni Colony',
      mapDesc:
        'Need a last-minute birthday cake or an anniversary surprise in Motihari? Call Mukesh Ji and our free home delivery rider brings it straight from our bakery counter to your celebration.',
      quickLine: 'Quick Order Helpline',
      btnChatWa: 'Chat on WhatsApp',
      footerTag: 'होलसेल रेट में खुदरा विक्रेता — Birthday, Marriage Anniversary & Celebration Cakes delivered fresh across Motihari.',
      fBadge1: '100% Eggless Available',
      fBadge2: 'Free Home Delivery',
      fColLinks: 'Quick Links',
      fColSpec: 'Specialties & Zones',
      fSpec1: 'Birthday Cakes (बर्थ डे केक)',
      fSpec2: 'Marriage Anniversary Cakes',
      fSpec3: 'Chocolate Truffle & Black Forest',
      fSpecTheme: 'Photo & Cartoon Theme Cakes',
      fSpec4: 'Chhatauni Colony • Station Road • Meena Bazar • Balua Tal',
      fColContact: 'Contact Mukesh Ji',
      fOwner: 'Owner: Mukesh Ji (मुकेश जी)',
      fAddrTitle: 'Shop Address:',
      footerOrder: 'Custom Order',
      footerAddr: 'पता: छतौनी कॉलोनी, डॉ. जलालुदीन वाली गली में, वार्ड नं0-19, मोतिहारी',
      mobCall: 'Call Mukesh Ji',
      mobWa: 'WhatsApp Order',
      toastCopied: 'Order details copied! Send or call 8521166505.',
      toastPreselected: 'Cake pre-filled! Customize your message & send on WhatsApp.',
      themesPageTitle: 'Photo & Theme Celebration Cakes',
      thTab1: 'Kids Cartoon',
      thTab2: 'Edible Photo Print',
      thTab3: 'Sagai & Engagement',
      thTab4: 'Anniversary Tiers',
      thBadgeEggless: '100% Eggless Option',
      thBadgeDelivery: 'Free Home Delivery',
      thInquiryTitle: 'Direct Theme Inquiry',
      thInquirySub: 'Send your celebration date and theme idea directly to Mukesh Ji on WhatsApp for a wholesale rate quote.',
      thLblCategory: 'Selected Theme Category',
      thLblWeight: 'Approximate Weight',
      thLblDate: 'Event Date',
      thLblArea: 'Delivery Area in Motihari',
      thLblNote: 'Theme Idea / Name on Cake',
      thBtnSendWa: 'Send Theme Inquiry on WhatsApp',
      thBtnCopy: 'Copy Inquiry Summary',
      thGalleryTitle: 'Explore All Four Theme Families',
      thGallerySub: 'Click any medallion below to load it onto the stage, or send your own reference photo directly to Mukesh Ji on WhatsApp.',
      thRange1: '1 Kg – 3 Kg',
      thRange2: '1 Kg – 2.5 Kg',
      thRange3: '2 Kg – 4 Kg+',
      thRange4: '2 Kg – 5 Kg+',
      thHowTitle: 'Custom Photo & Theme Process',
      thGoBuilder: 'Open Custom Cake Builder',
      thStep1Title: 'Share Your Photo or Idea',
      thStep1Desc: 'Send your inquiry above, then drop your family photo or cartoon reference image in the WhatsApp chat with Mukesh Ji.',
      thStep2Title: 'Confirm Wholesale Quote',
      thStep2Desc: "Confirm flavour, 100% eggless sponge, and custom name writing at Shivani Cake World's direct wholesale rate.",
      thStep3Title: 'Free Delivery in Motihari',
      thStep3Desc: 'Your celebration cake is freshly frosted and delivered carefully to Chhatauni Colony or anywhere across Motihari at zero delivery fee.',
      toastThemeCopied: 'Theme inquiry copied! Send or call Mukesh Ji on 8521166505.'
    },
    hi: {
      ribbon1: 'होलसेल रेट में खुदरा विक्रेता • सीधा थोक दाम पर',
      ribbon2: 'मोतिहारी में फ्री होम डिलीवरी',
      ribbonPhone: 'मुकेश जी: +91 85211 66505',
      brandName: 'शिवानी केक वर्ल्ड',
      brandSub: 'मोतिहारी • बिहार',
      navHome: 'होम',
      navCollection: 'केक मेन्यू',
      navThemes: 'फ़ोटो व थीम केक',
      navWhy: 'होलसेल रेट',
      navCustom: 'कस्टम ऑर्डर',
      navVisit: 'दुकान का पता',
      navCall: 'कॉल 8521166505',
      coutureTitle: 'मोतिहारी के हर जश्न की मिठास',
      heroHindiBanner: 'शिवानी केक वर्ल्ड — होलसेल रेट में खुदरा विक्रेता • फ्री होम डिलीवरी',
      heroDesc:
        'हमारे यहाँ बर्थ डे केक, मैरेज एनिवर्सरी केक और स्पेशल पार्टी केक ताज़ा तैयार मिलते हैं — मोतिहारी में मुफ़्त होम डिलीवरी के साथ सीधे होलसेल रेट में।',
      heroCtaPrimary: 'अपना केक डिज़ाइन करें',
      heroCtaMenu: 'केक मेन्यू देखें',
      heroCtaWhatsapp: 'व्हाट्सएप ऑर्डर (मुकेश जी)',
      meta1Title: 'होलसेल रेट',
      meta1Sub: 'सिंगल केक भी सीधे थोक दाम में',
      meta2Title: 'फ्री डिलीवरी',
      meta2Sub: 'मोतिहारी में घर तक सुरक्षित डिलीवरी',
      bridgeOwner: 'मुकेश जी',
      meta3Title: '100% ताज़ा',
      meta3Sub: 'बर्थडे व एनिवर्सरी केक विशेषज्ञ',
      homeMenuTitle: 'लोकप्रिय सेलिब्रेशन केक',
      btnViewAllCakes: 'पूरा केक मेन्यू देखें',
      medallionBtn: 'ऑर्डर',
      storyTitle: 'छतौनी कॉलोनी, मोतिहारी में हमारी कहानी',
      storyP1:
        'मुकेश जी द्वारा शुरू किए गए शिवानी केक वर्ल्ड का सीधा वादा है — होलसेल रेट में खुदरा विक्रेता — ताकि मोतिहारी के हर परिवार को बिना ज़्यादा कीमत के ताज़ा और स्वादिष्ट केक मिल सके।',
      storyP2:
        'चाहे जन्मदिन का सरप्राइज़ हो या शादी की सालगिरह का दो-मंज़िला केक, हर केक आपके नाम के साथ ताज़ा तैयार होकर मुफ़्त घर पहुँचाया जाता है।',
      t1Title: 'होलसेल रेट',
      t1Desc: 'सिंगल 500 ग्राम केक या बड़ा पार्टी केक भी सीधे थोक दाम में।',
      t2Title: 'फ्री होम डिलीवरी',
      t2Desc: 'छतौनी कॉलोनी और पूरे मोतिहारी में बिना अतिरिक्त शुल्क डिलीवरी।',
      t3Title: 'बर्थडे व एनिवर्सरी',
      t3Desc: 'कस्टम नाम, फ़्लोरल डिज़ाइन और सेलिब्रेशन केक विशेषज्ञ।',
      t4Title: '100% एगलेस विकल्प',
      t4Desc: 'हर फ्लेवर और वज़न में शुद्ध शाकाहारी एगलेस केक उपलब्ध।',
      occSectionTitle: 'हर दिन दो खास अवसरों के लिए ताज़ा केक',
      occSectionSub: 'नोट- हमारे यहाँ बर्थ डे केक मैरेज एनिवर्सरी केक उपलब्ध है।',
      occ1Title: 'बर्थ डे केक',
      occ1Desc: 'ब्लैक फ़ॉरेस्ट और चॉकलेट ट्रफल से लेकर रंगीन फ्रूट केक तक, कस्टम नाम के साथ।',
      occ1Btn: 'बर्थ डे केक ऑर्डर करें',
      occ2Title: 'मैरेज एनिवर्सरी केक',
      occ2Desc: 'शादी की सालगिरह के लिए ख़ूबसूरत रोज़ व पर्ल डिज़ाइन केक, मोतिहारी में फ्री डिलीवरी के साथ।',
      occ2Btn: 'एनिवर्सरी केक ऑर्डर करें',
      btnReadPromise: 'हमारा होलसेल वादा',
      homeCtaTitle: 'मोतिहारी में बर्थडे या एनिवर्सरी की तैयारी है?',
      homeCtaDesc:
        'ऑनलाइन अपना कस्टम केक डिज़ाइन करें, नाम का लाइव प्रीव्यू देखें और सीधे मुकेश जी को व्हाट्सएप पर ऑर्डर भेजें — या छतौनी कॉलोनी दुकान पर पधारें।',
      menuTitle: 'ताज़ा बेक्ड सेलिब्रेशन केक',
      menuSubtitle:
        'नीचे अपना पसंदीदा केक और वज़न चुनें। हर केक 100% एगलेस और क्लासिक विकल्प में होलसेल रेट पर उपलब्ध है।',
      catAll: 'सभी केक',
      catBirthday: 'बर्थडे स्पेशल',
      catAnniversary: 'मैरेज एनिवर्सरी',
      catChocolate: 'चॉकलेट व ट्रफल',
      catFruit: 'फ्रूट व क्रीम',
      badgeBestseller: 'सबसे लोकप्रिय',
      badgeSignature: 'रिच कोको',
      badgeAnniversary: 'एनिवर्सरी',
      badgeFresh: 'ताज़ा बेरी',
      badgeKids: 'पार्टी हिट',
      badgeCustom: 'कस्टम डिज़ाइन',
      catLabel1: 'बर्थडे • क्लासिक',
      cake1Title: 'रॉयल ब्लैक फ़ॉरेस्ट',
      cake1Desc: 'मुलायम चॉकलेट स्पंज, हल्की व्हिप्ड क्रीम, रसीली चेरी और डार्क चॉकलेट फ्लेक्स के साथ।',
      catLabel2: 'चॉकलेट • ट्रफल',
      cake2Title: 'डार्क चॉकलेट ट्रफल',
      cake2Desc: 'गाढ़ा बेल्जियन चॉकलेट गनाश, ट्रफल बॉल्स और रोस्टेड हेज़लनट के साथ भरपूर स्वाद।',
      catLabel3: 'मैरेज एनिवर्सरी • 2-टियर',
      cake3Title: 'ब्लश रोज़ एनिवर्सरी केक',
      cake3Desc: 'शादी की सालगिरह के लिए ख़ूबसूरत बटरक्रीम गुलाब और सुनहरे पर्ल से सजा दो-मंज़िला केक।',
      catLabel4: 'फ्रूट व ड्रिप • पार्टी',
      cake4Title: 'स्ट्रॉबेरी चॉको ड्रिप',
      cake4Desc: 'वेनिला क्रीम पर डार्क चॉकलेट ड्रिप और ऊपर से ताज़ा स्ट्रॉबेरी व बेरी की सजावट।',
      catLabel5: 'बर्थडे • फ्रेश फ्रूट',
      cake5Title: 'बर्थडे फ्रूट फ़िएस्टा',
      cake5Desc: 'ताज़ा मौसमी फलों और मुलायम क्रीम के साथ बच्चों और परिवार के लिए बेहतरीन बर्थडे केक।',
      catLabel6: 'एनिवर्सरी व बड़े उत्सव',
      cake6Title: 'ग्रैंड गोल्डन सेलिब्रेशन',
      cake6Desc: 'शादी, सगाई और खास मौकों के लिए कस्टम नाम प्लेक के साथ शानदार टू-टियर केक।',
      wholesaleLabel: 'होलसेल रेट',
      freeDelSmall: '+ फ्री होम डिलीवरी',
      orderBtn: 'ऑर्डर करें',
      whyTitle: 'होलसेल रेट में खुदरा विक्रेता',
      whySubtitle:
        'शिवानी केक वर्ल्ड में आपको ज़्यादा कीमत नहीं चुकानी पड़ती। मुकेश जी सीधे बेकरी के थोक रेट पर ताज़ा केक देते हैं।',
      p1Title: 'होलसेल दाम में खुदरा',
      p1Desc: 'चाहे एक 500 ग्राम का बर्थडे केक लें या बड़ा पार्टी केक — हर ग्राहक को सीधा होलसेल रेट मिलता है।',
      p2Title: 'फ्री होम डिलीवरी',
      p2Desc: 'छतौनी कॉलोनी और मोतिहारी के प्रमुख इलाकों में बिना किसी अतिरिक्त शुल्क के तेज़ होम डिलीवरी।',
      p3Title: 'बर्थडे व एनिवर्सरी केक',
      p3Desc: 'जन्मदिन, शादी की सालगिरह, सगाई और हर पारिवारिक जश्न के लिए ताज़ा और आकर्षक डिज़ाइन।',
      p4Title: 'मुकेश जी से सीधी बात',
      p4Desc: 'तुरंत फ्लेवर, कस्टम नाम और उसी दिन डिलीवरी के लिए सीधे 8521166505 पर कॉल या व्हाट्सएप करें।',
      aboutLeftTitle: 'ताज़गी और गुणवत्ता के मानक',
      aboutLeftDesc: 'शिवानी केक वर्ल्ड का हर केक मुलायम स्पंज, संतुलित मिठास और सुंदर हैंड-पाइप्ड नाम के साथ ताज़ा तैयार किया जाता है।',
      chk1: 'हर फ्लेवर और वज़न में 100% एगलेस विकल्प उपलब्ध',
      chk2: 'बर्थडे और मैरेज एनिवर्सरी के लिए कस्टम नाम लेखन',
      chk3: '500 ग्राम, 1 किलो, 1.5 किलो, 2 किलो और मल्टी-टियर पार्टी केक',
      aboutRightTitle: 'फ्री होम डिलीवरी सेवा कैसे काम करती है',
      aboutRightDesc: 'हमारे डिलीवरी राइडर छतौनी कॉलोनी (डॉ. जलालुदीन वाली गली) से पूरे मोतिहारी में सुरक्षित केक पहुँचाते हैं।',
      chk4: 'छतौनी कॉलोनी और मोतिहारी शहर में शून्य डिलीवरी शुल्क',
      chk5: 'स्टैंडर्ड बर्थडे व एनिवर्सरी केक पर उसी दिन डिलीवरी',
      chk6: 'मुकेश जी से 8521166505 पर सीधा फ़ोन समन्वय',
      builderTitle: 'अपना केक चुनें और व्हाट्सएप पर भेजें',
      builderSubtitle:
        'अवसर, फ्लेवर, वज़न और केक पर लिखा जाने वाला नाम चुनें। लाइव प्रीव्यू देखें और सीधे मुकेश जी को ऑर्डर भेजें।',
      lblOccasion: '1. अवसर चुनें',
      occBirthday: 'बर्थ डे केक',
      occAnniversary: 'मैरेज एनिवर्सरी',
      occParty: 'सगाई / पार्टी',
      lblFlavor: '2. केक का फ्लेवर',
      lblWeight: '3. केक का वज़न',
      lblDiet: '4. विकल्प',
      dietEggless: '100% एगलेस',
      dietClassic: 'क्लासिक स्पंज',
      lblPlaque: '5. केक पर लिखने वाला नाम / संदेश',
      lblName: 'आपका नाम',
      lblArea: 'मोतिहारी में डिलीवरी का पता',
      sumShop: 'बेकरी',
      sumFlavor: 'फ्लेवर',
      sumPricing: 'कीमत',
      sumWholesale: 'होलसेल रेट कोटेशन',
      sumDelivery: 'डिलीवरी',
      sumFree: 'फ्री होम डिलीवरी (मोतिहारी)',
      btnSendWa: 'व्हाट्सएप पर ऑर्डर भेजें',
      btnCopyOrder: 'ऑर्डर विवरण कॉपी करें',
      btnCallDirect: 'मुकेश जी को कॉल करें: 8521166505',
      visitTitle: 'मोतिहारी में शिवानी केक वर्ल्ड आइए',
      visitSubtitle:
        'छतौनी कॉलोनी स्थित हमारी दुकान पर पधारें या मोतिहारी में फ्री होम डिलीवरी के लिए मुकेश जी को कॉल करें।',
      addrLabel: 'दुकान का पता',
      ownerLabel: 'संचालक व डायरेक्ट ऑर्डर',
      ownerNote: 'तुरंत होलसेल रेट और केक फोटो के लिए कॉल या व्हाट्सएप करें',
      delivLabel: 'होम डिलीवरी सेवा',
      delivTitle: 'मोतिहारी में फ्री होम डिलीवरी उपलब्ध',
      delivNote: 'बर्थडे और मैरेज एनिवर्सरी केक आपके घर तक ताज़ा पहुँचाया जाता है',
      btnMaps: 'गूगल मैप्स में देखें',
      btnCallNow: 'कॉल 8521166505',
      mapBadge: 'छतौनी कॉलोनी • वार्ड नं0-19 • मोतिहारी',
      mapHeadline: 'डॉ. जलालुदीन वाली गली में, छतौनी कॉलोनी',
      mapDesc:
        'मोतिहारी में तुरंत बर्थडे केक या एनिवर्सरी सरप्राइज चाहिए? मुकेश जी को कॉल करें और हमारी फ्री होम डिलीवरी सेवा समय पर केक पहुँचा देगी।',
      quickLine: 'त्वरित ऑर्डर हेल्पलाइन',
      btnChatWa: 'व्हाट्सएप पर चैट करें',
      footerTag: 'होलसेल रेट में खुदरा विक्रेता — मोतिहारी में जन्मदिन, शादी की सालगिरह व पार्टी केक की ताज़ा होम डिलीवरी।',
      fBadge1: '100% एगलेस उपलब्ध',
      fBadge2: 'फ्री होम डिलीवरी',
      fColLinks: 'त्वरित लिंक',
      fColSpec: 'विशेषताएँ व डिलीवरी क्षेत्र',
      fSpec1: 'बर्थ डे केक (Birthday Cakes)',
      fSpec2: 'मैरेज एनिवर्सरी केक',
      fSpec3: 'चॉकलेट ट्रफल व ब्लैक फ़ॉरेस्ट',
      fSpecTheme: 'फ़ोटो व कार्टून थीम केक',
      fSpec4: 'छतौनी कॉलोनी • स्टेशन रोड • मीना बाज़ार • बलुआ ताल',
      fColContact: 'मुकेश जी से संपर्क करें',
      fOwner: 'संचालक: मुकेश जी',
      fAddrTitle: 'दुकान का पता:',
      footerOrder: 'कस्टम ऑर्डर',
      footerAddr: 'पता: छतौनी कॉलोनी, डॉ. जलालुदीन वाली गली में, वार्ड नं0-19, मोतिहारी',
      mobCall: 'मुकेश जी को कॉल',
      mobWa: 'व्हाट्सएप ऑर्डर',
      toastCopied: 'ऑर्डर कॉपी हो गया! 8521166505 पर भेजें या कॉल करें।',
      toastPreselected: 'केक चुन लिया गया! संदेश लिखें और व्हाट्सएप पर भेजें।',
      themesPageTitle: 'फ़ोटो व थीम सेलिब्रेशन केक',
      thTab1: 'किड्स कार्टून',
      thTab2: 'फ़ोटो प्रिंट केक',
      thTab3: 'सगाई व इंगेजमेंट',
      thTab4: 'एनिवर्सरी टियर केक',
      thBadgeEggless: '100% एगलेस विकल्प',
      thBadgeDelivery: 'फ्री होम डिलीवरी',
      thInquiryTitle: 'सीधी थीम इंक्वायरी',
      thInquirySub: 'सीधे मुकेश जी को अपनी तारीख और थीम की जानकारी भेजें और होलसेल रेट जानें।',
      thLblCategory: 'चयनित थीम श्रेणी',
      thLblWeight: 'अनुमानित वज़न',
      thLblDate: 'कार्यक्रम की तारीख',
      thLblArea: 'मोतिहारी में डिलीवरी क्षेत्र',
      thLblNote: 'थीम आइडिया / केक पर नाम',
      thBtnSendWa: 'व्हाट्सएप पर थीम इंक्वायरी भेजें',
      thBtnCopy: 'इंक्वायरी विवरण कॉपी करें',
      thGalleryTitle: 'चारों थीम कलेक्शन देखें',
      thGallerySub: 'नीचे किसी भी मेडलियन पर क्लिक करें या अपनी पसंदीदा फ़ोटो सीधे मुकेश जी को व्हाट्सएप करें।',
      thRange1: '1 किलो – 3 किलो',
      thRange2: '1 किलो – 2.5 किलो',
      thRange3: '2 किलो – 4 किलो+',
      thRange4: '2 किलो – 5 किलो+',
      thHowTitle: 'कस्टम फ़ोटो व थीम केक कैसे बुक करें',
      thGoBuilder: 'कस्टम केक बिल्डर खोलें',
      thStep1Title: 'फ़ोटो या आइडिया भेजें',
      thStep1Desc: 'ऊपर से इंक्वायरी भेजें, फिर व्हाट्सएप चैट में अपनी परिवार की फ़ोटो या कार्टून डिज़ाइन शेयर करें।',
      thStep2Title: 'होलसेल रेट कन्फर्म करें',
      thStep2Desc: 'शिवानी केक वर्ल्ड के सीधे होलसेल दाम पर फ्लेवर, 100% एगलेस स्पंज और नाम लेखन पक्का करें।',
      thStep3Title: 'मोतिहारी में फ्री डिलीवरी',
      thStep3Desc: 'छतौनी कॉलोनी और पूरे मोतिहारी में बिना किसी अतिरिक्त डिलीवरी शुल्क के ताज़ा केक प्राप्त करें।',
      toastThemeCopied: 'थीम इंक्वायरी कॉपी हो गई! 8521166505 पर भेजें या कॉल करें।'
    }
  };

  let currentLang = 'en';
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'hi' || saved === 'en') currentLang = saved;
  } catch {
    // Ignore storage restriction
  }

  // Shared DOM
  const siteHeader = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navDrawer = document.getElementById('navDrawer');
  const langButtons = document.querySelectorAll('.lang-btn');
  const filterPills = document.querySelectorAll('.filter-pill');
  const cakeCards = document.querySelectorAll('.cake-card');
  const toastEl = document.getElementById('toast');

  // Builder DOM (present on order.html)
  const occasionRadios = document.querySelectorAll('input[name="occasion"]');
  const dietRadios = document.querySelectorAll('input[name="diet"]');
  const flavorSelect = document.getElementById('flavorSelect');
  const weightSelect = document.getElementById('weightSelect');
  const messageInput = document.getElementById('messageInput');
  const customerName = document.getElementById('customerName');
  const deliveryArea = document.getElementById('deliveryArea');

  const previewOccasion = document.getElementById('previewOccasion');
  const previewMessage = document.getElementById('previewMessage');
  const previewWeight = document.getElementById('previewWeight');
  const previewDiet = document.getElementById('previewDiet');
  const summaryFlavor = document.getElementById('summaryFlavor');

  const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');
  const copyOrderBtn = document.getElementById('copyOrderBtn');

  const yearNow = document.getElementById('yearNow');
  if (yearNow) yearNow.textContent = new Date().getFullYear();

  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  if (siteHeader) {
    window.addEventListener('scroll', () => {
      siteHeader.classList.toggle('scrolled', window.scrollY > 18);
    }, { passive: true });
  }

  if (mobileMenuBtn && navDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navDrawer.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navDrawer.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Bilingual Switcher with Persistence Across Pages
  function applyLanguage(lang) {
    currentLang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage restriction
    }

    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    langButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Apply persisted language on load
  applyLanguage(currentLang);

  // Category Filtering (menu.html)
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      const category = pill.dataset.filter;
      cakeCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        if (category === 'all' || categories.includes(category)) {
          card.classList.remove('hidden-card');
          card.classList.add('visible');
        } else {
          card.classList.add('hidden-card');
        }
      });
    });
  });

  // Weight Chip Selection & Cross-Page Redirect to order.html
  cakeCards.forEach((card) => {
    const chips = card.querySelectorAll('.weight-chip');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
      });
    });

    const orderBtn = card.querySelector('.order-cake-btn');
    if (orderBtn) {
      orderBtn.addEventListener('click', () => {
        const cakeName = orderBtn.dataset.cake || '';
        const activeChip = card.querySelector('.weight-chip.active');
        const selectedWeight = activeChip ? activeChip.dataset.weight : '1 Kg';
        const params = new URLSearchParams({ cake: cakeName, weight: selectedWeight });
        window.location.href = `./order.html?${params.toString()}`;
      });
    }
  });

  // Custom Cake Builder (order.html)
  function getSelectedRadio(radios, fallback) {
    for (const r of radios) {
      if (r.checked) return r.value;
    }
    return fallback;
  }

  function updateBuilderPreview() {
    if (!previewOccasion) return;
    const occasion = getSelectedRadio(occasionRadios, 'Birthday Cake');
    const diet = getSelectedRadio(dietRadios, '100% Eggless');
    const flavor = flavorSelect ? flavorSelect.value : 'Dark Chocolate Truffle';
    const weight = weightSelect ? weightSelect.value : '1 Kg';
    const msg = messageInput && messageInput.value.trim() ? messageInput.value.trim() : 'Happy Celebration!';

    previewOccasion.textContent = occasion.toUpperCase();
    if (previewMessage) previewMessage.textContent = msg;
    if (previewWeight) previewWeight.textContent = weight;
    if (previewDiet) previewDiet.textContent = diet;
    if (summaryFlavor) summaryFlavor.textContent = flavor;
  }

  function applyQueryPreselection() {
    if (!flavorSelect) return;
    const params = new URLSearchParams(window.location.search);
    const cakeParam = params.get('cake');
    const weightParam = params.get('weight');
    if (!cakeParam && !weightParam) return;

    const flavorMap = {
      'Royal Black Forest': 'Black Forest',
      'Dark Chocolate Truffle': 'Dark Chocolate Truffle',
      'Blush Rose Anniversary': 'Vanilla Floral',
      'Strawberry Choco Drip': 'Strawberry Cream Drip',
      'Birthday Fruit Fiesta': 'Fresh Pineapple',
      'Grand Golden Celebration': 'Dark Chocolate Truffle'
    };

    if (cakeParam && flavorMap[cakeParam]) {
      flavorSelect.value = flavorMap[cakeParam];
    }

    if (weightParam && weightSelect) {
      for (const opt of weightSelect.options) {
        if (opt.value.startsWith(weightParam)) {
          weightSelect.value = opt.value;
          break;
        }
      }
    }

    if (cakeParam && (cakeParam.includes('Anniversary') || cakeParam.includes('Golden'))) {
      const annRadio = document.querySelector('input[name="occasion"][value="Marriage Anniversary"]');
      if (annRadio) annRadio.checked = true;
      if (messageInput && messageInput.value === 'Happy Birthday!') {
        messageInput.value = 'Happy Anniversary!';
      }
    }

    updateBuilderPreview();
    showToast(TRANSLATIONS[currentLang].toastPreselected);
  }

  if (flavorSelect) {
    [...occasionRadios, ...dietRadios].forEach((r) => r.addEventListener('change', updateBuilderPreview));
    flavorSelect.addEventListener('change', updateBuilderPreview);
    if (weightSelect) weightSelect.addEventListener('change', updateBuilderPreview);
    if (messageInput) messageInput.addEventListener('input', updateBuilderPreview);
    updateBuilderPreview();
    applyQueryPreselection();
  }

  function buildOrderText() {
    const occasion = getSelectedRadio(occasionRadios, 'Birthday Cake');
    const diet = getSelectedRadio(dietRadios, '100% Eggless');
    const flavor = flavorSelect ? flavorSelect.value : 'Dark Chocolate Truffle';
    const weight = weightSelect ? weightSelect.value : '1 Kg';
    const msg = messageInput && messageInput.value.trim() ? messageInput.value.trim() : 'Happy Birthday!';
    const name = customerName && customerName.value.trim() ? customerName.value.trim() : 'Not specified';
    const area = deliveryArea && deliveryArea.value.trim() ? deliveryArea.value.trim() : 'Motihari';

    return [
      'Namaste Mukesh Ji (Shivani Cake World, Motihari)!',
      'I would like to order a fresh cake at Wholesale Rate:',
      `• Occasion: ${occasion}`,
      `• Flavour: ${flavor}`,
      `• Weight: ${weight}`,
      `• Preference: ${diet}`,
      `• Message on Cake: "${msg}"`,
      `• Customer Name: ${name}`,
      `• Delivery Address (Free Home Delivery): ${area}`,
      'Please share the wholesale rate & delivery time.'
    ].join('\n');
  }

  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', () => {
      const text = encodeURIComponent(buildOrderText());
      window.open(`https://wa.me/${PHONE_RAW}?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  }

  if (copyOrderBtn) {
    copyOrderBtn.addEventListener('click', async () => {
      const orderText = buildOrderText();
      try {
        await navigator.clipboard.writeText(orderText);
        showToast(TRANSLATIONS[currentLang].toastCopied);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = orderText;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast(TRANSLATIONS[currentLang].toastCopied);
      }
    });
  }

  // Photo & Theme Cake Showcase (themes.html)
  const themeStageImage = document.getElementById('themeStageImage');
  if (themeStageImage) {
    const THEME_DATA = {
      cartoon: {
        img: './assets/cake-birthday-fruit.jpg',
        alt: 'Kids Cartoon Birthday Celebration Cake at Shivani Cake World Motihari',
        defaultWeight: '1.5 Kg',
        en: {
          title: 'Kids Cartoon & Birthday Themes',
          desc: "Colourful jungle, superhero, princess, and Chhota Bheem themed cream cakes frosted fresh for children's birthdays in Motihari — 100% eggless available at wholesale rates.",
          weight: 'Ideal Weight: 1 Kg – 3 Kg'
        },
        hi: {
          title: 'किड्स कार्टून व बर्थडे थीम केक',
          desc: 'बच्चों के जन्मदिन के लिए जंगल, सुपरहीरो, प्रिंसेस और छोटा भीम थीम के ताज़ा क्रीम केक — मोतिहारी में 100% एगलेस और होलसेल रेट पर।',
          weight: 'उपयुक्त वज़न: 1 किलो – 3 किलो'
        }
      },
      photo: {
        img: './assets/cake-strawberry-drip.jpg',
        alt: 'Edible Photo Print Celebration Cake at Shivani Cake World Motihari',
        defaultWeight: '1 Kg',
        en: {
          title: 'Edible Photo Print Cakes',
          desc: 'Print your favourite family, birthday, or couple photograph cleanly on edible sugar sheet over fresh vanilla, pineapple, or chocolate sponge.',
          weight: 'Ideal Weight: 1 Kg – 2.5 Kg'
        },
        hi: {
          title: 'एडिबल फ़ोटो प्रिंट केक',
          desc: 'वेनिला, पाइनएप्पल या चॉकलेट स्पंज के ऊपर खाने योग्य शुगर शीट पर अपनी परिवार या कपल की साफ़ फ़ोटो प्रिंट करवाएं।',
          weight: 'उपयुक्त वज़न: 1 किलो – 2.5 किलो'
        }
      },
      sagai: {
        img: './assets/hero-cake.jpg',
        alt: 'Sagai and Engagement Celebration Cake at Shivani Cake World Motihari',
        defaultWeight: '2 Kg (Two-Tier)',
        en: {
          title: 'Sagai & Engagement Centerpiece Cakes',
          desc: 'Two-tier floral, ring-ceremony, and chocolate-drip showstoppers customized with couple initials and wedding colours at direct wholesale rates.',
          weight: 'Ideal Weight: 2 Kg – 4 Kg+'
        },
        hi: {
          title: 'सगाई व इंगेजमेंट स्पेशल केक',
          desc: 'रिंग सेरेमनी व सगाई के लिए कपल के नाम व थीम के अनुसार ख़ूबसूरत टू-टियर केक — सीधे होलसेल दाम में।',
          weight: 'उपयुक्त वज़न: 2 किलो – 4 किलो+'
        }
      },
      anniversary: {
        img: './assets/cake-anniversary.jpg',
        alt: 'Multi-Tier Marriage Anniversary Cake at Shivani Cake World Motihari',
        defaultWeight: '2 Kg (Two-Tier)',
        en: {
          title: 'Multi-Tier Anniversary Cakes',
          desc: 'Graceful rose-piped buttercream tiers with edible pearls and gold accents for first, silver, and golden marriage anniversaries in Motihari.',
          weight: 'Ideal Weight: 2 Kg – 5 Kg+'
        },
        hi: {
          title: 'मैरेज एनिवर्सरी मल्टी-टियर केक',
          desc: 'शादी की सालगिरह के लिए बटरक्रीम गुलाब, पर्ल और गोल्ड एक्सेंट से सजा दो या तीन मंज़िला केक।',
          weight: 'उपयुक्त वज़न: 2 किलो – 5 किलो+'
        }
      }
    };

    let activeThemeKey = 'cartoon';
    const themeArchWrap = document.getElementById('themeArchWrap');
    const themeStageTitle = document.getElementById('themeStageTitle');
    const themeStageDesc = document.getElementById('themeStageDesc');
    const themeStageWeight = document.getElementById('themeStageWeight');
    const themeCategoryDisplay = document.getElementById('themeCategoryDisplay');
    const themeWeightSelect = document.getElementById('themeWeightSelect');
    const themeEventDate = document.getElementById('themeEventDate');
    const themeAreaInput = document.getElementById('themeAreaInput');
    const themeNoteInput = document.getElementById('themeNoteInput');
    const themeTabButtons = document.querySelectorAll('.theme-tab-btn');
    const themeMedallions = document.querySelectorAll('.theme-medallion-btn');
    const sendThemeWaBtn = document.getElementById('sendThemeWaBtn');
    const sendThemeWaCardBtn = document.getElementById('sendThemeWaCardBtn');
    const themeLiveStatus = document.getElementById('themeLiveStatus');
    const copyThemeBtn = document.getElementById('copyThemeBtn');

    function syncThemeWaHref() {
      const url = `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(buildThemeInquiryText())}`;
      if (sendThemeWaBtn) sendThemeWaBtn.setAttribute('href', url);
      if (sendThemeWaCardBtn) sendThemeWaCardBtn.setAttribute('href', url);
    }

    function renderActiveTheme(syncWeight) {
      const data = THEME_DATA[activeThemeKey] || THEME_DATA.cartoon;
      const copy = data[currentLang] || data.en;

      if (themeArchWrap) {
        themeArchWrap.classList.add('is-swapping');
        setTimeout(() => {
          themeStageImage.src = data.img;
          themeStageImage.alt = data.alt;
          themeArchWrap.classList.remove('is-swapping');
        }, 120);
      } else {
        themeStageImage.src = data.img;
        themeStageImage.alt = data.alt;
      }

      if (themeStageTitle) themeStageTitle.textContent = copy.title;
      if (themeStageDesc) themeStageDesc.textContent = copy.desc;
      if (themeStageWeight) themeStageWeight.textContent = copy.weight;
      if (themeCategoryDisplay) themeCategoryDisplay.value = activeThemeKey;
      if (syncWeight && themeWeightSelect) themeWeightSelect.value = data.defaultWeight;

      themeTabButtons.forEach((btn) => {
        const isActive = btn.dataset.theme === activeThemeKey;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      themeMedallions.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.themeCard === activeThemeKey);
      });

      syncThemeWaHref();
    }

    themeTabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeThemeKey = btn.dataset.theme || 'cartoon';
        renderActiveTheme(true);
      });
    });

    themeMedallions.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeThemeKey = btn.dataset.themeCard || 'cartoon';
        renderActiveTheme(true);
        const stageEl = document.getElementById('themeStage');
        if (stageEl) stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    if (themeCategoryDisplay) {
      themeCategoryDisplay.addEventListener('change', () => {
        activeThemeKey = themeCategoryDisplay.value || 'cartoon';
        renderActiveTheme(true);
      });
    }

    [themeWeightSelect, themeEventDate, themeAreaInput, themeNoteInput].forEach((el) => {
      if (el) {
        el.addEventListener('input', syncThemeWaHref);
        el.addEventListener('change', syncThemeWaHref);
      }
    });

    langButtons.forEach((btn) => {
      btn.addEventListener('click', () => renderActiveTheme(false));
    });

    function buildThemeInquiryText() {
      const data = THEME_DATA[activeThemeKey] || THEME_DATA.cartoon;
      const weight = themeWeightSelect ? themeWeightSelect.value : '1.5 Kg';
      const eventDate = themeEventDate && themeEventDate.value ? themeEventDate.value : 'Flexible / Discuss on WhatsApp';
      const area = themeAreaInput && themeAreaInput.value.trim() ? themeAreaInput.value.trim() : 'Motihari';
      const note = themeNoteInput && themeNoteInput.value.trim() ? themeNoteInput.value.trim() : 'Will share reference photo/details here';

      return [
        'Namaste Mukesh Ji (Shivani Cake World, Motihari)!',
        'I would like a Wholesale Rate quote for a Custom Photo / Theme Cake:',
        `• Theme Category: ${data.en.title}`,
        `• Approximate Weight: ${weight}`,
        `• Event Date: ${eventDate}`,
        `• Delivery Area (Free Home Delivery): ${area}`,
        `• Theme Idea / Name: ${note}`,
        '• Eggless Preference: Please share options & price.'
      ].join('\n');
    }

    function notifyWhatsAppLaunch() {
      syncThemeWaHref();
      if (themeLiveStatus) {
        themeLiveStatus.textContent = currentLang === 'hi'
          ? 'व्हाट्सएप इंक्वायरी तैयार है (मुकेश जी: 8521166505)'
          : 'WhatsApp inquiry ready for Mukesh Ji (8521166505)';
      }
      showToast(currentLang === 'hi' ? 'व्हाट्सएप इंक्वायरी खुल रही है...' : 'Opening WhatsApp inquiry for Mukesh Ji...');
    }

    if (sendThemeWaBtn) sendThemeWaBtn.addEventListener('click', notifyWhatsAppLaunch);
    if (sendThemeWaCardBtn) sendThemeWaCardBtn.addEventListener('click', notifyWhatsAppLaunch);

    if (copyThemeBtn) {
      copyThemeBtn.addEventListener('click', async () => {
        const summary = buildThemeInquiryText();
        try {
          await navigator.clipboard.writeText(summary);
          showToast(TRANSLATIONS[currentLang].toastThemeCopied);
        } catch {
          const ta = document.createElement('textarea');
          ta.value = summary;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
          showToast(TRANSLATIONS[currentLang].toastThemeCopied);
        }
      });
    }

    renderActiveTheme(false);
  }

  // Smooth Scroll Reveals
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();
