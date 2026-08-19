/**
 * Padmapuram Village Portal - JavaScript Interactivity
 * Supporting English & Telugu language switching, dynamic photo gallery,
 * local photo submission modal, lightboxes, and smooth animations.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Current language state ('en' or 'te')
  let currentLang = localStorage.getItem('padmapuram_lang') || 'en';

  // Comprehensive Bi-lingual Dictionary
  const translations = {
    en: {
      announcementBadge: `<i class="fas fa-bullhorn"></i> Announcement`,
      announcementText: "Welcome to Padmapuram Village Portal! Sri Rama Navami & Sports Festival celebrations announced | Grama Sabha Friday 10 AM.",
      langLabel: "తెలుగు",
      brandTitle: "PADMAPURAM",
      brandSubtitle: "VELIGANDLA MANDAL • PRAKASAM DT",
      navHome: "Home",
      navAbout: "About Village",
      navAgri: "Agriculture",
      navLandmarks: "Landmarks",
      navGallery: "Photo Gallery",
      navPanchayat: "Gram Panchayat",
      navContact: `<i class="fas fa-phone-alt"></i> Helplines`,
      heroBadge: "Veligandla Mandal • Prakasam District • Andhra Pradesh",
      heroTitle: "Welcome to <span>Padmapuram</span> Village",
      heroSubtitle: "A peaceful rural paradise of fertile agricultural fields, sacred Sri Rama temple culture, and vibrant youth sports in Veligandla Mandal.",
      btnExplore: "Explore Village",
      btnGallery: `<i class="fas fa-images"></i> View Photo Gallery`,
      statPop: "Estimated Population",
      statPin: "Postal PIN Code",
      statDeityTitle: "Sri Rama",
      statDeity: "Village Deity Shrine",
      statMandal: "Sub-District Mandal",
      aboutBadge: "VILLAGE OVERVIEW",
      aboutTitle: "Heart of Veligandla Mandal Heritage",
      aboutDesc1: "Padmapuram is a scenic village locality in the Veligandla Mandal of Prakasam district, Andhra Pradesh (PIN 523224). Surrounded by rolling hills, palm groves, and rich paddy fields, the village represents the finest traditions of rural Andhra life.",
      aboutDesc2: "Known for its dedicated agrarian community, sacred Sri Rama temple, active youth sports teams, and warm hospitality, Padmapuram is a model village committed to sustainable farming and village development.",
      aboutHighlight1: `<strong>Sri Rama Temple:</strong> Iconic village shrine & spiritual center.`,
      aboutHighlight2: `<strong>Active Youth Club:</strong> Championship winning village sports & cricket team.`,
      aboutHighlight3: `<strong>Rich Agriculture:</strong> Rice paddy, chilly, and groundnut fields.`,
      aboutHighlight4: `<strong>Community Unity:</strong> Harmonious rural atmosphere & cultural pride.`,
      agriBadge: "RURAL ECONOMY",
      agriTitle: "Agriculture & Water Resources",
      agriSubtitle: "Farming is the lifeline of Padmapuram village, sustaining generations through fertile soil and traditional wisdom.",
      agriCard1Title: "Paddy & Grain Cultivation",
      agriCard1Desc: "Lush green rice paddy crop fields harvested seasonally using traditional and modern agricultural practices.",
      agriCard2Title: "Chilly & Pulses Crops",
      agriCard2Desc: "Famous Prakasam district red chilly cultivation along with black gram, green gram, and sesame crops.",
      agriCard3Title: "Village Cheruvu Lake",
      agriCard3Desc: "The local water tank (Cheruvu) collects seasonal monsoon rainwater, enriching groundwater levels and irrigation canals.",
      agriCard4Title: "Dairy Farming & Livestock",
      agriCard4Desc: "Active dairy farming supplying fresh milk, ghee, and organic fertilizers to local mandal milk cooperatives.",
      landmarksBadge: "LOCAL HERITAGE",
      landmarksTitle: "Padmapuram Landmarks & Youth",
      landmarksSubtitle: "Explore key administrative, spiritual, and youth centers in Padmapuram village.",
      swipeHintLandmarks: `<i class="fas fa-arrows-left-right"></i> Swipe left / right to view landmarks &rarr;`,
      lm1Tag: "SPIRITUAL SHRINE & LOGO",
      lm1Title: "Padmapuram Sri Rama Temple",
      lm1Desc: "The sacred Sri Rama Temple featuring colorful gopuram statues of Lord Rama, Sita Devi, Lakshmana, and Hanuman. Serves as the official logo and spiritual heart of Padmapuram.",
      lm2Tag: "YOUTH & SPORTS CHAMPIONS",
      lm2Title: "Padmapuram Youth Sports Club",
      lm2Desc: "The energetic youth and sports team of Padmapuram village celebrating their tournament victory with the championship trophy in Hussain Puram / Veligandla mandal.",
      lm3Tag: "CIVIC & EDUCATION",
      lm3Title: "Gram Panchayat & School",
      lm3Desc: "The central civic hub housing the Panchayat Bhavan and Government Primary School, nurturing young minds and providing administrative services.",
      galleryBadge: "VILLAGE ALBUM",
      galleryTitle: "Photos of Padmapuram Village",
      gallerySubtitle: "Authentic visual highlights of life, sacred temple, youth sports, farming, and landscapes in Veligandla Mandal.",
      tabAll: "All Photos",
      tabLandmarks: "Sri Rama Temple",
      tabSports: "Youth & Sports",
      tabLandscape: "Landscapes",
      tabFarming: "Farming",
      btnUploadPhoto: `<i class="fas fa-camera"></i> + Submit Village Photo`,
      swipeHintGallery: `<i class="fas fa-arrows-left-right"></i> Swipe left / right to view photos &rarr;`,
      gCatTemple: "Sri Rama Temple",
      gTitleTemple: "Padmapuram Sri Rama Temple Devasthanam",
      gCatSports: "Youth & Sports",
      gTitleSports: "Padmapuram Sports Team Trophy Winners",
      gCatLandscape: "Landscapes",
      gTitleLandscape: "Padmapuram Morning Village View",
      gCatFarming: "Farming",
      gTitleFarming: "Farmers Planting Paddy Crop",
      gCatPanchayat: "Landmarks",
      gTitlePanchayat: "Gram Panchayat & Primary School",
      gCatLake: "Landscapes",
      gTitleLake: "Padmapuram Lotus Pond at Sunset",
      panchayatBadge: "ADMINISTRATION",
      panchayatTitle: "Gram Panchayat & Community Services",
      panchayatDesc: "The Gram Panchayat of Padmapuram is dedicated to civic amenities, infrastructure, sanitation, youth development, and farmer welfare in Veligandla Mandal.",
      service1: `<strong>Clean Drinking Water:</strong> R.O. Water Plant & overhead tank pipeline delivery.`,
      service2: `<strong>Youth Sports Promotion:</strong> Village playground upkeep & tournament support.`,
      service3: `<strong>Rythu Bharosa & Pensions:</strong> Agricultural subsidies & door-step pension disbursal.`,
      service4: `<strong>CC Roads & Sanitation:</strong> Well-maintained cement roads and daily waste management.`,
      newsFeedHeader: `<i class="fas fa-newspaper" style="color: var(--accent-saffron);"></i> Village News & Notices`,
      newsDate1: "SPECIAL EVENT",
      newsTitle1: "Cricket Tournament Victory Celebration",
      newsDesc1: "Padmapuram Youth Club felicitated at Panchayat Bhavan for winning the mandal level trophy!",
      newsDate2: "SRI RAMA NAVAMI",
      newsTitle2: "Temple Festivities Schedule",
      newsDesc2: "Sri Rama Navami Kalyanotsavam at Padmapuram Sri Rama Temple. All devotees invited for Annadanam.",
      newsDate3: "AGRICULTURE ADVISORY",
      newsTitle3: "Seasonal Crop Guidance",
      newsDesc3: "Mandal Agricultural Officer issuing guidance for kharif paddy sowing and soil testing.",
      locationBadge: "CONNECTIVITY",
      locationTitle: "How to Reach Padmapuram",
      locationSubtitle: "Padmapuram is conveniently connected by road to Veligandla mandal headquarters and Kanigiri town.",
      travelCardTitle: `<i class="fas fa-route" style="color: var(--primary-emerald);"></i> Travel Directions & Distance`,
      routeBadge1: "FROM VELIGANDLA",
      routeText1: `<strong>Distance: 3 - 4 km</strong> (10 mins via Mandal main road by Auto / Bike).`,
      routeBadge2: "FROM KANIGIRI",
      routeText2: `<strong>Distance: ~25 km</strong> (APS RTC buses run frequently to Veligandla).`,
      routeBadge3: "FROM ONGOLE",
      routeText3: `<strong>Distance: ~85 km</strong> (District HQ with major Railway Station & NH-16).`,
      routeBadge4: "NEAREST RAILWAY",
      routeText4: `<strong>Markapur Road (MRK) / Donakonda</strong> (~55 km distance).`,
      mapBadge: `<i class="fas fa-map-marked-alt"></i> VILLAGE LOCATION`,
      mapTitle: "Padmapuram Village",
      mapAddress: "Veligandla Mandal, Prakasam District, Andhra Pradesh 523224",
      mapGps: `<strong>GPS Coordinates:</strong> 15.345° N, 79.432° E`,
      mapRouteNote: "Well connected via Veligandla-Kanigiri regional road network.",
      contactBadge: "HELP & INQUIRIES",
      contactTitle: "Village Directory & Contact Us",
      contactSubtitle: "Reach out to the Gram Panchayat representatives or submit your queries below.",
      helplinesTitle: `<i class="fas fa-phone-square-alt" style="color: var(--accent-saffron);"></i> Important Helplines`,
      hpSec: `<strong>Gram Panchayat Secretary:</strong>`,
      hpHealth: `<strong>Village ANM / Health Worker:</strong>`,
      hpHealthDesc: "108 / 104 Emergency Assistance",
      hpElec: `<strong>Electricity Helpline (APSPDCL):</strong>`,
      hpElecDesc: "1912 Toll Free",
      hpAddr: `<strong>Panchayat Office Address:</strong>`,
      hpAddrDesc: "Gram Panchayat Bhavan, Padmapuram, Veligandla Mandal, Prakasam Dt, AP 523224",
      formTitle: "Send a Message",
      labelName: "Your Name",
      labelPhone: "Phone Number",
      labelMsg: "Message / Inquiry",
      phName: "Enter your full name",
      phPhone: "Enter your mobile number",
      phMsg: "Type your message for Padmapuram Gram Panchayat...",
      submitBtn: "Send Message to Panchayat",
      toastSuccess: "Thank you! Your message has been sent to Padmapuram Village Panchayat.",
      photoSubmitSuccess: "Photo submitted successfully! It is now shared in the gallery and visible to all visitors.",
      modalUploadTitle: `<i class="fas fa-camera" style="color: var(--accent-saffron);"></i> Submit Village Photo`,
      modalUploadDesc: "Upload your photos of Padmapuram village, Sri Rama temple, sports, or cultural events. Submitted photos will be featured in the community gallery for all visitors.",
      labelPhotoTitle: "Photo Caption / Title",
      phPhotoTitle: "e.g., Sri Rama Temple festival in Padmapuram",
      labelPhotoCat: "Category",
      catOption1: "Sri Rama Temple",
      catOption2: "Youth & Sports",
      catOption3: "Landscapes & Cheruvu",
      catOption4: "Farming & Fields",
      labelPhotoFile: "Select Image File",
      btnSubmitUpload: "Upload to Gallery",
      footerTitle: `<img src="assets/images/padmapuram_logo.png" alt="Padmapuram Logo" style="width: 34px; height: 34px; border-radius: 50%; object-fit: cover;"> PADMAPURAM VILLAGE`,
      footerDesc: "Official community web portal of Padmapuram locality in Veligandla Mandal, Prakasam District, Andhra Pradesh (PIN 523224).",
      footerCol2Title: "Quick Links",
      fLinkHome: "Home",
      fLinkAbout: "About Padmapuram",
      fLinkTemple: "Sri Rama Temple",
      fLinkGallery: "Photo Gallery",
      fLinkPanchayat: "Gram Panchayat",
      footerCol3Title: "Location Details",
      footerLocationDetails: `<strong>Village:</strong> Padmapuram<br><strong>Mandal:</strong> Veligandla<br><strong>District:</strong> Prakasam<br><strong>State:</strong> Andhra Pradesh<br><strong>PIN Code:</strong> 523224`,
      footerCopyright: "&copy; 2026 Padmapuram Village Community Portal. All rights reserved.",
      footerCredit: `<i class="fas fa-code"></i> Created by <strong>Smarttopia Edutech Pvt Ltd</strong>`
    },
    te: {
      announcementBadge: `<i class="fas fa-bullhorn"></i> ప్రకటన`,
      announcementText: "పద్మాపురం గ్రామ పోర్టల్‌కు స్వాగతం! శ్రీరామ నవమి & క్రీడా ఉత్సవాల ప్రకటన | గ్రామ సభ శుక్రవారం ఉదయం 10 గంటలకు.",
      langLabel: "English",
      brandTitle: "పద్మాపురం",
      brandSubtitle: "వెలిగండ్ల మండలం • ప్రకాశం జిల్లా",
      navHome: "ముఖ్య పుట",
      navAbout: "మా గ్రామం గురించి",
      navAgri: "వ్యవసాయం",
      navLandmarks: "ప్రసిద్ధ ప్రాంతాలు",
      navGallery: "ఫోటో గ్యాలరీ",
      navPanchayat: "గ్రామ పంచాయతీ",
      navContact: `<i class="fas fa-phone-alt"></i> సంప్రదించండి`,
      heroBadge: "వెలిగండ్ల మండలం • ప్రకాశం జిల్లా • ఆంధ్రప్రదేశ్",
      heroTitle: "పద్మాపురం గ్రామానికి <span>స్వాగతం</span>",
      heroSubtitle: "వెలిగండ్ల మండలంలోని పచ్చని పొలాలు, పవిత్ర శ్రీరామ ఆలయ సంస్కృతి, మరియు యూత్ క్రీడలు కలిగిన అందమైన గ్రామం.",
      btnExplore: "గ్రామాన్ని దర్శించండి",
      btnGallery: `<i class="fas fa-images"></i> ఫోటో గ్యాలరీ చూడండి`,
      statPop: "సుమారు జనాభా",
      statPin: "పిన్ కోడ్ (PIN)",
      statDeityTitle: "శ్రీరాముడు",
      statDeity: "గ్రామ దేవుడు ఆలయం",
      statMandal: "మండల కేంద్ర పరిధి",
      aboutBadge: "గ్రామ సమాచారం",
      aboutTitle: "వెలిగండ్ల మండలంలో పద్మాపురం విశిష్టత",
      aboutDesc1: "ప్రకాశం జిల్లా వెలిగండ్ల మండల పరిధిలో ఉన్న పద్మాపురం (పిన్: 523224) ఒక ప్రశాంతమైన మరియు రమణీయమైన గ్రామం. పచ్చని వరి పొలాలు, తాటి తోటలు, చెరువులతో ఈ ఊరు నిండి ఉంది.",
      aboutDesc2: "వ్యవసాయం ప్రధాన ఆధారంగా ఉన్న మన గ్రామంలో శ్రీరామ ఆలయం, ఉత్సాహవంతమైన యూత్ స్పోర్ట్స్ టీమ్స్, పండుగలు ఘనంగా జరుగుతాయి.",
      aboutHighlight1: `<strong>శ్రీరామ ఆలయం:</strong> గ్రామ ప్రధాన దైవిక కేంద్రం & ఆధ్యాత్మిక ప్రాశస్త్యం.`,
      aboutHighlight2: `<strong>యూత్ స్పోర్ట్స్ క్లబ్:</strong> ఛాంపియన్‌షిప్ గెలిచిన గ్రామ క్రికెట్ & క్రీడా జట్టు.`,
      aboutHighlight3: `<strong>సమృద్ధిగా వ్యవసాయం:</strong> వరి, మిరప, శనగ మరియు పత్తి పంటలు.`,
      aboutHighlight4: `<strong>ఐక్యత & సంస్కృతి:</strong> సామరస్యపూర్వక గ్రామీణ వాతావరణం.`,
      agriBadge: "గ్రామీణ ఆర్థికం",
      agriTitle: "వ్యవసాయం & నీటి వనరులు",
      agriSubtitle: "రైతు జీవితం పద్మాపురం జీవనాడి. సారవంతమైన నేలలు, సంప్రదాయ వ్యవసాయ జ్ఞానంతో మా ఊరు విరాజిల్లుతోంది.",
      agriCard1Title: "వరి & ధాన్యాల సాగు",
      agriCard1Desc: "ఆధునిక మరియు సాంప్రదాయ పద్ధతుల ద్వారా ఏటా పండించే పచ్చని వరి పంట పొలాలు.",
      agriCard2Title: "మిరప & పప్పుధాన్యాల పంటలు",
      agriCard2Desc: "ప్రకాశం జిల్లా ప్రసిద్ధ ఎర్ర మిరప, మినుములు, పెసలు మరియు నువ్వుల సాగు.",
      agriCard3Title: "గ్రామ చెరువు & నీటి వనరులు",
      agriCard3Desc: "వర్షపు నీటిని నిల్వ చేసే గ్రామ చెరువు, భూగర్భ జలాలను పెంపొందిస్తూ సాగునీటిని అందిస్తుంది.",
      agriCard4Title: "పాడి పరిశ్రమ & పశుపోషణ",
      agriCard4Desc: "పాలు, నెయ్యి మరియు సేంద్రీయ ఎరువులను అందించే పాడి పరిశ్రమ.",
      landmarksBadge: "స్థానిక సంస్కృతి",
      landmarksTitle: "పద్మాపురం ముఖ్య ప్రాంతాలు & యువత",
      landmarksSubtitle: "మా గ్రామంలోని ఆధ్యాత్మిక, పరిపాలనా మరియు క్రీడా కేంద్రాలు.",
      swipeHintLandmarks: `<i class="fas fa-arrows-left-right"></i> ప్రదేశాలను చూడటానికి ఎడమ / కుడికి స్వైప్ చేయండి &rarr;`,
      lm1Tag: "ఆధ్యాత్మిక దేవాలయం",
      lm1Title: "పద్మాపురం శ్రీరామ ఆలయం",
      lm1Desc: "శ్రీరాముడు, సీతాదేవి, లక్ష్మణుడు, హనుమంతుల విగ్రహాలతో అలరారే పద్మాపురం శ్రీరామ దేవాలయం.",
      lm2Tag: "యూత్ & క్రీడా ఛాంపియన్స్",
      lm2Title: "పద్మాపురం యూత్ స్పోర్ట్స్ క్లబ్",
      lm2Desc: "మండల స్థాయి క్రికెట్ టోర్నమెంట్‌లో విజయం సాధించిన పద్మాపురం యూత్ స్పోర్ట్స్ టీమ్.",
      lm3Tag: "పరిపాలన & విద్య",
      lm3Title: "గ్రామ పంచాయతీ & పాఠశాల",
      lm3Desc: "గ్రామ పంచాయతీ భవనం మరియు ప్రభుత్వ ప్రాథమిక పాఠశాల.",
      galleryBadge: "గ్రామ ఆల్బమ్",
      galleryTitle: "పద్మాపురం గ్రామ ఫోటోలు",
      gallerySubtitle: "పద్మాపురం గ్రామం, శ్రీరామ ఆలయం, క్రీడలు, వ్యవసాయం మరియు రమణీయ దృశ్యాల ఫోటోలు.",
      tabAll: "అన్ని ఫోటోలు",
      tabLandmarks: "శ్రీరామ ఆలయం",
      tabSports: "యూత్ & క్రీడలు",
      tabLandscape: "ప్రకృతి దృశ్యాలు",
      tabFarming: "వ్యవసాయం",
      btnUploadPhoto: `<i class="fas fa-camera"></i> + ఫోటో సమర్పించండి`,
      swipeHintGallery: `<i class="fas fa-arrows-left-right"></i> ఫోటోలను చూడటానికి ఎడమ / కుడికి స్వైప్ చేయండి &rarr;`,
      gCatTemple: "శ్రీరామ ఆలయం",
      gTitleTemple: "పద్మాపురం శ్రీరామ దేవస్థానం",
      gCatSports: "యూత్ & క్రీడలు",
      gTitleSports: "పద్మాపురం స్పోర్ట్స్ టీమ్ విజేతలు",
      gCatLandscape: "ప్రకృతి దృశ్యాలు",
      gTitleLandscape: "పద్మాపురం ఉదయపు గ్రామ దృశ్యం",
      gCatFarming: "వ్యవసాయం",
      gTitleFarming: "వరి నాట్లు వేస్తున్న రైతులు",
      gCatPanchayat: "ప్రసిద్ధ ప్రాంతాలు",
      gTitlePanchayat: "గ్రామ పంచాయతీ & ప్రాథమిక పాఠశాల",
      gCatLake: "ప్రకృతి దృశ్యాలు",
      gTitleLake: "పద్మాపురం చెరువు సాయంత్రపు దృశ్యం",
      panchayatBadge: "పరిపాలన",
      panchayatTitle: "గ్రామ పంచాయతీ & సేవలు",
      panchayatDesc: "పద్మాపురం గ్రామ పంచాయతీ తాగునీరు, సీసీ రోడ్లు, పారిశుధ్యం, రైతు సంక్షేమం మరియు గ్రామాభివృద్ధికి కట్టుబడి ఉంది.",
      service1: `<strong>రక్షిత మంచి నీరు:</strong> ఆర్‌.ఓ ప్లాంట్ మరియు పైప్‌లైన్ ద్వారా రక్షిత మంచినీటి సరఫరా.`,
      service2: `<strong>యువజన క్రీడల ప్రోత్సాహం:</strong> గ్రామ ఆట స్థలం నిర్వహణ మరియు టోర్నమెంట్లకు మద్దతు.`,
      service3: `<strong>రైతు భరోసా & పెన్షన్లు:</strong> వ్యవసాయ సబ్సిడీలు మరియు ఇంటింటికీ పెన్షన్ల పంపిణీ.`,
      service4: `<strong>సిమెంట్ రోడ్లు & పారిశుధ్యం:</strong> పరిశుభ్రమైన సీసీ రోడ్లు మరియు వ్యర్థాల నిర్వహణ.`,
      newsFeedHeader: `<i class="fas fa-newspaper" style="color: var(--accent-saffron);"></i> గ్రామ వార్తలు & ప్రకటనలు`,
      newsDate1: "ప్రత్యేక వేడుక",
      newsTitle1: "క్రికెట్ టోర్నమెంట్ విజయ ఉత్సవం",
      newsDesc1: "మండల స్థాయి ట్రోఫీ గెలిచిన పద్మాపురం యూత్ క్లబ్‌కు పంచాయతీ భవనంలో సన్మానం!",
      newsDate2: "శ్రీరామ నవమి",
      newsTitle2: "ఆలయ ఉత్సవాల వివరాలు",
      newsDesc2: "పద్మాపురం శ్రీరామ ఆలయంలో ఉత్సవాలు మరియు కళ్యాణోత్సవం. భక్తులందరికీ అన్నదానం.",
      newsDate3: "వ్యవసాయ సలహాలు",
      newsTitle3: "ఖరీఫ్ పంటల సలహాలు",
      newsDesc3: "వరి విత్తనాలు మరియు నేల పరీక్షల గురించి వ్యవసాయ అధికారి సలహాలు.",
      locationBadge: "రవాణా & మార్గాలు",
      locationTitle: "పద్మాపురం ఎలా చేరుకోవాలి",
      locationSubtitle: "వెలిగండ్ల మండల కేంద్రం మరియు కనిగిరి పట్టణానికి రవాణా సౌకర్యం ఉంది.",
      travelCardTitle: `<i class="fas fa-route" style="color: var(--primary-emerald);"></i> ప్రయాణ వివరాలు & దూరం`,
      routeBadge1: "వెలిగండ్ల నుండి",
      routeText1: `<strong>దూరం: 3 - 4 కి.మీ</strong> (ఆటో / బైక్ ద్వారా 10 నిమిషాలు).`,
      routeBadge2: "కనిగిరి నుండి",
      routeText2: `<strong>దూరం: సుమారు 25 కి.మీ</strong> (ఆర్టీసీ బస్సు సౌకర్యం ఉంది).`,
      routeBadge3: "ఒంగోలు నుండి",
      routeText3: `<strong>దూరం: సుమారు 85 కి.మీ</strong> (జిల్లా కేంద్రం మరియు రైల్వే స్టేషన్).`,
      routeBadge4: "సమీప రైల్వే స్టేషన్",
      routeText4: `<strong>మార్కాపురం రోడ్ / దొనకొండ</strong> (సుమారు 55 కి.మీ).`,
      mapBadge: `<i class="fas fa-map-marked-alt"></i> గ్రామ ప్రాంతం`,
      mapTitle: "పద్మాపురం గ్రామం",
      mapAddress: "వెలిగండ్ల మండలం, ప్రకాశం జిల్లా, ఆంధ్రప్రదేశ్ 523224",
      mapGps: `<strong>GPS అక్షాంశాలు:</strong> 15.345° N, 79.432° E`,
      mapRouteNote: "వెలిగండ్ల-కనిగిరి ప్రధాన రహదారి ద్వారా అనుసంధానించబడింది.",
      contactBadge: "సహాయం & సంప్రదింపులు",
      contactTitle: "గ్రామ సమాచారం & సంప్రదించండి",
      contactSubtitle: "గ్రామ పంచాయతీ అధికారులను సంప్రదించండి లేదా మీ సందేశాన్ని పంపండి.",
      helplinesTitle: `<i class="fas fa-phone-square-alt" style="color: var(--accent-saffron);"></i> ముఖ్యాంశాలు & హెల్ప్‌లైన్లు`,
      hpSec: `<strong>గ్రామ పంచాయతీ కార్యదర్శి:</strong>`,
      hpHealth: `<strong>గ్రామ ANM / ఆరోగ్య కార్యకర్త:</strong>`,
      hpHealthDesc: "108 / 104 అత్యవసర సహాయం",
      hpElec: `<strong>విద్యుత్ శాఖ హెల్ప్‌లైన్:</strong>`,
      hpElecDesc: "1912 ఉచిత నంబర్",
      hpAddr: `<strong>పంచాయతీ కార్యాలయ చిరునామా:</strong>`,
      hpAddrDesc: "గ్రామ పంచాయతీ భవనం, పద్మాపురం, వెలిగండ్ల మండలం, ప్రకాశం జిల్లా, పిన్ 523224",
      formTitle: "సందేశం పంపండి",
      labelName: "మీ పేరు",
      labelPhone: "ఫోన్ నంబర్",
      labelMsg: "సందేశం / సమాచారం",
      phName: "మీ పూర్తి పేరు నమోదు చేయండి",
      phPhone: "మీ మొబైల్ నంబర్ నమోదు చేయండి",
      phMsg: "పద్మాపురం గ్రామ పంచాయతీకి మీ సందేశాన్ని టైప్ చేయండి...",
      submitBtn: "పంచాయతీకి సందేశం పంపండి",
      toastSuccess: "ధన్యవాదాలు! మీ సందేశం పద్మాపురం గ్రామ పంచాయతీకి చేరింది.",
      photoSubmitSuccess: "ఫోటో విజయవంతంగా సమర్పించబడింది! గ్యాలరీలో చేర్చబడింది మరియు అందరికీ కనిపిస్తుంది.",
      modalUploadTitle: `<i class="fas fa-camera" style="color: var(--accent-saffron);"></i> గ్రామ ఫోటో సమర్పించండి`,
      modalUploadDesc: "పద్మాపురం గ్రామం, శ్రీరామ ఆలయం, క్రీడలు లేదా ఉత్సవాల ఫోటోలను అప్‌లోడ్ చేయండి. మీ ఫోటోలు అందరికీ కనిపిస్తాయి.",
      labelPhotoTitle: "ఫోటో శీర్షిక / పేరు",
      phPhotoTitle: "ఉదా: పద్మాపురం శ్రీరామ నవమి వేడుకలు",
      labelPhotoCat: "వర్గం",
      catOption1: "శ్రీరామ ఆలయం",
      catOption2: "యూత్ & క్రీడలు",
      catOption3: "ప్రకృతి & చెరువు",
      catOption4: "వ్యవసాయం & పొలాలు",
      labelPhotoFile: "ఫోటో ఎంచుకోండి",
      btnSubmitUpload: "గ్యాలరీలో చేర్చండి",
      footerTitle: `<img src="assets/images/padmapuram_logo.png" alt="Padmapuram Logo" style="width: 34px; height: 34px; border-radius: 50%; object-fit: cover;"> పద్మాపురం గ్రామం`,
      footerDesc: "ప్రకాశం జిల్లా వెలిగండ్ల మండలంలోని పద్మాపురం గ్రామ అధికారిక పోర్టల్ (పిన్: 523224).",
      footerCol2Title: "త్వరిత లింకులు",
      fLinkHome: "ముఖ్య పుట",
      fLinkAbout: "పద్మాపురం గురించి",
      fLinkTemple: "శ్రీరామ ఆలయం",
      fLinkGallery: "ఫోటో గ్యాలరీ",
      fLinkPanchayat: "గ్రామ పంచాయతీ",
      footerCol3Title: "ప్రాంత వివరాలు",
      footerLocationDetails: `<strong>గ్రామం:</strong> పద్మాపురం<br><strong>మండలం:</strong> వెలిగండ్ల<br><strong>జిల్లా:</strong> ప్రకాశం<br><strong>రాష్ట్రం:</strong> ఆంధ్రప్రదేశ్<br><strong>పిన్ కోడ్:</strong> 523224`,
      footerCopyright: "&copy; 2026 పద్మాపురం గ్రామ కమ్యూనిటీ పోర్టల్. సర్వ హక్కులూ ప్రత్యేకించబడినవి.",
      footerCredit: `<i class="fas fa-code"></i> <strong>రూపకల్పన: స్మార్ట్‌టోపియా ఎడ్యుటెక్ ప్రైవేట్ లిమిటెడ్</strong>`
    }
  };

  // Language Switcher Functionality
  const langToggleBtn = document.getElementById('langToggleBtn');
  const langLabel = document.getElementById('langLabel');

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'te' : 'en';
      localStorage.setItem('padmapuram_lang', currentLang);
      applyLanguage(currentLang);
    });
  }

  function applyLanguage(lang) {
    if (langLabel) {
      langLabel.textContent = lang === 'en' ? 'తెలుగు' : 'English';
    }
    const elements = document.querySelectorAll('[data-lang-key]');
    elements.forEach(el => {
      const key = el.getAttribute('data-lang-key');
      if (translations[lang] && translations[lang][key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = translations[lang][key];
        } else {
          el.innerHTML = translations[lang][key];
        }
      }
    });

    // Update community photo category labels if present
    document.querySelectorAll('.community-photo').forEach(item => {
      const catKey = item.getAttribute('data-category');
      const catEl = item.querySelector('.gallery-cat');
      if (catEl && catKey && categoryNames[lang] && categoryNames[lang][catKey]) {
        catEl.textContent = categoryNames[lang][catKey];
      }
    });
  }

  // Initial language application if saved as 'te'
  if (currentLang === 'te') {
    applyLanguage('te');
  }

  // Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });

    // Close menu when clicking nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // Dynamic Category Names Dictionary
  const categoryNames = {
    en: {
      landmarks: "Sri Rama Temple",
      sports: "Youth & Sports",
      landscape: "Landscapes",
      farming: "Farming"
    },
    te: {
      landmarks: "శ్రీరామ ఆలయం",
      sports: "యూత్ & క్రీడలు",
      landscape: "ప్రకృతి దృశ్యాలు",
      farming: "వ్యవసాయం"
    }
  };

  // Gallery Filter Functionality (Supports dynamically added photos)
  const tabBtns = document.querySelectorAll('.tab-btn');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');
      const allGalleryItems = document.querySelectorAll('.gallery-item');

      allGalleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          item.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox Modal Viewer with Event Delegation
  const galleryGrid = document.getElementById('galleryGrid');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  if (galleryGrid && lightboxModal) {
    galleryGrid.addEventListener('click', (e) => {
      const item = e.target.closest('.gallery-item');
      if (!item) return;

      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-title');
      if (img && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxCaption.textContent = title ? title.textContent : 'Padmapuram Village Photo';
        lightboxModal.classList.add('active');
      }
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
      });
    }

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });
  }

  // Helper function to escape HTML special characters
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Helper function to create DOM element for a community photo
  function createGalleryItemElement(photo) {
    const item = document.createElement('div');
    item.className = 'gallery-item community-photo';
    item.setAttribute('data-category', photo.category || 'landscape');
    if (photo.id) item.setAttribute('data-id', photo.id);

    const catLabel = (categoryNames[currentLang] && categoryNames[currentLang][photo.category])
      || (categoryNames['en'][photo.category])
      || photo.category;

    item.innerHTML = `
      <img src="${photo.imgSrc}" alt="${escapeHtml(photo.title)}">
      <div class="gallery-overlay">
        <span class="gallery-cat">${escapeHtml(catLabel)}</span>
        <div class="gallery-title">${escapeHtml(photo.title)}</div>
      </div>
    `;
    return item;
  }

  // Client-Side Image Compression Helper (Canvas WebP/JPEG max 800px)
  function compressImage(file, maxWidth = 800, maxHeight = 800, quality = 0.75) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type || !file.type.startsWith('image/')) {
        reject(new Error('Selected file is not a valid image.'));
        return;
      }

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Get compressed Data URL
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl);
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  }

  // Base64 URL-Safe helper functions for global cloud DB synchronization
  function base64UrlEncode(str) {
    const base64 = btoa(unescape(encodeURIComponent(str)));
    return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlDecode(str) {
    let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    return decodeURIComponent(escape(atob(base64)));
  }

  const CLOUD_APP_KEY = 'padmapuram2026';
  const CLOUD_KEY = 'photos';
  const CLOUD_GET_URL = `https://keyvalue.immanuel.co/api/KeyVal/GetValue/${CLOUD_APP_KEY}/${CLOUD_KEY}`;

  // Function to load community photos from Global Cloud Storage & LocalStorage
  async function loadCommunityPhotos() {
    let localPhotos = [];
    try {
      const stored = localStorage.getItem('padmapuram_community_photos');
      if (stored) {
        localPhotos = JSON.parse(stored);
      }
    } catch (err) {
      console.warn('Error reading local photos:', err);
    }

    // 1. Render locally cached community photos immediately for zero load wait time
    if (localPhotos && localPhotos.length > 0) {
      renderCommunityPhotos(localPhotos);
    }

    // 2. Fetch shared photos from Global Cloud Storage for ALL visitors across all devices
    try {
      const response = await fetch(CLOUD_GET_URL);
      if (response.ok) {
        const rawText = await response.text();
        if (rawText && rawText.trim() !== '""' && rawText.trim() !== 'null') {
          const cleanText = rawText.replace(/^"|"$/g, '').trim();
          if (cleanText) {
            const decodedJson = base64UrlDecode(cleanText);
            const cloudPhotos = JSON.parse(decodedJson);

            if (Array.isArray(cloudPhotos) && cloudPhotos.length > 0) {
              // Merge local and cloud photos (unique by ID)
              const mergedMap = new Map();
              localPhotos.forEach(p => { if (p && p.id) mergedMap.set(p.id, p); });
              cloudPhotos.forEach(p => { if (p && p.id) mergedMap.set(p.id, p); });

              const mergedList = Array.from(mergedMap.values());
              mergedList.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

              // Update local cache
              localStorage.setItem('padmapuram_community_photos', JSON.stringify(mergedList));

              // Re-render gallery grid with full merged global set from cloud
              renderCommunityPhotos(mergedList);
            }
          }
        }
      }
    } catch (err) {
      console.warn('Could not fetch cloud photos (offline or network error):', err);
    }
  }

  // Render list of community photos into galleryGrid
  function renderCommunityPhotos(photos) {
    if (!galleryGrid) return;

    // Remove existing community-photo elements to prevent duplication
    const existingCommunityItems = galleryGrid.querySelectorAll('.community-photo');
    existingCommunityItems.forEach(el => el.remove());

    const activeTab = document.querySelector('.tab-btn.active');
    const currentFilter = activeTab ? activeTab.getAttribute('data-filter') : 'all';

    // Insert community items at top of grid
    photos.forEach(photo => {
      const itemEl = createGalleryItemElement(photo);

      // Apply active tab filter
      if (currentFilter !== 'all' && photo.category !== currentFilter) {
        itemEl.style.display = 'none';
      } else {
        itemEl.style.display = 'block';
      }

      galleryGrid.prepend(itemEl);
    });
  }

  // Save new photo to LocalStorage & Global Cloud DB
  async function savePhotoToCloud(photoData) {
    // 1. Save to local storage cache immediately
    let localPhotos = [];
    try {
      const stored = localStorage.getItem('padmapuram_community_photos');
      if (stored) localPhotos = JSON.parse(stored);
    } catch (e) {}

    // Avoid duplicate IDs
    localPhotos = localPhotos.filter(p => p.id !== photoData.id);
    localPhotos.unshift(photoData);
    localStorage.setItem('padmapuram_community_photos', JSON.stringify(localPhotos));

    // 2. Upload to Global Cloud Storage API so ALL site visitors see it instantly!
    try {
      const encodedPayload = base64UrlEncode(JSON.stringify(localPhotos));
      const updateUrl = `https://keyvalue.immanuel.co/api/KeyVal/UpdateValue/${CLOUD_APP_KEY}/${CLOUD_KEY}/${encodedPayload}`;

      const response = await fetch(updateUrl, { method: 'POST' });
      if (response.ok) {
        console.log('Successfully synced community photo to global cloud storage for all site visitors!');
      }
    } catch (err) {
      console.warn('Could not sync to cloud immediately (saved locally):', err);
    }
  }

  // Load community photos on startup
  loadCommunityPhotos();

  // Photo Upload Submission Modal
  const uploadModal = document.getElementById('uploadModal');
  const btnOpenUpload = document.getElementById('btnOpenUpload');
  const modalClose = document.getElementById('modalClose');
  const photoUploadForm = document.getElementById('photoUploadForm');

  if (btnOpenUpload && uploadModal) {
    btnOpenUpload.addEventListener('click', () => {
      uploadModal.classList.add('active');
    });

    if (modalClose) {
      modalClose.addEventListener('click', () => {
        uploadModal.classList.remove('active');
      });
    }

    uploadModal.addEventListener('click', (e) => {
      if (e.target === uploadModal) {
        uploadModal.classList.remove('active');
      }
    });
  }

  if (photoUploadForm && galleryGrid) {
    photoUploadForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const titleInput = document.getElementById('photoTitle');
      const categorySelect = document.getElementById('photoCategory');
      const fileInput = document.getElementById('photoFile');
      const submitBtn = photoUploadForm.querySelector('button[type="submit"]');

      const title = titleInput ? titleInput.value.trim() : 'Padmapuram Village Photo';
      const category = categorySelect ? categorySelect.value : 'landscape';

      if (!fileInput || !fileInput.files || !fileInput.files[0]) {
        alert('Please select an image file to submit.');
        return;
      }

      const originalBtnText = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Processing & Sharing...`;
      }

      try {
        // Compress image client-side to WebP/JPEG base64 data URL
        const imgSrc = await compressImage(fileInput.files[0], 800, 800, 0.75);

        const photoData = {
          id: 'photo_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
          title: title || 'Padmapuram Village Photo',
          category: category || 'landscape',
          imgSrc: imgSrc,
          timestamp: Date.now()
        };

        // Render directly in DOM immediately
        const newItem = createGalleryItemElement(photoData);
        newItem.style.animation = 'fadeInUp 0.5s ease-out';

        const activeTab = document.querySelector('.tab-btn.active');
        const currentFilter = activeTab ? activeTab.getAttribute('data-filter') : 'all';
        if (currentFilter !== 'all' && category !== currentFilter) {
          newItem.style.display = 'none';
        } else {
          newItem.style.display = 'block';
        }

        galleryGrid.prepend(newItem);

        // Save locally and sync to Cloud DB for all visitors globally
        await savePhotoToCloud(photoData);

        // Reset form & close modal
        photoUploadForm.reset();
        uploadModal.classList.remove('active');

        showToast(translations[currentLang].photoSubmitSuccess || "Photo submitted successfully! Visible to all visitors.");

      } catch (err) {
        console.error('Error processing photo:', err);
        alert('Could not process the selected image. Please try selecting a valid image file.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }
      }
    });
  }

  // Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast(translations[currentLang].toastSuccess || "Message sent successfully!");
      contactForm.reset();
    });
  }

  // Toast Notification Helper
  function showToast(message) {
    let toast = document.getElementById('toastNotification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toastNotification';
      toast.className = 'toast-notification';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fas fa-check-circle" style="color:#D4AF37;"></i> <span>${message}</span>`;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

  /* ==========================================================================
     ADMIN PANEL & FULL WEBSITE CONTENT CRUD SYSTEM
     ========================================================================== */
  const ADMIN_PASSWORD = "Manoj@9848";
  let isAdminLoggedIn = sessionStorage.getItem('padmapuram_admin_logged_in') === 'true';

  const adminLoginModal = document.getElementById('adminLoginModal');
  const adminLoginForm = document.getElementById('adminLoginForm');
  const adminLoginError = document.getElementById('adminLoginError');
  const adminLoginClose = document.getElementById('adminLoginClose');
  const adminDashboardModal = document.getElementById('adminDashboardModal');
  const adminDashboardClose = document.getElementById('adminDashboardClose');
  const btnAdminLogout = document.getElementById('btnAdminLogout');
  const footerAdminLock = document.getElementById('footerAdminLock');

  // Trigger Admin Access
  function triggerAdminAccess() {
    if (isAdminLoggedIn) {
      openAdminDashboard();
    } else {
      if (adminLoginError) adminLoginError.style.display = 'none';
      if (adminLoginModal) adminLoginModal.classList.add('active');
    }
  }

  // Footer lock icon trigger
  if (footerAdminLock) {
    footerAdminLock.addEventListener('click', triggerAdminAccess);
  }

  // Keyboard shortcut Ctrl + Shift + A
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault();
      triggerAdminAccess();
    }
  });

  // URL Hash trigger (#admin)
  function checkAdminHash() {
    if (window.location.hash === '#admin') {
      triggerAdminAccess();
    }
  }
  window.addEventListener('hashchange', checkAdminHash);
  checkAdminHash();

  // Admin Login Modal Close
  if (adminLoginClose && adminLoginModal) {
    adminLoginClose.addEventListener('click', () => adminLoginModal.classList.remove('active'));
    adminLoginModal.addEventListener('click', (e) => {
      if (e.target === adminLoginModal) adminLoginModal.classList.remove('active');
    });
  }

  // Admin Login Submit
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('adminPasswordInput');
      const val = input ? input.value.trim() : '';

      if (val === ADMIN_PASSWORD) {
        isAdminLoggedIn = true;
        sessionStorage.setItem('padmapuram_admin_logged_in', 'true');
        if (input) input.value = '';
        if (adminLoginModal) adminLoginModal.classList.remove('active');
        openAdminDashboard();
        showToast("Welcome Admin! Control Panel Unlocked.");
      } else {
        if (adminLoginError) adminLoginError.style.display = 'block';
      }
    });
  }

  // Admin Dashboard Open
  function openAdminDashboard() {
    if (adminDashboardModal) {
      adminDashboardModal.classList.add('active');
      loadAdminDashboardData();
    }
  }

  // Admin Dashboard Close & Logout
  if (adminDashboardClose && adminDashboardModal) {
    adminDashboardClose.addEventListener('click', () => adminDashboardModal.classList.remove('active'));
  }
  if (btnAdminLogout) {
    btnAdminLogout.addEventListener('click', () => {
      isAdminLoggedIn = false;
      sessionStorage.removeItem('padmapuram_admin_logged_in');
      if (adminDashboardModal) adminDashboardModal.classList.remove('active');
      showToast("Exited Admin Dashboard.");
    });
  }

  // Admin Tab Switching
  const adminTabBtns = document.querySelectorAll('.admin-tab-btn');
  const adminTabPanes = document.querySelectorAll('.admin-tab-pane');

  adminTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-admin-tab');
      adminTabBtns.forEach(b => b.classList.remove('active'));
      adminTabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const paneId = 'adminTab' + targetTab.charAt(0).toUpperCase() + targetTab.slice(1);
      const pane = document.getElementById(paneId);
      if (pane) pane.classList.add('active');
    });
  });

  // Load All Admin Dashboard Data
  function loadAdminDashboardData() {
    loadAnnouncementTab();
    renderAdminPhotoTable();
    renderAdminCategoryTable();
    renderAdminNewsTable();
    loadHelplinesTab();
    loadStatsTab();
  }

  /* --------------------------------------------------------------------------
     CRUD 1: Live Announcement Ticker
     -------------------------------------------------------------------------- */
  const adminAnnouncementForm = document.getElementById('adminAnnouncementForm');

  function loadAnnouncementTab() {
    const customEn = localStorage.getItem('padmapuram_ticker_en') || translations.en.announcementText;
    const customTe = localStorage.getItem('padmapuram_ticker_te') || translations.te.announcementText;

    const enTextarea = document.getElementById('adminTickerTextEn');
    const teTextarea = document.getElementById('adminTickerTextTe');

    if (enTextarea) enTextarea.value = customEn;
    if (teTextarea) teTextarea.value = customTe;
  }

  if (adminAnnouncementForm) {
    adminAnnouncementForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const customEn = document.getElementById('adminTickerTextEn').value.trim();
      const customTe = document.getElementById('adminTickerTextTe').value.trim();

      localStorage.setItem('padmapuram_ticker_en', customEn);
      localStorage.setItem('padmapuram_ticker_te', customTe);

      translations.en.announcementText = customEn;
      translations.te.announcementText = customTe;

      applyLanguage(currentLang);
      showToast("Live Announcement Banner updated successfully!");
    });
  }

  // Apply custom ticker if present on startup
  const savedTickerEn = localStorage.getItem('padmapuram_ticker_en');
  const savedTickerTe = localStorage.getItem('padmapuram_ticker_te');
  if (savedTickerEn) translations.en.announcementText = savedTickerEn;
  if (savedTickerTe) translations.te.announcementText = savedTickerTe;

  /* --------------------------------------------------------------------------
     CRUD 2: News & Notices System
     -------------------------------------------------------------------------- */
  const defaultNews = [
    {
      badge: "SPECIAL EVENT",
      title: "Cricket Tournament Victory Celebration",
      titleTe: "క్రికెట్ టోర్నమెంట్ విజయ ఉత్సవం",
      desc: "Padmapuram Youth Club felicitated at Panchayat Bhavan for winning the mandal level trophy!",
      descTe: "మండల స్థాయి ట్రోఫీ గెలిచిన పద్మాపురం యూత్ క్లబ్‌కు పంచాయతీ భవనంలో సన్మానం!"
    },
    {
      badge: "SRI RAMA NAVAMI",
      title: "Temple Festivities Schedule",
      titleTe: "ఆలయ ఉత్సవాల వివరాలు",
      desc: "Sri Rama Navami Kalyanotsavam at Padmapuram Sri Rama Temple. All devotees invited for Annadanam.",
      descTe: "పద్మాపురం శ్రీరామ ఆలయంలో ఉత్సవాలు మరియు కళ్యాణోత్సవం. భక్తులందరికీ అన్నదానం."
    },
    {
      badge: "AGRICULTURE ADVISORY",
      title: "Seasonal Crop Guidance",
      titleTe: "ఖరీఫ్ పంటల సలహాలు",
      desc: "Mandal Agricultural Officer issuing guidance for kharif paddy sowing and soil testing.",
      descTe: "వరి విత్తనాలు మరియు నేల పరీక్షల గురించి వ్యవసాయ అధికారి సలహాలు."
    }
  ];

  function getNewsList() {
    try {
      const stored = localStorage.getItem('padmapuram_news_list');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return defaultNews;
  }

  function saveNewsList(list) {
    localStorage.setItem('padmapuram_news_list', JSON.stringify(list));
    renderNewsFeed();
    renderAdminNewsTable();
  }

  function renderNewsFeed() {
    const newsContainer = document.querySelector('.news-feed');
    if (!newsContainer) return;

    const list = getNewsList();
    newsContainer.innerHTML = '';

    list.forEach(item => {
      const card = document.createElement('div');
      card.className = 'news-card';

      const title = currentLang === 'te' ? (item.titleTe || item.title) : item.title;
      const desc = currentLang === 'te' ? (item.descTe || item.desc) : item.desc;

      card.innerHTML = `
        <div class="news-date">${escapeHtml(item.badge)}</div>
        <h4>${escapeHtml(title)}</h4>
        <p>${escapeHtml(desc)}</p>
      `;
      newsContainer.appendChild(card);
    });
  }

  // Initial news feed render
  renderNewsFeed();

  function renderAdminNewsTable() {
    const tbody = document.getElementById('adminNewsTableBody');
    if (!tbody) return;

    const list = getNewsList();
    tbody.innerHTML = '';

    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color: var(--text-muted);">No news notices found.</td></tr>`;
      return;
    }

    list.forEach((item, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><span class="news-date" style="margin:0;">${escapeHtml(item.badge)}</span></td>
        <td><strong>${escapeHtml(item.title)}</strong></td>
        <td style="max-width:240px; font-size:0.82rem;">${escapeHtml(item.desc)}</td>
        <td>
          <button class="btn-admin-action btn-admin-edit" onclick="window.editAdminNews(${index})"><i class="fas fa-edit"></i> Edit</button>
          <button class="btn-admin-action btn-admin-delete" onclick="window.deleteAdminNews(${index})"><i class="fas fa-trash-alt"></i> Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  const adminNewsModal = document.getElementById('adminNewsModal');
  const adminNewsForm = document.getElementById('adminNewsForm');
  const adminNewsModalClose = document.getElementById('adminNewsModalClose');
  const btnAdminTriggerAddNews = document.getElementById('btnAdminTriggerAddNews');

  if (btnAdminTriggerAddNews && adminNewsModal) {
    btnAdminTriggerAddNews.addEventListener('click', () => {
      document.getElementById('adminNewsIndex').value = "-1";
      document.getElementById('adminNewsModalHeader').innerHTML = `<i class="fas fa-plus-circle" style="color: var(--accent-saffron);"></i> Post New Notice`;
      if (adminNewsForm) adminNewsForm.reset();
      adminNewsModal.classList.add('active');
    });
  }

  if (adminNewsModalClose && adminNewsModal) {
    adminNewsModalClose.addEventListener('click', () => adminNewsModal.classList.remove('active'));
  }

  window.editAdminNews = function(index) {
    const list = getNewsList();
    const item = list[index];
    if (!item) return;

    document.getElementById('adminNewsIndex').value = index;
    document.getElementById('adminNewsModalHeader').innerHTML = `<i class="fas fa-edit" style="color: var(--accent-saffron);"></i> Edit Notice`;

    document.getElementById('adminNewsBadge').value = item.badge || '';
    document.getElementById('adminNewsTitle').value = item.title || '';
    document.getElementById('adminNewsTitleTe').value = item.titleTe || item.title || '';
    document.getElementById('adminNewsDesc').value = item.desc || '';
    document.getElementById('adminNewsDescTe').value = item.descTe || item.desc || '';

    if (adminNewsModal) adminNewsModal.classList.add('active');
  };

  window.deleteAdminNews = function(index) {
    if (confirm("Are you sure you want to delete this news notice?")) {
      const list = getNewsList();
      list.splice(index, 1);
      saveNewsList(list);
      showToast("Notice deleted successfully.");
    }
  };

  if (adminNewsForm) {
    adminNewsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const idx = parseInt(document.getElementById('adminNewsIndex').value, 10);
      const list = getNewsList();

      const newItem = {
        badge: document.getElementById('adminNewsBadge').value.trim(),
        title: document.getElementById('adminNewsTitle').value.trim(),
        titleTe: document.getElementById('adminNewsTitleTe').value.trim(),
        desc: document.getElementById('adminNewsDesc').value.trim(),
        descTe: document.getElementById('adminNewsDescTe').value.trim()
      };

      if (idx >= 0 && idx < list.length) {
        list[idx] = newItem;
      } else {
        list.unshift(newItem);
      }

      saveNewsList(list);
      if (adminNewsModal) adminNewsModal.classList.remove('active');
      showToast("Village Notice saved successfully!");
    });
  }

  /* --------------------------------------------------------------------------
     CRUD 3: Photo Gallery CRUD
     -------------------------------------------------------------------------- */
  function getHiddenStaticPhotos() {
    try {
      const stored = localStorage.getItem('padmapuram_hidden_static_photos');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return [];
  }

  function hideStaticPhoto(imgSrc) {
    const list = getHiddenStaticPhotos();
    list.push(imgSrc);
    localStorage.setItem('padmapuram_hidden_static_photos', JSON.stringify(list));
    applyHiddenStaticPhotos();
    renderAdminPhotoTable();
  }

  function applyHiddenStaticPhotos() {
    const hiddenList = getHiddenStaticPhotos();
    if (!galleryGrid || hiddenList.length === 0) return;

    galleryGrid.querySelectorAll('.gallery-item:not(.community-photo)').forEach(item => {
      const img = item.querySelector('img');
      if (img && hiddenList.includes(img.getAttribute('src'))) {
        item.remove();
      }
    });
  }

  // Apply hidden static photos filter on startup
  applyHiddenStaticPhotos();

  function renderAdminPhotoTable() {
    const tbody = document.getElementById('adminPhotoTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    // 1. Collect Community Photos
    let communityPhotos = [];
    try {
      const stored = localStorage.getItem('padmapuram_community_photos');
      if (stored) communityPhotos = JSON.parse(stored);
    } catch (e) {}

    // 2. Collect Static Gallery Items
    const hiddenStatic = getHiddenStaticPhotos();
    const staticItems = [];
    document.querySelectorAll('.gallery-item:not(.community-photo)').forEach(item => {
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-title');
      const cat = item.getAttribute('data-category');
      if (img) {
        const src = img.getAttribute('src');
        if (!hiddenStatic.includes(src)) {
          staticItems.push({
            imgSrc: src,
            title: title ? title.textContent : 'Padmapuram Photo',
            category: cat || 'landmarks',
            isStatic: true
          });
        }
      }
    });

    const allAdminPhotos = [
      ...communityPhotos.map(p => ({ ...p, isStatic: false })),
      ...staticItems
    ];

    if (allAdminPhotos.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-muted);">No photos found in gallery.</td></tr>`;
      return;
    }

    allAdminPhotos.forEach((photo) => {
      const tr = document.createElement('tr');
      const catText = (categoryNames['en'] && categoryNames['en'][photo.category]) || photo.category;
      const sourceBadge = photo.isStatic ? '<span style="color:#00897B; font-weight:600;">System Featured</span>' : '<span style="color:#E65100; font-weight:600;">Community Upload</span>';

      tr.innerHTML = `
        <td><img src="${photo.imgSrc}" class="admin-thumb-img" alt="thumb"></td>
        <td><strong>${escapeHtml(photo.title)}</strong></td>
        <td>${escapeHtml(catText)}</td>
        <td>${sourceBadge}</td>
        <td>
          <button class="btn-admin-action btn-admin-delete" onclick="window.deleteAdminPhoto('${photo.id || ''}', '${encodeURIComponent(photo.imgSrc)}', ${photo.isStatic})">
            <i class="fas fa-trash-alt"></i> Delete
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  window.deleteAdminPhoto = async function(id, encodedSrc, isStatic) {
    const src = decodeURIComponent(encodedSrc);
    if (!confirm("Are you sure you want to delete this photo from the Padmapuram gallery?")) return;

    if (isStatic) {
      hideStaticPhoto(src);
      showToast("Static photo removed from gallery.");
    } else {
      // Remove from community photos array
      let localPhotos = [];
      try {
        const stored = localStorage.getItem('padmapuram_community_photos');
        if (stored) localPhotos = JSON.parse(stored);
      } catch (e) {}

      localPhotos = localPhotos.filter(p => p.id !== id && p.imgSrc !== src);
      localStorage.setItem('padmapuram_community_photos', JSON.stringify(localPhotos));

      // Re-render community photos in gallery
      renderCommunityPhotos(localPhotos);
      renderAdminPhotoTable();

      // Sync deletion to global cloud storage for all visitors
      try {
        const encodedPayload = base64UrlEncode(JSON.stringify(localPhotos));
        const updateUrl = `https://keyvalue.immanuel.co/api/KeyVal/UpdateValue/${CLOUD_APP_KEY}/${CLOUD_KEY}/${encodedPayload}`;
        await fetch(updateUrl, { method: 'POST' });
      } catch (err) {
        console.warn('Could not sync deletion to cloud immediately:', err);
      }

      showToast("Photo deleted from community gallery!");
    }
  };

  const btnAdminTriggerAddPhoto = document.getElementById('btnAdminTriggerAddPhoto');
  if (btnAdminTriggerAddPhoto) {
    btnAdminTriggerAddPhoto.addEventListener('click', () => {
      if (adminDashboardModal) adminDashboardModal.classList.remove('active');
      if (uploadModal) uploadModal.classList.add('active');
    });
  }

  /* --------------------------------------------------------------------------
     CRUD 4: Helplines & Directory CRUD
     -------------------------------------------------------------------------- */
  const adminHelplinesForm = document.getElementById('adminHelplinesForm');

  function loadHelplinesTab() {
    const secEl = document.querySelector('[data-lang-key="hpSec"]');
    const secPhone = secEl ? secEl.nextElementSibling.textContent.trim() : '+91 9440X XXXXX';

    const healthEl = document.querySelector('[data-lang-key="hpHealth"]');
    const healthDesc = healthEl ? healthEl.nextElementSibling.textContent.trim() : '108 / 104 Emergency Assistance';

    const elecEl = document.querySelector('[data-lang-key="hpElec"]');
    const elecDesc = elecEl ? elecEl.nextElementSibling.textContent.trim() : '1912 Toll Free';

    document.getElementById('adminHpSec').value = localStorage.getItem('padmapuram_hp_sec') || secPhone;
    document.getElementById('adminHpHealth').value = localStorage.getItem('padmapuram_hp_health') || healthDesc;
    document.getElementById('adminHpElec').value = localStorage.getItem('padmapuram_hp_elec') || elecDesc;
  }

  if (adminHelplinesForm) {
    adminHelplinesForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const secVal = document.getElementById('adminHpSec').value.trim();
      const healthVal = document.getElementById('adminHpHealth').value.trim();
      const elecVal = document.getElementById('adminHpElec').value.trim();

      localStorage.setItem('padmapuram_hp_sec', secVal);
      localStorage.setItem('padmapuram_hp_health', healthVal);
      localStorage.setItem('padmapuram_hp_elec', elecVal);

      applyHelplinesUI();
      showToast("Helpline contact numbers updated successfully!");
    });
  }

  function applyHelplinesUI() {
    const secVal = localStorage.getItem('padmapuram_hp_sec');
    const healthVal = localStorage.getItem('padmapuram_hp_health');
    const elecVal = localStorage.getItem('padmapuram_hp_elec');

    if (secVal) {
      const secEl = document.querySelector('[data-lang-key="hpSec"]');
      if (secEl && secEl.nextElementSibling) secEl.nextElementSibling.textContent = secVal;
    }
    if (healthVal) {
      const healthEl = document.querySelector('[data-lang-key="hpHealth"]');
      if (healthEl && healthEl.nextElementSibling) healthEl.nextElementSibling.textContent = healthVal;
    }
    if (elecVal) {
      const elecEl = document.querySelector('[data-lang-key="hpElec"]');
      if (elecEl && elecEl.nextElementSibling) elecEl.nextElementSibling.textContent = elecVal;
    }
  }

  applyHelplinesUI();

  /* --------------------------------------------------------------------------
     CRUD 5: Quick Village Statistics CRUD
     -------------------------------------------------------------------------- */
  const adminStatsForm = document.getElementById('adminStatsForm');

  function loadStatsTab() {
    const pop = localStorage.getItem('padmapuram_stat_pop') || '1,450+';
    const pin = localStorage.getItem('padmapuram_stat_pin') || '523224';
    const deity = localStorage.getItem('padmapuram_stat_deity') || 'Sri Rama';
    const mandal = localStorage.getItem('padmapuram_stat_mandal') || 'Veligandla';

    document.getElementById('adminStatPop').value = pop;
    document.getElementById('adminStatPin').value = pin;
    document.getElementById('adminStatDeity').value = deity;
    document.getElementById('adminStatMandal').value = mandal;
  }

  if (adminStatsForm) {
    adminStatsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pop = document.getElementById('adminStatPop').value.trim();
      const pin = document.getElementById('adminStatPin').value.trim();
      const deity = document.getElementById('adminStatDeity').value.trim();
      const mandal = document.getElementById('adminStatMandal').value.trim();

      localStorage.setItem('padmapuram_stat_pop', pop);
      localStorage.setItem('padmapuram_stat_pin', pin);
      localStorage.setItem('padmapuram_stat_deity', deity);
      localStorage.setItem('padmapuram_stat_mandal', mandal);

      applyQuickStatsUI();
      showToast("Village statistics updated successfully!");
    });
  }

  function applyQuickStatsUI() {
    const pop = localStorage.getItem('padmapuram_stat_pop');
    const pin = localStorage.getItem('padmapuram_stat_pin');
    const deity = localStorage.getItem('padmapuram_stat_deity');
    const mandal = localStorage.getItem('padmapuram_stat_mandal');

    const statCards = document.querySelectorAll('.quick-stats-bar .stat-card');
    if (statCards.length >= 4) {
      if (pop) statCards[0].querySelector('h3').textContent = pop;
      if (pin) statCards[1].querySelector('h3').textContent = pin;
      if (deity) statCards[2].querySelector('h3').textContent = deity;
      if (mandal) statCards[3].querySelector('h3').textContent = mandal;
    }
  }

  /* --------------------------------------------------------------------------
     CRUD 6: Photo Categories CRUD System
     -------------------------------------------------------------------------- */
  const defaultCategories = [
    { key: 'landmarks', nameEn: 'Sri Rama Temple', nameTe: 'శ్రీరామ ఆలయం' },
    { key: 'sports', nameEn: 'Youth & Sports', nameTe: 'యూత్ & క్రీడలు' },
    { key: 'landscape', nameEn: 'Landscapes', nameTe: 'ప్రకృతి దృశ్యాలు' },
    { key: 'farming', nameEn: 'Farming', nameTe: 'వ్యవసాయం' }
  ];

  function getCategoryList() {
    try {
      const stored = localStorage.getItem('padmapuram_custom_categories');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return defaultCategories;
  }

  function saveCategoryList(list) {
    localStorage.setItem('padmapuram_custom_categories', JSON.stringify(list));
    syncCategoriesToUI();
  }

  function syncCategoriesToUI() {
    const list = getCategoryList();

    // 1. Update categoryNames map
    categoryNames.en = {};
    categoryNames.te = {};
    list.forEach(c => {
      categoryNames.en[c.key] = c.nameEn;
      categoryNames.te[c.key] = c.nameTe;
    });

    // 2. Update Gallery Filter Tabs
    const filterTabContainer = document.querySelector('.gallery-filter-tabs');
    if (filterTabContainer) {
      const activeTab = filterTabContainer.querySelector('.tab-btn.active');
      const activeFilter = activeTab ? activeTab.getAttribute('data-filter') : 'all';

      filterTabContainer.innerHTML = `
        <button class="tab-btn ${activeFilter === 'all' ? 'active' : ''}" data-filter="all" data-lang-key="tabAll">${currentLang === 'te' ? 'అన్ని ఫోటోలు' : 'All Photos'}</button>
      `;

      list.forEach(c => {
        const name = currentLang === 'te' ? c.nameTe : c.nameEn;
        const btn = document.createElement('button');
        btn.className = `tab-btn ${activeFilter === c.key ? 'active' : ''}`;
        btn.setAttribute('data-filter', c.key);
        btn.textContent = name;
        filterTabContainer.appendChild(btn);
      });

      // Re-attach tab click events
      const newTabBtns = filterTabContainer.querySelectorAll('.tab-btn');
      newTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          newTabBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          const filterValue = btn.getAttribute('data-filter');
          const allGalleryItems = document.querySelectorAll('.gallery-item');

          allGalleryItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
              item.style.display = 'block';
              item.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
              item.style.display = 'none';
            }
          });
        });
      });
    }

    // 3. Update Photo Upload Modal Select Dropdown
    const photoCatSelect = document.getElementById('photoCategory');
    if (photoCatSelect) {
      const currentVal = photoCatSelect.value;
      photoCatSelect.innerHTML = '';
      list.forEach(c => {
        const name = currentLang === 'te' ? c.nameTe : c.nameEn;
        const opt = document.createElement('option');
        opt.value = c.key;
        opt.textContent = name;
        if (c.key === currentVal) opt.selected = true;
        photoCatSelect.appendChild(opt);
      });
    }

    // 4. Update Category CRUD Table
    renderAdminCategoryTable();
  }

  function renderAdminCategoryTable() {
    const tbody = document.getElementById('adminCategoryTableBody');
    if (!tbody) return;

    const list = getCategoryList();
    tbody.innerHTML = '';

    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color: var(--text-muted);">No categories found.</td></tr>`;
      return;
    }

    list.forEach((c, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><code style="background:var(--bg-cream); padding:2px 6px; border-radius:4px; font-weight:600; color:var(--primary-emerald);">${escapeHtml(c.key)}</code></td>
        <td><strong>${escapeHtml(c.nameEn)}</strong></td>
        <td>${escapeHtml(c.nameTe)}</td>
        <td>
          <button class="btn-admin-action btn-admin-edit" onclick="window.editAdminCategory(${index})"><i class="fas fa-edit"></i> Edit</button>
          <button class="btn-admin-action btn-admin-delete" onclick="window.deleteAdminCategory(${index})"><i class="fas fa-trash-alt"></i> Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  // Category Modal Handlers
  const adminCategoryModal = document.getElementById('adminCategoryModal');
  const adminCategoryForm = document.getElementById('adminCategoryForm');
  const adminCategoryModalClose = document.getElementById('adminCategoryModalClose');
  const btnAdminTriggerAddCategory = document.getElementById('btnAdminTriggerAddCategory');

  if (btnAdminTriggerAddCategory && adminCategoryModal) {
    btnAdminTriggerAddCategory.addEventListener('click', () => {
      document.getElementById('adminCategoryIndex').value = "-1";
      document.getElementById('adminCategoryModalHeader').innerHTML = `<i class="fas fa-plus-circle" style="color: var(--accent-saffron);"></i> Add New Category`;
      if (adminCategoryForm) adminCategoryForm.reset();
      adminCategoryModal.classList.add('active');
    });
  }

  if (adminCategoryModalClose && adminCategoryModal) {
    adminCategoryModalClose.addEventListener('click', () => adminCategoryModal.classList.remove('active'));
  }

  window.editAdminCategory = function(index) {
    const list = getCategoryList();
    const c = list[index];
    if (!c) return;

    document.getElementById('adminCategoryIndex').value = index;
    document.getElementById('adminCategoryModalHeader').innerHTML = `<i class="fas fa-edit" style="color: var(--accent-saffron);"></i> Edit Category`;

    document.getElementById('adminCategoryKey').value = c.key || '';
    document.getElementById('adminCategoryNameEn').value = c.nameEn || '';
    document.getElementById('adminCategoryNameTe').value = c.nameTe || '';

    if (adminCategoryModal) adminCategoryModal.classList.add('active');
  };

  window.deleteAdminCategory = function(index) {
    const list = getCategoryList();
    const c = list[index];
    if (!c) return;

    if (confirm(`Are you sure you want to delete category "${c.nameEn}" (${c.key})?`)) {
      list.splice(index, 1);
      saveCategoryList(list);
      showToast("Category deleted successfully!");
    }
  };

  if (adminCategoryForm) {
    adminCategoryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const idx = parseInt(document.getElementById('adminCategoryIndex').value, 10);
      const list = getCategoryList();

      const newKey = document.getElementById('adminCategoryKey').value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
      const newEn = document.getElementById('adminCategoryNameEn').value.trim();
      const newTe = document.getElementById('adminCategoryNameTe').value.trim();

      if (!newKey || !newEn || !newTe) {
        alert('Please fill out all category fields.');
        return;
      }

      const item = { key: newKey, nameEn: newEn, nameTe: newTe };

      if (idx >= 0 && idx < list.length) {
        list[idx] = item;
      } else {
        if (list.some(cat => cat.key === newKey)) {
          alert(`Category key "${newKey}" already exists! Please enter a unique key.`);
          return;
        }
        list.push(item);
      }

      saveCategoryList(list);
      if (adminCategoryModal) adminCategoryModal.classList.remove('active');
      showToast("Photo Category saved successfully!");
    });
  }

  // Initial Sync of Categories on startup
  syncCategoriesToUI();

  // Scroll Header Shadow
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 6px 20px rgba(13, 75, 52, 0.15)';
      } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
      }
    }
  });
});



