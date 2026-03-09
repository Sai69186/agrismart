# Comprehensive Plant Disease Database
COMPREHENSIVE_DISEASE_DB = {
    'Tomato_Early_Blight': {
        'crop': 'Tomato',
        'en': {
            'name': 'Tomato Early Blight',
            'description': 'Fungal disease caused by Alternaria solani affecting older leaves.',
            'symptoms': ['Dark brown spots with rings', 'Yellowing around spots', 'Leaf drop', 'Stem cankers'],
            'pesticides': [
                {
                    'name': 'Chlorothalonil 75% WP', 
                    'image': 'https://via.placeholder.com/150/27ae60/ffffff?text=Chlorothalonil',
                    'dosage': '2g/liter water', 
                    'application': 'Foliar spray on both leaf surfaces', 
                    'frequency': 'Every 7 days', 
                    'precautions': 'Wear protective gear, avoid spraying during flowering', 
                    'timing': 'Early morning or late evening'
                },
                {
                    'name': 'Mancozeb 75% WP', 
                    'image': 'https://via.placeholder.com/150/3498db/ffffff?text=Mancozeb',
                    'dosage': '2.5g/liter water', 
                    'application': 'Complete plant coverage spray', 
                    'frequency': 'Every 10 days', 
                    'precautions': 'Avoid skin contact, keep away from water sources', 
                    'timing': 'When dew has dried'
                }
            ],
            'fertilizers': [
                {'name': 'NPK 19-19-19', 'dosage': '5g per plant', 'application': 'Apply around plant base', 'frequency': 'Every 15 days'},
                {'name': 'Calcium Nitrate', 'dosage': '3g per plant', 'application': 'Foliar spray', 'frequency': 'Weekly'}
            ],
            'prevention': ['Crop rotation every season', 'Remove infected plant debris', 'Maintain 2-3 feet spacing', 'Use drip irrigation']
        },
        'te': {
            'name': 'టమాటో ప్రారంభ మచ్చ వ్యాధి',
            'description': 'ఆల్టర్నేరియా సోలానీ వల్ల కలిగే శిలీంధ్ర వ్యాధి.',
            'symptoms': ['వలయాలతో ముదురు గోధుమ మచ్చలు', 'మచ్చల చుట్టూ పసుపు రంగు', 'ఆకు రాలుట', 'కాండం క్యాంకర్లు'],
            'pesticides': [
                {'name': 'క్లోరోథలోనిల్ 75% WP', 'dosage': 'లీటరు నీటికి 2గ్రా', 'application': 'ఆకుల రెండు వైపులా స్ప్రే', 'frequency': 'ప్రతి 7 రోజులు', 'precautions': 'రక్షణ దుస్తులు ధరించండి', 'timing': 'తెల్లవారుజామున లేదా సాయంత్రం'},
                {'name': 'మాంకోజెబ్ 75% WP', 'dosage': 'లీటరు నీటికి 2.5గ్రా', 'application': 'పూర్తి మొక్క కవరేజ్', 'frequency': 'ప్రతి 10 రోజులు', 'precautions': 'చర్మ సంపర్కం నివారించండి', 'timing': 'మంచు ఆరిన తర్వాత'}
            ],
            'fertilizers': [
                {'name': 'NPK 19-19-19', 'dosage': 'మొక్కకు 5గ్రా', 'application': 'మొక్క చుట్టూ వేయండి', 'frequency': 'ప్రతి 15 రోజులు'},
                {'name': 'కాల్షియం నైట్రేట్', 'dosage': 'మొక్కకు 3గ్రా', 'application': 'ఆకు స్ప్రే', 'frequency': 'వారానికి ఒకసారి'}
            ],
            'prevention': ['పంట మార్పిడి', 'సోకిన శిధిలాలను తొలగించండి', '2-3 అడుగుల అంతరం', 'డ్రిప్ నీటిపారుదల']
        },
        'hi': {
            'name': 'टमाटर प्रारंभिक अंगमारी',
            'description': 'अल्टरनेरिया सोलानी के कारण होने वाला कवक रोग।',
            'symptoms': ['वलयों के साथ गहरे भूरे धब्बे', 'धब्बों के चारों ओर पीलापन', 'पत्ती गिरना', 'तने पर कैंकर'],
            'pesticides': [
                {'name': 'क्लोरोथैलोनिल 75% WP', 'dosage': 'लीटर पानी में 2ग्रा', 'application': 'पत्तियों की दोनों सतहों पर स्प्रे', 'frequency': 'हर 7 दिन', 'precautions': 'सुरक्षात्मक गियर पहनें', 'timing': 'सुबह जल्दी या देर शाम'},
                {'name': 'मैनकोजेब 75% WP', 'dosage': 'लीटर पानी में 2.5ग्रा', 'application': 'पूर्ण पौधा कवरेज', 'frequency': 'हर 10 दिन', 'precautions': 'त्वचा संपर्क से बचें', 'timing': 'ओस सूखने पर'}
            ],
            'fertilizers': [
                {'name': 'NPK 19-19-19', 'dosage': 'प्रति पौधा 5ग्रा', 'application': 'पौधे के आधार के चारों ओर', 'frequency': 'हर 15 दिन'},
                {'name': 'कैल्शियम नाइट्रेट', 'dosage': 'प्रति पौधा 3ग्रा', 'application': 'पर्णीय स्प्रे', 'frequency': 'साप्ताहिक'}
            ],
            'prevention': ['फसल चक्र', 'संक्रमित मलबा हटाएं', '2-3 फीट दूरी', 'ड्रिप सिंचाई']
        }
    },
    'Rice_Blast': {
        'crop': 'Rice',
        'en': {
            'name': 'Rice Blast Disease',
            'description': 'Serious fungal disease caused by Magnaporthe oryzae affecting rice crops.',
            'symptoms': ['Diamond-shaped lesions on leaves', 'Gray centers with brown margins', 'Neck rot in severe cases', 'Panicle infection'],
            'pesticides': [
                {'name': 'Tricyclazole 75% WP', 'dosage': '0.6g/liter water', 'application': 'Foliar spray covering all leaves', 'frequency': 'Every 10 days', 'precautions': 'Do not spray during rain, avoid drift', 'timing': 'At tillering and booting stage'},
                {'name': 'Carbendazim 50% WP', 'dosage': '1g/liter water', 'application': 'Spray on leaves and panicles', 'frequency': 'Every 15 days', 'precautions': 'Wear mask and gloves', 'timing': 'Early morning or evening'}
            ],
            'fertilizers': [
                {'name': 'Urea', 'dosage': '50kg per acre', 'application': 'Split application in 3 doses', 'frequency': 'At tillering, panicle initiation, flowering'},
                {'name': 'Potash (MOP)', 'dosage': '25kg per acre', 'application': 'Apply before flowering', 'frequency': 'Once per season'}
            ],
            'prevention': ['Use resistant varieties', 'Balanced fertilization - avoid excess nitrogen', 'Proper water management', 'Remove infected stubble after harvest']
        },
        'te': {'name': 'వరి బ్లాస్ట్ వ్యాధి', 'description': 'మాగ్నాపోర్థే ఒరైజే వల్ల కలిగే తీవ్రమైన శిలీంధ్ర వ్యాధి', 'symptoms': ['వజ్రాకార గాయాలు', 'గోధుమ అంచులతో బూడిద కేంద్రాలు', 'మెడ కుళ్ళు', 'పానికిల్ సంక్రమణ'], 'pesticides': [{'name': 'ట్రైసైక్లాజోల్ 75% WP', 'dosage': 'లీటరు నీటికి 0.6గ్రా', 'application': 'అన్ని ఆకులను కప్పే స్ప్రే', 'frequency': 'ప్రతి 10 రోజులు', 'precautions': 'వర్షంలో స్ప్రే చేయవద్దు', 'timing': 'టిల్లరింగ్ మరియు బూటింగ్ దశలో'}], 'fertilizers': [{'name': 'యూరియా', 'dosage': 'ఎకరాకు 50కిలోలు', 'application': '3 డోసులలో విభజించండి', 'frequency': 'టిల్లరింగ్, పానికిల్, పుష్పించే సమయంలో'}], 'prevention': ['నిరోధక రకాలు', 'సమతుల్య ఎరువులు', 'నీటి నిర్వహణ', 'కొయ్యలను తొలగించండి']},
        'hi': {'name': 'धान ब्लास्ट रोग', 'description': 'मैग्नापोर्थे ओरिजे के कारण होने वाला गंभीर कवक रोग', 'symptoms': ['हीरे के आकार के घाव', 'भूरे किनारों के साथ भूरे केंद्र', 'गर्दन सड़न', 'पैनिकल संक्रमण'], 'pesticides': [{'name': 'ट्राइसाइक्लाजोल 75% WP', 'dosage': 'लीटर पानी में 0.6ग्रा', 'application': 'सभी पत्तियों को कवर करते हुए स्प्रे', 'frequency': 'हर 10 दिन', 'precautions': 'बारिश में स्प्रे न करें', 'timing': 'कल्ले और बूटिंग अवस्था में'}], 'fertilizers': [{'name': 'यूरिया', 'dosage': 'प्रति एकड़ 50किलो', 'application': '3 खुराक में विभाजित', 'frequency': 'कल्ले, पैनिकल, फूल आने पर'}], 'prevention': ['प्रतिरोधी किस्में', 'संतुलित उर्वरक', 'जल प्रबंधन', 'ठूंठ हटाएं']}
    },
    'Powdery_Mildew': {
        'crop': 'Multiple crops',
        'en': {
            'name': 'Powdery Mildew',
            'description': 'Fungal disease causing white powdery coating on leaves and stems.',
            'symptoms': ['White powdery patches on leaves', 'Leaf curling and distortion', 'Stunted growth', 'Premature leaf drop'],
            'pesticides': [
                {'name': 'Sulfur 80% WP', 'dosage': '3g/liter water', 'application': 'Dust or spray on affected parts', 'frequency': 'Every 7-10 days', 'precautions': 'Do not apply in hot weather above 35°C', 'timing': 'Early morning'},
                {'name': 'Hexaconazole 5% EC', 'dosage': '2ml/liter water', 'application': 'Thorough spray coverage', 'frequency': 'Every 15 days', 'precautions': 'Avoid contact with eyes', 'timing': 'Evening time'}
            ],
            'fertilizers': [
                {'name': 'Potassium Sulphate', 'dosage': '10g per plant', 'application': 'Soil application', 'frequency': 'Every 20 days'},
                {'name': 'Micronutrient Mix', 'dosage': '2g/liter', 'application': 'Foliar spray', 'frequency': 'Every 15 days'}
            ],
            'prevention': ['Ensure good air circulation', 'Avoid overhead watering', 'Remove infected plant parts', 'Plant resistant varieties']
        },
        'te': {'name': 'పౌడరీ మిల్డ్యూ', 'description': 'ఆకులు మరియు కాండాలపై తెలుపు పొడి పూత కలిగించే శిలీంధ్ర వ్యాధి', 'symptoms': ['ఆకులపై తెలుపు పొడి మచ్చలు', 'ఆకు వంకర', 'పెరుగుదల ఆగిపోవుట', 'ముందస్తు ఆకు రాలుట'], 'pesticides': [{'name': 'సల్ఫర్ 80% WP', 'dosage': 'లీటరు నీటికి 3గ్రా', 'application': 'ప్రభావిత భాగాలపై స్ప్రే', 'frequency': 'ప్రతి 7-10 రోజులు', 'precautions': '35°C కంటే ఎక్కువ వేడిలో వర్తించవద్దు', 'timing': 'తెల్లవారుజామున'}], 'fertilizers': [{'name': 'పొటాషియం సల్ఫేట్', 'dosage': 'మొక్కకు 10గ్రా', 'application': 'నేల అప్లికేషన్', 'frequency': 'ప్రతి 20 రోజులు'}], 'prevention': ['మంచి గాలి ప్రసరణ', 'ఓవర్‌హెడ్ నీటిపారుదల నివారించండి', 'సోకిన భాగాలను తొలగించండి', 'నిరోధక రకాలు']},
        'hi': {'name': 'पाउडरी मिल्ड्यू', 'description': 'पत्तियों और तनों पर सफेद पाउडर जैसी परत पैदा करने वाला कवक रोग', 'symptoms': ['पत्तियों पर सफेद पाउडर धब्बे', 'पत्ती मुड़ना', 'वृद्धि रुकना', 'समय से पहले पत्ती गिरना'], 'pesticides': [{'name': 'सल्फर 80% WP', 'dosage': 'लीटर पानी में 3ग्रा', 'application': 'प्रभावित भागों पर स्प्रे', 'frequency': 'हर 7-10 दिन', 'precautions': '35°C से अधिक गर्मी में न लगाएं', 'timing': 'सुबह जल्दी'}], 'fertilizers': [{'name': 'पोटेशियम सल्फेट', 'dosage': 'प्रति पौधा 10ग्रा', 'application': 'मिट्टी में डालें', 'frequency': 'हर 20 दिन'}], 'prevention': ['अच्छा वायु संचार', 'ओवरहेड पानी से बचें', 'संक्रमित भाग हटाएं', 'प्रतिरोधी किस्में']}
    },
    'Bacterial_Leaf_Spot': {
        'crop': 'Tomato/Pepper',
        'en': {
            'name': 'Bacterial Leaf Spot',
            'description': 'Bacterial disease causing dark spots with yellow halos on leaves.',
            'symptoms': ['Small dark spots with yellow halos', 'Leaf yellowing', 'Fruit spots', 'Defoliation'],
            'pesticides': [
                {'name': 'Copper Hydroxide 77% WP', 'dosage': '3g/liter water', 'application': 'Spray on leaves and stems', 'frequency': 'Every 7 days', 'precautions': 'Avoid spraying in hot sun', 'timing': 'Early morning'},
                {'name': 'Streptomycin Sulfate', 'dosage': '1g/liter water', 'application': 'Foliar spray', 'frequency': 'Every 10 days', 'precautions': 'Use protective equipment', 'timing': 'Evening'}
            ],
            'fertilizers': [
                {'name': 'Calcium Nitrate', 'dosage': '5g per plant', 'application': 'Soil drench', 'frequency': 'Every 15 days'},
                {'name': 'Potassium Phosphate', 'dosage': '3g/liter', 'application': 'Foliar spray', 'frequency': 'Weekly'}
            ],
            'prevention': ['Use disease-free seeds', 'Avoid overhead irrigation', 'Remove infected plants', 'Sanitize tools']
        },
        'te': {'name': 'బ్యాక్టీరియల్ లీఫ్ స్పాట్', 'description': 'ఆకులపై పసుపు వలయాలతో ముదురు మచ్చలు కలిగించే బ్యాక్టీరియా వ్యాధి', 'symptoms': ['పసుపు వలయాలతో చిన్న ముదురు మచ్చలు', 'ఆకు పసుపు రంగు', 'పండ్ల మచ్చలు', 'ఆకు రాలుట'], 'pesticides': [{'name': 'కాపర్ హైడ్రాక్సైడ్ 77% WP', 'dosage': 'లీటరు నీటికి 3గ్రా', 'application': 'ఆకులు మరియు కాండాలపై స్ప్రే', 'frequency': 'ప్రతి 7 రోజులు', 'precautions': 'వేడి ఎండలో స్ప్రే చేయవద్దు', 'timing': 'తెల్లవారుజామున'}], 'fertilizers': [{'name': 'కాల్షియం నైట్రేట్', 'dosage': 'మొక్కకు 5గ్రా', 'application': 'నేల డ్రెంచ్', 'frequency': 'ప్రతి 15 రోజులు'}], 'prevention': ['వ్యాధి రహిత విత్తనాలు', 'ఓవర్‌హెడ్ నీటిపారుదల నివారించండి', 'సోకిన మొక్కలను తొలగించండి', 'పరికరాలను శుభ్రం చేయండి']},
        'hi': {'name': 'बैक्टीरियल लीफ स्पॉट', 'description': 'पत्तियों पर पीले हेलो के साथ गहरे धब्बे पैदा करने वाला जीवाणु रोग', 'symptoms': ['पीले हेलो के साथ छोटे गहरे धब्बे', 'पत्ती पीली होना', 'फल के धब्बे', 'पत्ती गिरना'], 'pesticides': [{'name': 'कॉपर हाइड्रॉक्साइड 77% WP', 'dosage': 'लीटर पानी में 3ग्रा', 'application': 'पत्तियों और तनों पर स्प्रे', 'frequency': 'हर 7 दिन', 'precautions': 'गर्म धूप में स्प्रे न करें', 'timing': 'सुबह जल्दी'}], 'fertilizers': [{'name': 'कैल्शियम नाइट्रेट', 'dosage': 'प्रति पौधा 5ग्रा', 'application': 'मिट्टी में डालें', 'frequency': 'हर 15 दिन'}], 'prevention': ['रोग मुक्त बीज', 'ओवरहेड सिंचाई से बचें', 'संक्रमित पौधे हटाएं', 'उपकरण साफ करें']}
    },
    'Leaf_Curl': {
        'crop': 'Tomato/Chili',
        'en': {
            'name': 'Leaf Curl Virus',
            'description': 'Viral disease transmitted by whiteflies causing leaf curling and stunting.',
            'symptoms': ['Upward leaf curling', 'Yellowing of leaves', 'Stunted growth', 'Reduced fruit size'],
            'pesticides': [
                {'name': 'Imidacloprid 17.8% SL', 'dosage': '0.5ml/liter water', 'application': 'Spray on leaves to control whiteflies', 'frequency': 'Every 10 days', 'precautions': 'Toxic to bees, avoid flowering period', 'timing': 'Evening'},
                {'name': 'Neem Oil 1500 ppm', 'dosage': '5ml/liter water', 'application': 'Foliar spray', 'frequency': 'Every 7 days', 'precautions': 'Organic option, safe for beneficial insects', 'timing': 'Morning or evening'}
            ],
            'fertilizers': [
                {'name': 'NPK 12-32-16', 'dosage': '10g per plant', 'application': 'Soil application', 'frequency': 'Every 20 days'},
                {'name': 'Micronutrient Mix', 'dosage': '2g/liter', 'application': 'Foliar spray', 'frequency': 'Every 15 days'}
            ],
            'prevention': ['Control whitefly population', 'Use yellow sticky traps', 'Remove infected plants immediately', 'Use virus-resistant varieties']
        },
        'te': {'name': 'లీఫ్ కర్ల్ వైరస్', 'description': 'తెల్ల ఈగల ద్వారా వ్యాపించే వైరల్ వ్యాధి', 'symptoms': ['ఆకు పైకి వంగడం', 'ఆకుల పసుపు రంగు', 'పెరుగుదల ఆగిపోవుట', 'పండ్ల పరిమాణం తగ్గుట'], 'pesticides': [{'name': 'ఇమిడాక్లోప్రిడ్ 17.8% SL', 'dosage': 'లీటరు నీటికి 0.5మి.లీ', 'application': 'తెల్ల ఈగలను నియంత్రించడానికి స్ప్రే', 'frequency': 'ప్రతి 10 రోజులు', 'precautions': 'తేనెటీగలకు విషపూరితం', 'timing': 'సాయంత్రం'}], 'fertilizers': [{'name': 'NPK 12-32-16', 'dosage': 'మొక్కకు 10గ్రా', 'application': 'నేల అప్లికేషన్', 'frequency': 'ప్రతి 20 రోజులు'}], 'prevention': ['తెల్ల ఈగల జనాభాను నియంత్రించండి', 'పసుపు స్టిక్కీ ట్రాప్‌లు', 'సోకిన మొక్కలను వెంటనే తొలగించండి', 'వైరస్ నిరోధక రకాలు']},
        'hi': {'name': 'लीफ कर्ल वायरस', 'description': 'सफेद मक्खियों द्वारा फैलने वाला वायरल रोग', 'symptoms': ['पत्ती ऊपर की ओर मुड़ना', 'पत्तियों का पीलापन', 'वृद्धि रुकना', 'फल का आकार कम होना'], 'pesticides': [{'name': 'इमिडाक्लोप्रिड 17.8% SL', 'dosage': 'लीटर पानी में 0.5मि.ली', 'application': 'सफेद मक्खियों को नियंत्रित करने के लिए स्प्रे', 'frequency': 'हर 10 दिन', 'precautions': 'मधुमक्खियों के लिए विषाक्त', 'timing': 'शाम'}], 'fertilizers': [{'name': 'NPK 12-32-16', 'dosage': 'प्रति पौधा 10ग्रा', 'application': 'मिट्टी में डालें', 'frequency': 'हर 20 दिन'}], 'prevention': ['सफेद मक्खी नियंत्रण', 'पीले चिपचिपे जाल', 'संक्रमित पौधे तुरंत हटाएं', 'वायरस प्रतिरोधी किस्में']}
    },
    'Healthy': {
        'crop': 'All',
        'en': {
            'name': 'Healthy Plant',
            'description': 'Your plant appears healthy with no visible disease symptoms. Continue good agricultural practices.',
            'symptoms': ['Vibrant green leaves', 'No spots or lesions', 'Good growth rate', 'Normal appearance'],
            'pesticides': [],
            'fertilizers': [
                {'name': 'NPK 10-26-26', 'dosage': '40-50kg per acre', 'application': 'Broadcast and incorporate into soil', 'frequency': 'Once per season at planting'},
                {'name': 'Organic Compost', 'dosage': '2-3 tons per acre', 'application': 'Mix with soil before planting', 'frequency': 'Once per season'}
            ],
            'prevention': ['Regular monitoring for pests', 'Maintain proper watering schedule', 'Ensure balanced fertilization', 'Keep field clean and weed-free', 'Practice crop rotation']
        },
        'te': {'name': 'ఆరోగ్యకరమైన మొక్క', 'description': 'మీ మొక్క ఆరోగ్యంగా ఉంది. మంచి వ్యవసాయ పద్ధతులను కొనసాగించండి.', 'symptoms': ['పచ్చని ఆకులు', 'మచ్చలు లేవు', 'మంచి పెరుగుదల', 'సాధారణ రూపం'], 'pesticides': [], 'fertilizers': [{'name': 'NPK 10-26-26', 'dosage': 'ఎకరాకు 40-50కిలోలు', 'application': 'నేలలో కలపండి', 'frequency': 'సీజన్‌కు ఒకసారి'}], 'prevention': ['క్రమం తప్పకుండా పర్యవేక్షణ', 'సరైన నీటిపారుదల', 'సమతుల్య ఎరువులు', 'పొలం శుభ్రంగా ఉంచండి', 'పంట మార్పిడి']},
        'hi': {'name': 'स्वस्थ पौधा', 'description': 'आपका पौधा स्वस्थ है। अच्छी कृषि पद्धतियां जारी रखें।', 'symptoms': ['हरी पत्तियां', 'कोई धब्बे नहीं', 'अच्छी वृद्धि', 'सामान्य दिखावट'], 'pesticides': [], 'fertilizers': [{'name': 'NPK 10-26-26', 'dosage': 'प्रति एकड़ 40-50किलो', 'application': 'मिट्टी में मिलाएं', 'frequency': 'सीजन में एक बार'}], 'prevention': ['नियमित निगरानी', 'उचित पानी', 'संतुलित उर्वरक', 'खेत साफ रखें', 'फसल चक्र']}
    }
}

DISEASE_MAPPING = {
    'Early Blight': 'Tomato_Early_Blight',
    'Rice Blast': 'Rice_Blast',
    'Powdery Mildew': 'Powdery_Mildew',
    'Bacterial Leaf Spot': 'Bacterial_Leaf_Spot',
    'Leaf Curl': 'Leaf_Curl',
    'Healthy': 'Healthy',
    # Additional mappings for API results
    'blight': 'Tomato_Early_Blight',
    'blast': 'Rice_Blast',
    'mildew': 'Powdery_Mildew',
    'bacterial': 'Bacterial_Leaf_Spot',
    'curl': 'Leaf_Curl',
    'spot': 'Bacterial_Leaf_Spot'
}

