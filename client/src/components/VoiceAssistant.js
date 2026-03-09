import React, { useState } from 'react';
import axios from 'axios';
import './VoiceAssistant.css';

function VoiceAssistant({ setCurrentPage }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [language, setLanguage] = useState('en-US');

  const startListening = () => {
    // Check if browser supports Web Speech API
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Your browser does not support speech recognition. Please use Chrome or Edge.');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript('');
      setResponse('');
    };

    recognition.onresult = (event) => {
      const speechResult = event.results[0][0].transcript;
      setTranscript(speechResult);
      generateResponse(speechResult);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      alert('Error: ' + event.error);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const generateResponse = (query) => {
    // Simple keyword-based response system with multilingual support
    const lowerQuery = query.toLowerCase();
    let responseText = '';

    // Determine response language
    const langCode = language.split('-')[0]; // 'en', 'te', or 'hi'

    const responses = {
      yellow: {
        en: 'Yellow leaves may indicate nitrogen deficiency. Apply Urea fertilizer at 50kg per acre. Also check for pests and ensure proper watering.',
        te: 'పసుపు ఆకులు నత్రజని లోపాన్ని సూచిస్తాయి. ఎకరాకు 50 కిలోల యూరియా ఎరువు వేయండి. పురుగుల కోసం తనిఖీ చేయండి మరియు సరైన నీటిపారుదల నిర్ధారించండి.',
        hi: 'पीली पत्तियां नाइट्रोजन की कमी का संकेत हो सकती हैं। प्रति एकड़ 50 किलो यूरिया खाद डालें। कीटों की जांच करें और उचित पानी सुनिश्चित करें।'
      },
      spot: {
        en: 'Brown spots on leaves indicate fungal disease. Apply Mancozeb fungicide at 2g per liter. Remove infected leaves and ensure good air circulation.',
        te: 'ఆకులపై గోధుమ మచ్చలు శిలీంధ్ర వ్యాధిని సూచిస్తాయి. లీటరుకు 2 గ్రాముల మాంకోజెబ్ శిలీంధ్రనాశిని వర్తించండి. సోకిన ఆకులను తొలగించండి మరియు మంచి గాలి ప్రసరణను నిర్ధారించండి.',
        hi: 'पत्तियों पर भूरे धब्बे फंगल रोग का संकेत देते हैं। प्रति लीटर 2 ग्राम मैनकोजेब फफूंदनाशक लगाएं। संक्रमित पत्तियों को हटाएं और अच्छा वायु संचार सुनिश्चित करें।'
      },
      fertilizer: {
        en: 'For general crop health, use NPK 10-26-26 at 40-50kg per acre. Apply in split doses for better results.',
        te: 'సాధారణ పంట ఆరోగ్యం కోసం, ఎకరాకు 40-50 కిలోల NPK 10-26-26 ఉపయోగించండి. మంచి ఫలితాల కోసం విభజిత మోతాదులలో వర్తించండి.',
        hi: 'सामान्य फसल स्वास्थ्य के लिए, प्रति एकड़ 40-50 किलो NPK 10-26-26 का उपयोग करें। बेहतर परिणामों के लिए विभाजित खुराक में लगाएं।'
      },
      pest: {
        en: 'For pest control, use Chlorpyrifos at 2ml per liter. Spray early morning or evening. Wear protective gear.',
        te: 'పురుగుల నియంత్రణ కోసం, లీటరుకు 2 మి.లీ క్లోర్పైరిఫాస్ ఉపయోగించండి. తెల్లవారుజామున లేదా సాయంత్రం స్ప్రే చేయండి. రక్షణ దుస్తులు ధరించండి.',
        hi: 'कीट नियंत्रण के लिए, प्रति लीटर 2 मिली क्लोरपाइरीफॉस का उपयोग करें। सुबह जल्दी या शाम को स्प्रे करें। सुरक्षात्मक गियर पहनें।'
      },
      default: {
        en: 'I can help you with crop diseases, fertilizers, and pest control. Please ask about specific symptoms or problems.',
        te: 'నేను పంట వ్యాధులు, ఎరువులు మరియు పురుగుల నియంత్రణలో మీకు సహాయం చేయగలను. దయచేసి నిర్దిష్ట లక్షణాలు లేదా సమస్యల గురించి అడగండి.',
        hi: 'मैं फसल रोगों, उर्वरकों और कीट नियंत्रण में आपकी मदद कर सकता हूं। कृपया विशिष्ट लक्षणों या समस्याओं के बारे में पूछें।'
      }
    };

    if (lowerQuery.includes('yellow') || lowerQuery.includes('పసుపు') || lowerQuery.includes('पीला')) {
      responseText = responses.yellow[langCode];
    } else if (lowerQuery.includes('spot') || lowerQuery.includes('మచ్చ') || lowerQuery.includes('धब्बे') || lowerQuery.includes('brown')) {
      responseText = responses.spot[langCode];
    } else if (lowerQuery.includes('fertilizer') || lowerQuery.includes('ఎరువు') || lowerQuery.includes('उर्वरक')) {
      responseText = responses.fertilizer[langCode];
    } else if (lowerQuery.includes('pest') || lowerQuery.includes('పురుగు') || lowerQuery.includes('कीट') || lowerQuery.includes('insect')) {
      responseText = responses.pest[langCode];
    } else {
      responseText = responses.default[langCode];
    }

    setResponse(responseText);
    speakResponse(responseText);
  };

  const speakResponse = async (text) => {
    if (!text) return;
    
    const langCode = language.split('-')[0]; // 'en', 'te', or 'hi'
    
    // For Telugu and Hindi, use backend TTS
    if (langCode === 'te' || langCode === 'hi') {
      try {
        const response = await axios.post('http://localhost:5000/api/scan/tts', 
          { text, lang: langCode },
          { responseType: 'blob' }
        );
        
        const audioBlob = new Blob([response.data], { type: 'audio/mpeg' });
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        
        audio.onended = () => {
          URL.revokeObjectURL(audioUrl);
        };
        
        audio.onerror = (e) => {
          console.error('Audio playback error:', e);
          URL.revokeObjectURL(audioUrl);
          // Fallback to Web Speech API
          speakWithWebSpeech(text, language);
        };
        
        audio.play().catch(err => {
          console.error('Audio play error:', err);
          URL.revokeObjectURL(audioUrl);
          speakWithWebSpeech(text, language);
        });
        
      } catch (error) {
        console.error('Backend TTS error:', error);
        speakWithWebSpeech(text, language);
      }
    } else {
      speakWithWebSpeech(text, language);
    }
  };

  const speakWithWebSpeech = (text, lang) => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    
    // Get available voices
    const voices = window.speechSynthesis.getVoices();
    
    // Try to find the best matching voice
    let selectedVoice = voices.find(voice => voice.lang === lang);
    
    if (!selectedVoice) {
      const langPrefix = lang.split('-')[0];
      selectedVoice = voices.find(voice => voice.lang.startsWith(langPrefix));
    }
    
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      console.log(`🔊 Voice Assistant using: ${selectedVoice.name} (${selectedVoice.lang})`);
    } else {
      console.log(`⚠️ No native ${lang} voice found. Using default voice.`);
    }
    
    utterance.rate = 0.75;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    utterance.onerror = (e) => {
      // Don't log error if speech was interrupted or canceled (user stopped it)
      if (e.error !== 'interrupted' && e.error !== 'canceled') {
        console.error('Speech synthesis error:', e.error);
      }
    };
    
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="container">
      <button className="back-button" onClick={() => setCurrentPage('home')}>
        ← Back
      </button>

      <div className="header">
        <h1>🎙 Voice Assistant</h1>
        <p>Ask your farming questions in your language</p>
        <p style={{fontSize: '0.9rem', color: '#666'}}>
          🤖 Powered by Web Speech API (Free & Browser-based)
        </p>
      </div>

      <div className="voice-container">
        <div className="language-selector">
          <label>Select Language:</label>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="en-US">English</option>
            <option value="te-IN">Telugu (తెలుగు)</option>
            <option value="hi-IN">Hindi (हिंदी)</option>
          </select>
        </div>

        <div className="mic-section">
          <button
            className={`mic-button ${isListening ? 'listening' : ''}`}
            onClick={startListening}
            disabled={isListening}
          >
            <span className="mic-icon">🎤</span>
            {isListening ? 'Listening...' : 'Tap to Speak'}
          </button>
        </div>

        {transcript && (
          <div className="transcript-section">
            <h3>You said:</h3>
            <p className="transcript">{transcript}</p>
          </div>
        )}

        {response && (
          <div className="response-section">
            <h3>Assistant's Response:</h3>
            <div className="response-card">
              <p>{response}</p>
              <button className="speak-button" onClick={() => speakResponse(response)}>
                🔊 Listen Again
              </button>
            </div>
          </div>
        )}

        <div className="tips-section">
          <h4>💡 Try asking:</h4>
          <ul>
            <li>"My leaves are turning yellow"</li>
            <li>"I see brown spots on leaves"</li>
            <li>"Which fertilizer should I use?"</li>
            <li>"How to control pests?"</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default VoiceAssistant;
