
import { useState, useCallback, useRef, useEffect } from 'react';
import { generateSpeech } from '../services/geminiService';

// Utility functions for audio decoding
function decode(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}


export const useAudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  const stopAudio = useCallback(() => {
    if (sourceNodeRef.current) {
      sourceNodeRef.current.stop();
      sourceNodeRef.current.disconnect();
      sourceNodeRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    if (!audioContextRef.current) {
        try {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        } catch(e) {
            console.error("Web Audio API is not supported in this browser.", e);
            setError("Audio playback is not supported in this browser.");
        }
    }
    
    return () => {
      stopAudio();
      audioContextRef.current?.close().catch(console.error);
    };
  }, [stopAudio]);

  const playAudio = useCallback(async (textToSpeak: string) => {
    if (!audioContextRef.current) {
        setError("Audio context not initialized.");
        return;
    }
    
    // Stop any currently playing audio
    stopAudio();

    if (audioContextRef.current.state === 'suspended') {
      await audioContextRef.current.resume();
    }
    
    setIsLoading(true);
    setError(null);

    try {
      const base64Audio = await generateSpeech(textToSpeak);
      if (!base64Audio) {
        throw new Error("Failed to generate audio.");
      }

      const decodedAudio = decode(base64Audio);
      const audioBuffer = await decodeAudioData(decodedAudio, audioContextRef.current, 24000, 1);
      
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContextRef.current.destination);
      sourceNodeRef.current = source; // Keep track of the current source
      
      source.onended = () => {
        setIsPlaying(false);
        if (sourceNodeRef.current === source) {
            sourceNodeRef.current = null;
        }
      };
      
      source.start();
      setIsPlaying(true);

    } catch (err) {
      console.error("Error playing audio:", err);
      setError("Could not play audio.");
      setIsPlaying(false);
    } finally {
      setIsLoading(false);
    }
  }, [stopAudio]);

  return { playAudio, isPlaying, isLoading, error };
};
