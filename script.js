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
      photoSubmitSuccess: "Photo submitted successfully! It has been added to the Padmapuram Village Gallery.",
      modalUploadTitle: `<i class="fas fa-camera" style="color: var(--accent-saffron);"></i> Submit Village Photo`,
      modalUploadDesc: "Upload your photos of Padmapuram village, Sri Rama temple, sports, or cultural events to be featured in the community gallery.",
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
      photoSubmitSuccess: "ఫోటో విజయవంతంగా సమర్పించబడింది! గ్యాలరీలో చేర్చబడింది.",
      modalUploadTitle: `<i class="fas fa-camera" style="color: var(--accent-saffron);"></i> గ్రామ ఫోటో సమర్పించండి`,
      modalUploadDesc: "పద్మాపురం గ్రామం, శ్రీరామ ఆలయం, క్రీడలు లేదా ఉత్సవాల ఫోటోలను అప్‌లోడ్ చేయండి.",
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

  // Gallery Filter Functionality
  const tabBtns = document.querySelectorAll('.tab-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          item.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox Modal Viewer
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  if (galleryItems.length > 0 && lightboxModal) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('.gallery-title');
        if (img && lightboxImg) {
          lightboxImg.src = img.src;
          lightboxCaption.textContent = title ? title.textContent : 'Padmapuram Village Photo';
          lightboxModal.classList.add('active');
        }
      });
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

  // Photo Upload Submission Modal
  const uploadModal = document.getElementById('uploadModal');
  const btnOpenUpload = document.getElementById('btnOpenUpload');
  const modalClose = document.getElementById('modalClose');
  const photoUploadForm = document.getElementById('photoUploadForm');
  const galleryGrid = document.getElementById('galleryGrid');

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
    photoUploadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleInput = document.getElementById('photoTitle');
      const categorySelect = document.getElementById('photoCategory');
      const fileInput = document.getElementById('photoFile');

      const title = titleInput.value || 'Padmapuram Village Photo';
      const category = categorySelect.value || 'landscape';

      // Create new gallery item with default fallback or file URL
      let imgSrc = 'assets/images/padmapuram_fields_farming.jpg';
      if (fileInput && fileInput.files && fileInput.files[0]) {
        imgSrc = URL.createObjectURL(fileInput.files[0]);
      }

      const newItem = document.createElement('div');
      newItem.className = 'gallery-item';
      newItem.setAttribute('data-category', category);
      newItem.innerHTML = `
        <img src="${imgSrc}" alt="${title}">
        <div class="gallery-overlay">
          <span class="gallery-cat">${category}</span>
          <div class="gallery-title">${title}</div>
        </div>
      `;

      // Attach click to open lightbox
      newItem.addEventListener('click', () => {
        if (lightboxImg && lightboxCaption && lightboxModal) {
          lightboxImg.src = imgSrc;
          lightboxCaption.textContent = title;
          lightboxModal.classList.add('active');
        }
      });

      galleryGrid.prepend(newItem);

      // Reset form & close modal
      photoUploadForm.reset();
      uploadModal.classList.remove('active');

      showToast(translations[currentLang].photoSubmitSuccess || "Photo added successfully!");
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

