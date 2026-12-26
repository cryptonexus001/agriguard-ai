export const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', speechLang: 'en-NG', regionHint: 'Abuja / National' },
  { code: 'yo', name: 'Yoruba', nativeName: 'Èdè Yorùbá', speechLang: 'yo-NG', regionHint: 'Southwest Nigeria' },
  { code: 'ig', name: 'Igbo', nativeName: 'Asụsụ Igbo', speechLang: 'ig-NG', regionHint: 'Southeast Nigeria' },
  { code: 'ha', name: 'Hausa', nativeName: 'Harshen Hausa', speechLang: 'ha-NG', regionHint: 'Northern Nigeria' },
  { code: 'pcm', name: 'Nigerian Pidgin', nativeName: 'Naija Pidgin', speechLang: 'en-NG', regionHint: 'South-South / Delta' },
];

export const DISEASES = {
  cassava_mosaic: {
    id: 'cassava_mosaic',
    crop: 'Cassava',
    scientificName: 'Cassava Mosaic Begomovirus (CMD)',
    pathogenType: 'Viral (spread by Whiteflies)',
    defaultSeverity: 'Early Stage',
    sampleImage: '/samples/cassava_mosaic.jpg',
    translations: {
      en: {
        diseaseName: 'Cassava Mosaic Disease (Early Stage)',
        urgencyBanner: 'Alert: Early Cassava Mosaic Disease detected on your farm. Take action today to stop whiteflies from spreading it.',
        explanation:
          'Cassava Mosaic Disease is a viral infection carried by tiny whiteflies and infected stem cuttings. Leaves develop yellow-green mottled patches and begin to curl, which can reduce root yield by up to 70% if left untreated.',
        cureSteps: [
          'Uproot and burn or bury the few young plants showing severe yellow mottling immediately so whiteflies do not carry the virus to healthy stands.',
          'Spray neem oil solution (30ml per 15L knapsack sprayer) or recommended insecticidal soap on the undersides of leaves to control whitefly vectors.',
          'Do not take stem cuttings from any plant in the affected section for future planting.',
        ],
        preventionSteps: [
          'Plant certified CMD-resistant cassava varieties (such as TME 419 or TMS 30572) next season.',
          'Inspect young cassava leaves weekly for the first 3 months after planting.',
          'Clear weeds around farm borders that shelter whiteflies and intercrop with maize or cowpea to slow vector movement.',
        ],
      },
      yo: {
        diseaseName: 'Àrùn Mósáìkì Ẹ̀gẹ́ (Ìpele Àkọ́kọ́)',
        urgencyBanner: 'Ìkìlọ̀: Àrùn Mósáìkì Ẹ̀gẹ́ ti bẹ̀rẹ̀ lórí oko rẹ. Gbésẹ̀ lónìí kí kòkòrò funfun má baà tàn án kálẹ̀.',
        explanation:
          'Àrùn Mósáìkì Ẹ̀gẹ́ jẹ́ kòkòrò àìfojúrí tí eṣinṣin funfun kékeré (whitefly) àti igi ẹ̀gẹ́ tí ó ní àrùn ń tàn kálẹ̀. Ewé ẹ̀gẹ́ yóò máa ní àwọ̀ ewéko àti òòrùn tó dà pọ̀, yóò sì máa ká.',
        cureSteps: [
          'Fa àwọn igi ẹ̀gẹ́ díẹ̀ tí àrùn ti mú gan-an tu kúrò lẹ́sẹ̀kẹsẹ̀ kí o sì sun wọ́n tàbí bo wọ́n mọ́lẹ̀.',
          'Fọ́n epo igi Dóngóyárò (Neem oil) sí abẹ́ ewé ẹ̀gẹ́ láti pa àwọn kòkòrò funfun tí ń tàn àrùn náà.',
          'Má ṣe gé igi láti ibi tí àrùn ti ṣẹlẹ̀ fún gbígbin ní ọdún tó ń bọ̀.',
        ],
        preventionSteps: [
          'Lo irúgbìn igi ẹ̀gẹ́ tí kò kì í tètè kó àrùn (bíi TME 419) ní àsìkò gbígbin tó ń bọ̀.',
          'Máa ṣàyẹ̀wò ewé ẹ̀gẹ́ lọ́sọ̀ọ̀sẹ̀ ní oṣù mẹ́ta àkọ́kọ́ lẹ́yìn gbígbin.',
          'Ro oko mọ́ tónítóní kí o sì yọ koríko tí ń gbé kòkòrò funfun kúrò lẹ́bàá oko.',
        ],
      },
      ig: {
        diseaseName: 'Ọrịa Mosaic Akpụ (Ọkwa Mbụ)',
        urgencyBanner: 'Ọkwa Ngwa Ngwa: Achọpụtala ọrịa Mosaic Akpụ n’ugbo gị. Mee ihe taa ka ijiji ọcha ghara ibufe ya.',
        explanation:
          'Ọrịa Mosaic Akpụ bụ nje na-emetụta akwụkwọ akpụ, nke obere ijiji ọcha na osisi akpụ nwere ọrịa na-ekesa. Akwụkwọ na-acha odo odo na akwụkwọ ndụ agwakọtara ma na-atụgharị.',
        cureSteps: [
          'Họpụta ma fopụ osisi akpụ ndị nwere ọrịa a n’oge ugbu a, kpọọ ha ọkụ ma ọ bụ lie ha n’ala.',
          'Fesa mmanụ Neem (Dogoyaro) n’okpuru akwụkwọ akpụ iji gbuo obere ijiji ọcha na-ekesa nje ahụ.',
          'Ewerela osisi akpụ si n’akụkụ ahụ nwere ọrịa kụọ n’ugbo ọzọ.',
        ],
        preventionSteps: [
          'Kụọ ụdị akpụ na-eguzogide ọrịa (dị ka TME 419) n’oge ọkụkụ na-abịanụ.',
          'Na-enyocha akwụkwọ akpụ kwa izu n’ọnwa atọ mbụ mgbe ị kụsịrị ya.',
          'Sachaa ahịhịa dị n’akụkụ ugbo ebe ijiji ọcha na-ezo.',
        ],
      },
      ha: {
        diseaseName: 'Cutar Mosaic ta Rogo (Matakin Farko)',
        urgencyBanner: 'Gargaɗi: An gano cutar Mosaic ta Rogo a gonarka. Ɗauki mataki yau don hana ƙwari yaɗa ta.',
        explanation:
          'Cutar Mosaic ta Rogo ƙwayar cuta ce da farin ƙwari (whitefly) da itacen rogo marar lafiya ke yaɗawa. Ganyen rogo yana canza kala zuwa rawaya da kore kuma yana naɗewa.',
        cureSteps: [
          'Tuƙe ƙananan itatuwan rogo da cutar ta kama sosai nan da nan, sannan ka ƙone su ko ka binne su.',
          'Fesa man Dogonyaro (Neem oil) a ƙasan ganyen rogo don kashe fararen ƙwari masu yaɗa cutar.',
          'Kada ka ɗauki reshen rogo daga wannan sashen don shukawa a gaba.',
        ],
        preventionSteps: [
          'Shuka irin rogo mai jure cuta (kamar TME 419) a kakar shuka ta gaba.',
          'Rika duba ganyen rogo kowane mako a watanni uku na farko bayan shuka.',
          'Tsaftace ciyawar gefen gona inda farin ƙwari ke ɓuya.',
        ],
      },
      pcm: {
        diseaseName: 'Cassava Mosaic Disease (Early Stage)',
        urgencyBanner: 'Alert: Early Cassava Mosaic Disease don enter your farm. Act sharp sharp today make whitefly no spread am!',
        explanation:
          'Dis cassava sickness na virus wey small whitefly and bad cassava stem dey carry. Di leaf go begin get yellow-green patch and dey bend, and e fit spoil plenty cassava tuber if you no act quick.',
        cureSteps: [
          'Uproot di few cassava plant wey don show yellow patch sharp sharp, carry dem comot burn am or bury am.',
          'Mix neem oil (Dogoyaro oil) spray under di leaf dem to kill di whitefly wey dey carry di sickness.',
          'No cut stem from dis affected side go plant for another farm.',
        ],
        preventionSteps: [
          'Next planting season, buy strong cassava stem wey dey resist mosaic (like TME 419).',
          'Check your cassava leaf every week for di first 3 months after you plant.',
          'Clear bush and weed around farm border where whitefly dey hide.',
        ],
      },
    },
  },

  tomato_early_blight: {
    id: 'tomato_early_blight',
    crop: 'Tomato',
    scientificName: 'Alternaria solani',
    pathogenType: 'Fungal',
    defaultSeverity: 'Early Stage',
    sampleImage: '/samples/tomato_early_blight.jpg',
    translations: {
      en: {
        diseaseName: 'Tomato Early Blight',
        urgencyBanner: 'Alert: Tomato Early Blight spots detected on lower leaves. Prune and treat early to save your harvest.',
        explanation:
          'Early Blight is a fast-spreading fungal infection that starts on older lower leaves as dark brown rings with yellow halos. Humid weather and water splashing from soil accelerate its spread.',
        cureSteps: [
          'Carefully prune off infected lower leaves and dispose of them away from the farm (do not compost).',
          'Apply a copper-based fungicide or Mancozeb spray evenly across foliage, especially before rain.',
          'Water only at the base of the plant in the morning so leaves stay dry.',
        ],
        preventionSteps: [
          'Stake tomato plants and mulch the soil with dry grass to prevent soil from splashing onto leaves.',
          'Space plants properly for good airflow and avoid overhead watering in the evening.',
          'Rotate tomatoes with non-solanaceous crops like maize or legumes next season.',
        ],
      },
      yo: {
        diseaseName: 'Àrùn Blight Àkọ́kọ́ ti Tòmátò',
        urgencyBanner: 'Ìkìlọ̀: Àrùn ewé tòmátò (Early Blight) ti hàn lára ewé ìsàlẹ̀. Gé e kúrò kí o sì tọ́jú rẹ̀ lónìí.',
        explanation:
          'Àrùn yìí jẹ́ olú (fungus) tí ó máa ń bẹ̀rẹ̀ lára àwọn ewé ìsàlẹ̀ bí àmì dúdú olódo-olódo pẹ̀lú àwọ̀ òòrùn lẹ́bàá rẹ̀. Ọ̀rinrin àti omi tí ń ta láti ilẹ̀ máa ń mú kí ó tàn kálẹ̀ kíákíá.',
        cureSteps: [
          'Gé àwọn ewé ìsàlẹ̀ tí àrùn ti mú kúrò lẹ́sẹ̀kẹsẹ̀ kí o sì dà wọ́n nù jìnnà sí oko.',
          'Fọ́n oògùn apakòkòrò olú (copper fungicide tàbí Mancozeb) sí ara ewé.',
          'Bu omi sí ìdí igi tòmátò nìkan ní àárọ̀ kí ewé má baà tutu.',
        ],
        preventionSteps: [
          'Fi igi gbé tòmátò sókè kí o sì fi koríko gbígbẹ bo ilẹ̀ kí erùpẹ̀ má baà ta sí ewé.',
          'Fi àlàfo sí àárín igi tòmátò kí afẹ́fẹ́ lè fẹ́ kọjá dáadáa.',
          'Yí irúgbìn padà sí àgbàdo tàbí ẹ̀wà ní àsìkò tó ń bọ̀.',
        ],
      },
      ig: {
        diseaseName: 'Ọrịa Early Blight nke Tomato',
        urgencyBanner: 'Ọkwa: Achọpụtala ntụpọ Early Blight n’akwụkwọ tomato dị n’ala. Bepụ ha ma gbochie ya taa.',
        explanation:
          'Ọrịa a bụ fungus na-amalite n’akwụkwọ dị n’ala dị ka ntụpọ ojii gbara okirikiri nwere odo odo n’akụkụ. Ihu igwe dị mmiri na-eme ka ọ gbasaa ngwa ngwa.',
        cureSteps: [
          'Bepụ akwụkwọ ndị dị n’ala nwere ntụpọ ma tụfuo ha n’ebe dị anya n’ugbo.',
          'Fesa ọgwụ na-egbu fungus (dị ka Copper fungicide ma ọ bụ Mancozeb) n’akwụkwọ.',
          'Wụsa mmiri naanị n’ala osisi n’ụtụtụ ka akwụkwọ ghara ịdị mmiri.',
        ],
        preventionSteps: [
          'Kwado osisi tomato na osisi ma jiri ahịhịa kpọrọ nkụ kpuchie ala ka apịtị ghara ifesa n’akwụkwọ.',
          'Hapụ ohere n’etiti osisi ka ikuku na-efe nke ọma.',
          'Gbanwee ihe ọkụkụ gị gaa n’ọka ma ọ bụ agwa n’oge ọzọ.',
        ],
      },
      ha: {
        diseaseName: 'Cutar Early Blight ta Tumatir',
        urgencyBanner: 'Gargaɗi: An ga alamun cutar Early Blight a ganyen tumatir na ƙasa. Yanke su ka fesa magani yau.',
        explanation:
          'Wannan cuta ce ta fungus da ke farawa a ganyen ƙasa da baƙaƙen tabo masu zagaye. Danshi da ruwan da ke fantsama daga ƙasa suna sa ta yaɗu da sauri.',
        cureSteps: [
          'Yanke ganyen ƙasa da ke da tabo a hankali ka jefar da su nesa da gona.',
          'Fesa maganin kashe fungus (kamar Copper fungicide ko Mancozeb) a jikin ganye.',
          'Zuba ruwa a gindin tumatir kawai da safe don ganye ya kasance a bushe.',
        ],
        preventionSteps: [
          'Tallaɓe tumatir da sanda sannan ka rufe ƙasa da busasshiyar ciyawa don hana laka taɓa ganye.',
          'Ba da tazara tsakanin shuka don iska ta riƙa wucewa sosai.',
          'Sauya shuka zuwa masara ko wake a kakar gaba.',
        ],
      },
      pcm: {
        diseaseName: 'Tomato Early Blight',
        urgencyBanner: 'Alert: Tomato Early Blight don start for bottom leaf dem. Cut dem comot spray medicine today!',
        explanation:
          'Dis na fungal sickness wey dey start for down leaf as brown-black round spot with yellow edge. Rain and water wey dey splash from ground dey make am spread fast.',
        cureSteps: [
          'Cut di bottom leaf dem wey get spot comot, throway dem far from farm.',
          'Spray copper fungicide or Mancozeb well well for di tomato leaf dem.',
          'Pour water for only di root side for morning time, no wet di leaf.',
        ],
        preventionSteps: [
          'Tie tomato stick make e stand up, put dry grass for ground make sand no splash on leaf.',
          'Give space between plant dem make breeze dey blow pass.',
          'Next season plant maize or beans for dat spot first before tomato.',
        ],
      },
    },
  },

  maize_leaf_blight: {
    id: 'maize_leaf_blight',
    crop: 'Maize',
    scientificName: 'Exserohilum turcicum',
    pathogenType: 'Fungal',
    defaultSeverity: 'Early Stage',
    sampleImage: '/samples/maize_leaf_blight.jpg',
    translations: {
      en: {
        diseaseName: 'Northern Corn Leaf Blight',
        urgencyBanner: 'Alert: Early Leaf Blight lesions detected on your maize plot. Act now to protect cob filling.',
        explanation:
          'Northern Corn Leaf Blight causes long, cigar-shaped gray-green lesions on maize leaves. If it reaches the upper leaves before tasseling, it cuts photosynthesis and shrinks maize cobs.',
        cureSteps: [
          'Remove heavily infected lower leaves if caught on a small plot to slow spore spread.',
          'Apply a broad-spectrum foliar fungicide (Azoxystrobin or Propiconazole) if more than 10% of plants show lesions.',
          'Ensure balanced potassium and nitrogen nutrition to help plants resist lesion expansion.',
        ],
        preventionSteps: [
          'Choose blight-tolerant hybrid maize seeds for your ecological zone.',
          'Plow under or remove infected crop residue after harvest so the fungus does not survive.',
          'Rotate maize with cowpea, soybean, or groundnut next planting season.',
        ],
      },
      yo: {
        diseaseName: 'Àrùn Ewé Àgbàdo (Leaf Blight)',
        urgencyBanner: 'Ìkìlọ̀: Àrùn ewé àgbàdo ti bẹ̀rẹ̀ lórí oko rẹ. Gbésẹ̀ kíákíá kí àgbàdo lè so dáadáa.',
        explanation:
          'Àrùn yìí máa ń fa àmì gígùn bí ewé gbígbẹ lórí ewé àgbàdo. Tí ó bá dé òkè igi àgbàdo kí ó tó yọ irùngbọ̀n, ọmọ àgbàdo kò ní tóbi.',
        cureSteps: [
          'Yọ àwọn ewé ìsàlẹ̀ tí ó ní àrùn púpọ̀ kúrò kí o sì kó wọn kúrò lórí oko.',
          'Fọ́n oògùn apakòkòrò olú (fungicide bíi Azoxystrobin) tí àrùn bá ti hàn lára ọ̀pọ̀ igi.',
          'Fi ajílẹ̀ tó pé sí i kí igi àgbàdo lè ní agbára láti kọjú àrùn.',
        ],
        preventionSteps: [
          'Ra irúgbìn àgbàdo tó lágbára tí kò kì í tètè kó àrùn ewé.',
          'Lẹ́yìn ìkórè, kó pápá àgbàdo tó ní àrùn kúrò tàbí kí o rọ́ wọn mọ́ ilẹ̀.',
          'Gbìn ẹ̀wà tàbí ẹ̀pà sí ilẹ̀ náà ní àsìkò tó ń bọ̀.',
        ],
      },
      ig: {
        diseaseName: 'Ọrịa Akwụkwọ Ọka (Leaf Blight)',
        urgencyBanner: 'Ọkwa: Achọpụtala ọrịa Leaf Blight n’ugbo ọka gị. Mee ihe ngwa ngwa iji chekwaa mkpụrụ ọka.',
        explanation:
          'Ọrịa a na-eme ka akwụkwọ ọka nwee ogologo ntụpọ ntụ ntụ. Ọ bụrụ na ọ rute n’elu tupu ọka amịta, mkpụrụ ọka agaghị ebu ibu.',
        cureSteps: [
          'Wepụ akwụkwọ dị n’ala nwere ọrịa a ma tụfuo ha n’ebe dị anya.',
          'Fesa ọgwụ fungicide (dị ka Azoxystrobin ma ọ bụ Propiconazole) ma ọ bụrụ na ọ na-agbasa.',
          'Tinye fatịlaịza kwesịrị ekwesị iji mee ka ọka sie ike.',
        ],
        preventionSteps: [
          'Jiri mkpụrụ ọka na-eguzogide ọrịa kụọ n’oge ọzọ.',
          'Kpọọ ma ọ bụ kpochie ahịhịa ọka ochie mgbe e wechara ihe ubi.',
          'Gbanwee gaa n’agwa ma ọ bụ ahụekere n’oge ọkụkụ na-abịa.',
        ],
      },
      ha: {
        diseaseName: 'Cutar Ganyen Masara (Leaf Blight)',
        urgencyBanner: 'Gargaɗi: An gano cutar ganyen masara a gonarka. Ɗauki mataki yanzu don kare girman zaren masara.',
        explanation:
          'Wannan cuta tana sa dogayen tabo masu launin toka a kan ganyen masara. Idan ta kai saman ganye kafin ta yi toka, masarar ba za ta cika da kyau ba.',
        cureSteps: [
          'Cire ganyen ƙasa da cutar ta kama sosai idan ƙaramin fili ne.',
          'Fesa maganin fungus (kamar Azoxystrobin ko Propiconazole) idan shuka da yawa sun nuna alama.',
          'Saka takin zamani mai kyau don ƙarfafa masarar.',
        ],
        preventionSteps: [
          'Zaɓi irin masara mai jure cutar ganye a kakar gaba.',
          'Kwashe ko binne ciyawar masara bayan girbi don kada cutar ta rage.',
          'Sauya shuka zuwa wake ko gyaɗa a shekara mai zuwa.',
        ],
      },
      pcm: {
        diseaseName: 'Maize Leaf Blight',
        urgencyBanner: 'Alert: Leaf Blight don show for your maize leaf. Act quick make e no spoil your corn harvest!',
        explanation:
          'Dis sickness dey draw long dry gray line for maize leaf. If e climb reach top leaf before corn bring out hair, di corn cob go small.',
        cureSteps: [
          'Pull di down leaf dem wey don get plenty mark comot carry go far.',
          'Spray fungicide medicine (like Azoxystrobin) if e don touch plenty stand.',
          'Give your maize good fertilizer make di plant strong.',
        ],
        preventionSteps: [
          'Buy improved maize seed wey no dey catch leaf blight.',
          'After harvest, clear or plow all old maize stalk enter ground.',
          'Next season plant beans or groundnut for dat land first.',
        ],
      },
    },
  },

  cocoa_black_pod: {
    id: 'cocoa_black_pod',
    crop: 'Cocoa',
    scientificName: 'Phytophthora megakarya',
    pathogenType: 'Oomycete (Water Mold)',
    defaultSeverity: 'Moderate',
    sampleImage: '/samples/tomato_early_blight.jpg',
    translations: {
      en: {
        diseaseName: 'Cocoa Black Pod Disease',
        urgencyBanner: 'Alert: Black Pod infection detected on cocoa pods. Harvest ripe pods and remove black pods today.',
        explanation:
          'Black Pod spreads rapidly during heavy rains, turning pods dark brown or black and rotting the cocoa beans inside.',
        cureSteps: [
          'Remove and bury all infected black pods outside the plantation immediately.',
          'Harvest all healthy ripe pods promptly before the infection reaches them.',
          'Spray recommended copper-based fungicide on healthy developing pods every 3 weeks during wet season.',
        ],
        preventionSteps: [
          'Prune shade trees and cocoa branches to allow sunlight and air circulation.',
          'Keep the farm floor clean of fallen husks and weeds.',
          'Improve drainage so rainwater does not pool around cocoa trunks.',
        ],
      },
      yo: {
        diseaseName: 'Àrùn Pọ́ọ̀dù Dúdú ti Kòkó (Black Pod)',
        urgencyBanner: 'Ìkìlọ̀: Àrùn pọ́ọ̀dù dúdú ti bẹ̀rẹ̀ lára kòkó rẹ. Kó kòkó tó pọ́n kí o sì ya àwọn tó bàjẹ́ kúrò lónìí.',
        explanation:
          'Àrùn Pọ́ọ̀dù Dúdú máa ń tàn kálẹ̀ kíákíá ní àsìkò òjò, ó máa ń sọ kòkó di dúdú ó sì máa ń ba hóró kòkó inú rẹ̀ jẹ́.',
        cureSteps: [
          'Ya gbogbo kòkó dúdú tó ti bàjẹ́ kúrò lẹ́sẹ̀kẹsẹ̀ kí o sì bo wọ́n mọ́lẹ̀ lẹ́yìn oko.',
          'Kó gbogbo kòkó tó ti pọ́n tí àrùn kò tíì dé ọ̀dọ̀ rẹ̀ kíákíá.',
          'Fọ́n oògùn copper fungicide sí ara àwọn kòkó tó ṣẹ̀ṣẹ̀ ń dàgbà ní ọ̀sẹ̀ mẹ́ta-mẹ́ta.',
        ],
        preventionSteps: [
          'Rẹ́ àwọn ẹ̀ka igi kòkó àti igi òjìji kí oòrùn àti afẹ́fẹ́ lè wọ inú oko.',
          'Mú èèpo kòkó àti koríko kúrò lórí ilẹ̀ oko.',
          'Ṣe ọ̀nà omi kí omi òjò má baà dúró sí ìdí igi kòkó.',
        ],
      },
      ig: {
        diseaseName: 'Ọrịa Black Pod nke Koko',
        urgencyBanner: 'Ọkwa: Achọpụtala ọrịa Black Pod n’ugbo koko gị. Ghọrọ koko chara acha ma wepụ ndị ojii taa.',
        explanation:
          'Black Pod na-agbasa ngwa ngwa n’oge mmiri ozuzo, na-eme ka mkpụrụ koko gbaa ojii ma ree n’ime.',
        cureSteps: [
          'Wepụ ma lie mkpụrụ koko ojii niile n’èzí ugbo ozugbo.',
          'Ghọrọ mkpụrụ koko chara acha dị mma tupu ọrịa erute ha.',
          'Fesa ọgwụ copper fungicide n’elu mkpụrụ koko dị mma kwa izu atọ n’oge mmiri.',
        ],
        preventionSteps: [
          'Bepụ alaka osisi ndo ka anwụ na ikuku na-abanye n’ugbo.',
          'Deba ala ugbo ọcha pụọ na mkpo koko na ahịhịa.',
          'Mee ka mmiri na-asọpụ n’ugbo nke ọma.',
        ],
      },
      ha: {
        diseaseName: 'Cutar Baƙin Koko (Black Pod)',
        urgencyBanner: 'Gargaɗi: An gano cutar Black Pod a gonar koko. Cire masu baƙi ka girbe nunannun yau.',
        explanation:
          'Cutar Black Pod tana yaɗuwa da sauri lokacin damina, tana maida koko baƙi kuma tana lalata ƙwayoyin ciki.',
        cureSteps: [
          'Cire duk kokon da ya zama baƙi ka binne su a wajen gona nan da nan.',
          'Girbe dukkan nunannun koko masu lafiya kafin cutar ta kama su.',
          'Fesa maganin copper fungicide a jikin koko masu tasowa duk bayan mako uku.',
        ],
        preventionSteps: [
          'Rage rassan bishiyar inuwa don rana da iska su shiga gona.',
          'Tsaftace ƙasan gona daga bawo da ciyawa.',
          'Buɗe magudanar ruwa don ruwan sama kada ya taru.',
        ],
      },
      pcm: {
        diseaseName: 'Cocoa Black Pod Disease',
        urgencyBanner: 'Alert: Black Pod don catch some cocoa pod for your farm. Pluck ripe ones and comot black ones today!',
        explanation:
          'Black Pod dey spread fast for rainy season, e dey turn cocoa pod black and rot di seed inside.',
        cureSteps: [
          'Pluck all black pod comot sharp sharp go bury dem outside farm.',
          'Harvest all healthy ripe cocoa quick before di sickness reach dem.',
          'Spray copper fungicide for healthy small pods every 3 weeks for rain time.',
        ],
        preventionSteps: [
          'Trim branch dem make sun and breeze enter di cocoa farm well.',
          'Keep farm ground clean, comot old pod shell and weed.',
          'Make drainage make rain water no stand for cocoa root.',
        ],
      },
    },
  },

  healthy: {
    id: 'healthy',
    crop: 'Crop',
    scientificName: 'Healthy Foliage',
    pathogenType: 'None Detected',
    defaultSeverity: 'Healthy',
    sampleImage: '/samples/cassava_mosaic.jpg',
    translations: {
      en: {
        diseaseName: 'Healthy Plant — No Disease Detected',
        urgencyBanner: 'Good news: Your crop looks healthy! Keep up your regular farm inspection routine.',
        explanation:
          'No visible signs of fungal lesions, viral mottling, or pest damage were found in this scan.',
        cureSteps: ['No treatment needed at this time. Continue normal watering and nutrient management.'],
        preventionSteps: [
          'Continue weekly walk-through checks, especially after heavy rainfall.',
          'Keep farm borders weed-free to prevent pest buildup.',
        ],
      },
      yo: {
        diseaseName: 'Igi Tó Dára — Kò Sí Àrùn Kankan',
        urgencyBanner: 'Ìròyìn ayọ̀: Ewéko rẹ wà ní àlàáfíà! Máa tẹ̀síwájú láti máa ṣàyẹ̀wò oko rẹ.',
        explanation: 'A kò rí àmì àrùn kankan lára ewé yìí.',
        cureSteps: ['Kò sí oògùn kankan tí o nílò báyìí. Máa tọ́jú oko rẹ bíi ti tẹ́lẹ̀.'],
        preventionSteps: ['Máa ṣàyẹ̀wò oko rẹ lọ́sọ̀ọ̀sẹ̀, pàápàá lẹ́yìn òjò.'],
      },
      ig: {
        diseaseName: 'Osisi Dị Mma — Enweghị Ọrịa',
        urgencyBanner: 'Ozi ọma: Osisi gị dị mma! Gaa n’ihu na-eleba anya n’ugbo gị.',
        explanation: 'Enweghị akara ọrịa ọ bụla n’akwụkwọ a.',
        cureSteps: ['Ọ dịghị ọgwụ achọrọ ugbu a. Gaa n’ihu na-elekọta ugbo gị nke ọma.'],
        preventionSteps: ['Na-enyocha ugbo gị kwa izu, karịsịa mgbe mmiri zoro.'],
      },
      ha: {
        diseaseName: 'Shuka Mai Lafiya — Babu Cuta',
        urgencyBanner: 'Albishir: Shukarka tana cikin ƙoshin lafiya! Ci gaba da duba gona akai-akai.',
        explanation: 'Ba a ga alamun cuta ko kwari a jikin wannan ganye ba.',
        cureSteps: ['Ba a buƙatar magani a yanzu. Ci gaba da kula da shuka kamar yadda aka saba.'],
        preventionSteps: ['Ci gaba da duba gona kowane mako, musamman bayan ruwan sama.'],
      },
      pcm: {
        diseaseName: 'Healthy Plant — No Sickness Found',
        urgencyBanner: 'Good news: Your plant dey kampe! Continue to dey check your farm every week.',
        explanation: 'We no see any sign of disease or insect damage for dis leaf.',
        cureSteps: ['No medicine needed right now. Continue normal farm care.'],
        preventionSteps: ['Keep checking your farm every week, especially after heavy rain.'],
      },
    },
  },
};
