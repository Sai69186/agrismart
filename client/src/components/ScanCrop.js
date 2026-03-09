import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './ScanCrop.css';

function ScanCrop({ setCurrentPage }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('en');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAudio, setCurrentAudio] = useState(null);
  const shouldStopRef = useRef(false);

  // Load speech synthesis voices on component mount
  useEffect(() => {
    if ('speechSynthesis' in window) {
      // Load voices
      let voices = window.speechSynthesis.getVoices();
      
      // Some browsers load voices asynchronously
      if (voices.length === 0) {
        window.speechSynthesis.onvoiceschanged = () => {
          voices = window.speechSynthesis.getVoices();
          console.log(`🔊 Loaded ${voices.length} voices`);
          
          // Check for Telugu and Hindi voices
          const hasTeluguVoice = voices.some(v => v.lang.startsWith('te'));
          const hasHindiVoice = voices.some(v => v.lang.startsWith('hi'));
          
          if (!hasTeluguVoice || !hasHindiVoice) {
            console.log('💡 TIP: For better Telugu/Hindi pronunciation, install language packs:');
            console.log('   Windows: Settings > Time & Language > Language > Add a language');
            console.log('   Then select Telugu (తెలుగు) or Hindi (हिंदी)');
          }
        };
      } else {
        console.log(`🔊 Loaded ${voices.length} voices`);
        
        const hasTeluguVoice = voices.some(v => v.lang.startsWith('te'));
        const hasHindiVoice = voices.some(v => v.lang.startsWith('hi'));
        
        if (!hasTeluguVoice || !hasHindiVoice) {
          console.log('💡 TIP: For better Telugu/Hindi pronunciation, install language packs:');
          console.log('   Windows: Settings > Time & Language > Language > Add a language');
        }
      }
    }
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleScan = async () => {
    if (!selectedImage) {
      alert('Please select an image first');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('image', selectedImage);
    formData.append('language', language);

    try {
      const response = await axios.post('http://localhost:5000/api/scan', formData);
      setResult(response.data);
      
      // Auto-speak results for farmers who can't read
      setTimeout(() => speakResults(response.data), 500);
    } catch (error) {
      alert('Error scanning image: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const speakResults = (data) => {
    if (!data || !data.diseaseInfo) return;
    
    const info = data.diseaseInfo;
    let textToSpeak = `${info.name}. ${info.description}. `;
    
    if (info.pesticides && info.pesticides.length > 0) {
      textToSpeak += 'Recommended pesticides: ';
      info.pesticides.forEach((p, i) => {
        textToSpeak += `${i + 1}. ${p.name}. Dosage: ${p.dosage}. Application: ${p.application}. Frequency: ${p.frequency}. `;
      });
    }
    
    speakText(textToSpeak);
  };

  const speakText = (text) => {
    if (!text) return;
    
    // For Telugu and Hindi, use backend TTS proxy
    if (language === 'te' || language === 'hi') {
      speakWithBackendTTS(text, language);
    } else {
      // Use Web Speech API for English
      speakWithWebSpeech(text, 'en');
    }
  };

  const speakWithBackendTTS = async (text, lang) => {
    try {
      // Reset stop flag
      shouldStopRef.current = false;
      
      // Split text into chunks if too long (max ~200 characters per request)
      const maxLength = 200;
      const chunks = [];
      
      if (text.length <= maxLength) {
        chunks.push(text);
      } else {
        // Split by sentences
        const sentences = text.split(/[।.!?]+/).filter(s => s.trim());
        let currentChunk = '';
        
        sentences.forEach(sentence => {
          if ((currentChunk + sentence).length <= maxLength) {
            currentChunk += sentence + '. ';
          } else {
            if (currentChunk) chunks.push(currentChunk.trim());
            currentChunk = sentence + '. ';
          }
        });
        
        if (currentChunk) chunks.push(currentChunk.trim());
      }
      
      setIsSpeaking(true);
      console.log(`🔊 Speaking ${chunks.length} chunks in ${lang} using backend TTS`);
      
      // Play chunks sequentially
      for (let i = 0; i < chunks.length; i++) {
        // Check if user clicked stop
        if (shouldStopRef.current) {
          console.log('🛑 Speech stopped by user');
          break;
        }
        
        await playChunk(chunks[i], lang);
        
        if (i < chunks.length - 1 && !shouldStopRef.current) {
          await new Promise(resolve => setTimeout(resolve, 300)); // Pause between chunks
        }
      }
      
      setIsSpeaking(false);
      setCurrentAudio(null);
      
    } catch (error) {
      // Only log error if it wasn't caused by user stopping
      if (!shouldStopRef.current) {
        console.error('Backend TTS error:', error.message || error);
        // Fallback to Web Speech API
        speakWithWebSpeech(text, lang);
      }
      setIsSpeaking(false);
      setCurrentAudio(null);
    }
  };

  const playChunk = (text, lang) => {
    return new Promise((resolve, reject) => {
      // Check if user clicked stop before starting new chunk
      if (shouldStopRef.current) {
        resolve();
        return;
      }
      
      axios.post('http://localhost:5000/api/scan/tts', { text, lang }, {
        responseType: 'blob'
      })
      .then(response => {
        // Check again after API call
        if (shouldStopRef.current) {
          resolve();
          return;
        }
        
        const audioBlob = new Blob([response.data], { type: 'audio/mpeg' });
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        
        // Store current audio element
        setCurrentAudio(audio);
        
        audio.onended = () => {
          URL.revokeObjectURL(audioUrl);
          setCurrentAudio(null);
          resolve();
        };
        
        audio.onerror = (e) => {
          // Silently handle error if user stopped playback
          URL.revokeObjectURL(audioUrl);
          setCurrentAudio(null);
          // Resolve instead of reject to continue gracefully
          resolve();
        };
        
        audio.play().catch(err => {
          // Silently handle error if user stopped playback
          URL.revokeObjectURL(audioUrl);
          setCurrentAudio(null);
          resolve();
        });
      })
      .catch(err => {
        // Only log error if user didn't stop playback
        if (!shouldStopRef.current) {
          console.error('Backend TTS API error:', err.message);
        }
        resolve();
      });
    });
  };

  const speakWithWebSpeech = (text, langCode) => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    
    window.speechSynthesis.cancel();
    
    // Map language codes
    const langMap = {
      'en': 'en-US',
      'te': 'te-IN',
      'hi': 'hi-IN'
    };
    
    const selectedLang = langMap[langCode] || 'en-US';
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLang;
    
    // Get available voices
    const voices = window.speechSynthesis.getVoices();
    
    // Try to find the best matching voice
    let selectedVoice = null;
    
    // First, try exact language match
    selectedVoice = voices.find(voice => voice.lang === selectedLang);
    
    // If not found, try language code match (e.g., 'te' matches 'te-IN')
    if (!selectedVoice) {
      const langPrefix = selectedLang.split('-')[0];
      selectedVoice = voices.find(voice => voice.lang.startsWith(langPrefix));
    }
    
    // If still not found, try to find any voice with the language name
    if (!selectedVoice && (langCode === 'te' || langCode === 'hi')) {
      const langNames = {
        'te': ['telugu', 'తెలుగు'],
        'hi': ['hindi', 'हिंदी']
      };
      
      const names = langNames[langCode] || [];
      selectedVoice = voices.find(voice => 
        names.some(name => voice.name.toLowerCase().includes(name))
      );
    }
    
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      console.log(`🔊 Using voice: ${selectedVoice.name} (${selectedVoice.lang})`);
    } else {
      console.log(`⚠️ No native ${selectedLang} voice found. Using default voice.`);
      console.log(`💡 To hear proper ${langCode === 'te' ? 'Telugu' : langCode === 'hi' ? 'Hindi' : 'English'} pronunciation, install language pack in Windows Settings > Time & Language > Language`);
    }
    
    utterance.rate = 0.75; // Slower for better understanding
    utterance.pitch = 1;
    utterance.volume = 1;
    
    utterance.onstart = () => {
      setIsSpeaking(true);
      console.log(`🔊 Speaking in ${selectedLang}: "${text.substring(0, 50)}..."`);
    };
    
    utterance.onend = () => {
      setIsSpeaking(false);
    };
    
    utterance.onerror = (e) => {
      // Don't log error if user stopped playback (interrupted)
      if (e.error !== 'interrupted' && e.error !== 'canceled') {
        console.error('Speech synthesis error:', e.error);
      }
      setIsSpeaking(false);
      
      if (e.error === 'not-allowed') {
        alert('Please allow audio playback in your browser settings.');
      } else if (e.error === 'network') {
        alert('Network error. Please check your internet connection.');
      }
    };
    
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    console.log('🛑 Stopping speech...');
    
    // Set flag to stop playing more chunks
    shouldStopRef.current = true;
    
    // Stop current audio if playing
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio.src = '';
    }
    
    // Stop Web Speech API
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    
    // Stop any other playing audio elements
    const audioElements = document.querySelectorAll('audio');
    audioElements.forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
      audio.src = '';
    });
    
    setIsSpeaking(false);
    setCurrentAudio(null);
  };

  const speakPesticideDetails = (pesticide) => {
    const text = `${pesticide.name}. Dosage: ${pesticide.dosage}. Application method: ${pesticide.application}. Frequency: ${pesticide.frequency}. Best timing: ${pesticide.timing}. Precautions: ${pesticide.precautions}`;
    speakText(text);
  };

  return (
    <div className="container">
      <button className="back-button" onClick={() => setCurrentPage('home')}>
        ← Back
      </button>

      <div className="header">
        <h1>📷 Scan Your Crop</h1>
        <p>Upload plant image to get fertilizer & pesticide recommendations</p>
        <p style={{fontSize: '0.9rem', color: '#27ae60', fontWeight: 'bold'}}>
          🔊 Audio guidance available in your language (Telugu/Hindi/English)
        </p>
      </div>

      <div className="scan-container">
        <div className="language-selector">
          <label>🌍 Select Language / భాష / भाषा:</label>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="en">English</option>
            <option value="te">తెలుగు (Telugu)</option>
            <option value="hi">हिंदी (Hindi)</option>
          </select>
        </div>

        <div className="upload-section">
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageChange}
            id="file-input"
            style={{ display: 'none' }}
          />
          <label htmlFor="file-input" className="upload-button">
            📸 Take Photo / Upload Image
          </label>

          {preview && (
            <div className="preview">
              <img src={preview} alt="Preview" />
            </div>
          )}

          <button
            className="scan-button"
            onClick={handleScan}
            disabled={!selectedImage || loading}
          >
            {loading ? '🔍 Analyzing Plant...' : '🚀 Get Recommendations'}
          </button>
        </div>

        {result && result.diseaseInfo && (
          <div className="result-section">
            <div className="audio-controls">
              <button 
                className="audio-button" 
                onClick={() => speakResults(result)}
                disabled={isSpeaking}
              >
                🔊 {isSpeaking ? 'Speaking...' : 'Listen to All Information'}
              </button>
              {isSpeaking && (
                <button className="audio-button stop" onClick={stopSpeaking}>
                  ⏹ Stop Speaking
                </button>
              )}
            </div>

            <div className="result-card">
              <div className="disease-header">
                <h3>{result.diseaseInfo.name}</h3>
                <span className="confidence-badge">
                  {(result.confidence * 100).toFixed(0)}% Match
                </span>
              </div>
              
              <div className="description-box">
                <p className="description">{result.diseaseInfo.description}</p>
                <button 
                  className="mini-audio-btn"
                  onClick={() => speakText(result.diseaseInfo.description)}
                >
                  🔊
                </button>
              </div>

              {result.diseaseInfo.pesticides && result.diseaseInfo.pesticides.length > 0 && (
                <div className="pesticides-section">
                  <h4>💊 Recommended Pesticides & Fertilizers</h4>
                  {result.diseaseInfo.pesticides.map((pesticide, index) => (
                    <div key={index} className="pesticide-card-enhanced">
                      <div className="pesticide-header">
                        <div className="pesticide-image-container">
                          {pesticide.image ? (
                            <img 
                              src={pesticide.image} 
                              alt={pesticide.name}
                              className="pesticide-image"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                              }}
                            />
                          ) : null}
                          <div className="pesticide-image-placeholder" style={{display: pesticide.image ? 'none' : 'flex'}}>
                            <span className="pesticide-icon">🧪</span>
                            <p className="image-label">Product Image</p>
                          </div>
                        </div>
                        <div className="pesticide-title">
                          <h5>{pesticide.name}</h5>
                          <button 
                            className="speak-pesticide-btn"
                            onClick={() => speakPesticideDetails(pesticide)}
                          >
                            🔊 Listen to Details
                          </button>
                        </div>
                      </div>
                      
                      <div className="pesticide-details-grid">
                        <div className="detail-item">
                          <span className="detail-icon">📏</span>
                          <div>
                            <strong>Dosage</strong>
                            <p>{pesticide.dosage}</p>
                          </div>
                          <button className="mini-audio-btn" onClick={() => speakText(`Dosage: ${pesticide.dosage}`)}>🔊</button>
                        </div>
                        
                        <div className="detail-item">
                          <span className="detail-icon">🎯</span>
                          <div>
                            <strong>How to Apply</strong>
                            <p>{pesticide.application}</p>
                          </div>
                          <button className="mini-audio-btn" onClick={() => speakText(`Application: ${pesticide.application}`)}>🔊</button>
                        </div>
                        
                        <div className="detail-item">
                          <span className="detail-icon">📅</span>
                          <div>
                            <strong>Frequency</strong>
                            <p>{pesticide.frequency}</p>
                          </div>
                          <button className="mini-audio-btn" onClick={() => speakText(`Frequency: ${pesticide.frequency}`)}>🔊</button>
                        </div>
                        
                        {pesticide.timing && (
                          <div className="detail-item">
                            <span className="detail-icon">⏰</span>
                            <div>
                              <strong>Best Time</strong>
                              <p>{pesticide.timing}</p>
                            </div>
                            <button className="mini-audio-btn" onClick={() => speakText(`Best time: ${pesticide.timing}`)}>🔊</button>
                          </div>
                        )}
                        
                        {pesticide.precautions && (
                          <div className="detail-item warning">
                            <span className="detail-icon">⚠️</span>
                            <div>
                              <strong>Safety Precautions</strong>
                              <p>{pesticide.precautions}</p>
                            </div>
                            <button className="mini-audio-btn" onClick={() => speakText(`Precautions: ${pesticide.precautions}`)}>🔊</button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="prevention-section">
                <h4>🛡️ Prevention Tips</h4>
                <ul>
                  {result.diseaseInfo.prevention.map((tip, index) => (
                    <li key={index}>
                      {tip}
                      <button className="mini-audio-btn" onClick={() => speakText(tip)}>🔊</button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ScanCrop;
