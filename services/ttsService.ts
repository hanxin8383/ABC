export const speakText = (text: string) => {
  if (!window.speechSynthesis) {
    console.warn("Browser does not support TTS");
    return;
  }
  
  // Cancel current speech
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.9; // Slightly slower for learning
  
  window.speechSynthesis.speak(utterance);
};
