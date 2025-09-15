import React, { useState } from 'react';
import { Send, Mail, Copy, CheckCircle, Loader2, Plus, X, Sparkles } from 'lucide-react';
import './App.css';

const App = () => {
  const [emailContent, setEmailContent] = useState('');
  const [selectedTone, setSelectedTone] = useState('professional');
  const [customTone, setCustomTone] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Simple predefined tones
  const predefinedTones = [
    { value: 'professional', label: 'Professional', icon: '💼' },
    { value: 'friendly', label: 'Friendly', icon: '😊' },
    { value: 'formal', label: 'Formal', icon: '🎩' },
    { value: 'casual', label: 'Casual', icon: '😎' },
    { value: 'polite', label: 'Polite', icon: '🙏' }
  ];

  const handleGenerateEmail = async () => {
    if (!emailContent.trim()) {
      alert('Please enter the email content first!');
      return;
    }

    const toneToUse = selectedTone === 'custom' ? customTone : selectedTone;
    
    if (!toneToUse.trim()) {
      alert('Please select or enter a tone!');
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:8080/api/email/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          emailContent: emailContent,
          tone: toneToUse
        })
      });

      if (response.ok) {
        const reply = await response.text();
        setGeneratedReply(reply);
      } else {
        alert('Failed to generate email reply. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error connecting to server. Make sure your backend is running.');
    }
    
    setLoading(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedReply);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      alert('Failed to copy text');
    }
  };

  const handleClear = () => {
    setEmailContent('');
    setGeneratedReply('');
    setCustomTone('');
    setSelectedTone('professional');
    setShowCustomInput(false);
  };

  const handleToneSelect = (tone) => {
    setSelectedTone(tone);
    setShowCustomInput(false);
    setCustomTone('');
  };

  const handleCustomToneClick = () => {
    setSelectedTone('custom');
    setShowCustomInput(true);
  };

  return (
    <div className="app">
      {/* Animated Background Elements */}
      <div className="bg-animation">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <div className="container">
        
        {/* Header */}
        <div className="header">
          <div className="header-icon">
            <Sparkles size={28} />
          </div>
          <h1 className="title">AI Email Reply Generator</h1>
          <p className="subtitle">Craft perfect email responses with artificial intelligence</p>
        </div>

        <div className="main-content">
          
          {/* Input Section */}
          <div className="card input-card">
            <div className="card-header">
              <div className="card-title">
                <Mail size={22} />
                <span>Original Email</span>
              </div>
            </div>
            
            <div className="card-content">
              <div className="form-group">
                <label htmlFor="email-content">Email Content</label>
                <textarea
                  id="email-content"
                  value={emailContent}
                  onChange={(e) => setEmailContent(e.target.value)}
                  placeholder="Paste the email you want to reply to here..."
                  rows="6"
                  className="email-textarea"
                />
              </div>

              <div className="form-group">
                <label>Response Tone</label>
                
                <div className="tone-grid">
                  {predefinedTones.map((tone) => (
                    <button
                      key={tone.value}
                      onClick={() => handleToneSelect(tone.value)}
                      className={`tone-card ${selectedTone === tone.value ? 'active' : ''}`}
                    >
                      <span className="tone-icon">{tone.icon}</span>
                      <span className="tone-label">{tone.label}</span>
                    </button>
                  ))}
                  
                  <button
                    onClick={handleCustomToneClick}
                    className={`tone-card custom-tone ${selectedTone === 'custom' ? 'active' : ''}`}
                  >
                    <Plus size={20} />
                    <span>Custom</span>
                  </button>
                </div>

                {showCustomInput && (
                  <div className="custom-input-container">
                    <div className="custom-input-wrapper">
                      <input
                        type="text"
                        value={customTone}
                        onChange={(e) => setCustomTone(e.target.value)}
                        placeholder="e.g., enthusiastic, apologetic, urgent..."
                        className="custom-input"
                      />
                      <button 
                        onClick={() => setShowCustomInput(false)}
                        className="close-custom-btn"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="action-buttons">
                <button 
                  onClick={handleGenerateEmail} 
                  disabled={loading}
                  className="generate-button"
                >
                  {loading ? (
                    <>
                      <Loader2 className="spin" size={20} />
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      <span>Generate Reply</span>
                    </>
                  )}
                </button>
                
                <button onClick={handleClear} className="clear-button">
                  Clear All
                </button>
              </div>
            </div>
          </div>

          {/* Output Section */}
          <div className="card output-card">
            <div className="card-header">
              <div className="card-title">
                <Send size={22} />
                <span>Generated Reply</span>
              </div>
              
              {generatedReply && !loading && (
                <button onClick={handleCopy} className="copy-button">
                  {copied ? (
                    <>
                      <CheckCircle size={16} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="card-content">
              <div className="output-area">
                {loading ? (
                  <div className="loading-state">
                    <div className="loading-spinner">
                      <Loader2 className="spin" size={32} />
                    </div>
                    <h3>Crafting your perfect reply...</h3>
                    <p>Our AI is analyzing the tone and context</p>
                  </div>
                ) : generatedReply ? (
                  <div className="reply-container">
                    <div className="reply-content">
                      {generatedReply}
                    </div>
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <Mail size={48} />
                    </div>
                    <h3>Ready to generate</h3>
                    <p>Enter your email content and select a tone to get started</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p>✨ Powered by Advanced AI Technology</p>
        </div>
      </div>
    </div>
  );
};

export default App;