"use client";

import React, { useState, useRef } from 'react';
import { Upload, Download, Loader2, Sparkles, Sliders, User, Sun, Image as ImageIcon } from 'lucide-react';

export default function VirtualTryOnFrontend() {
  // State Management for the AI Pipeline Payload
  const [garmentImage, setGarmentImage] = useState<string | null>(null);
  const [gender, setGender] = useState<'female' | 'male'>('female');
  const [skinTone, setSkinTone] = useState<'light' | 'brown' | 'dark'>('light');
  const [pose, setPose] = useState<'standing' | 'sitting' | 'walking' | 'dynamic'>('standing');
  const [lightIntensity, setLightIntensity] = useState<number>(50);
  const [lightPosition, setLightPosition] = useState<'front' | 'left' | 'right' | 'top'>('front');
  
  // App State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle Garment Upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setGarmentImage(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Mock API Call to FastAPI Backend
  const handleGenerate = async () => {
    if (!garmentImage) return alert("Please upload a garment first.");
    
    setIsGenerating(true);
    
    // The payload you will eventually send to your FastAPI backend:
    const aiPayload = {
      garment: garmentImage,
      model_params: {
        gender,
        skin_tone: skinTone,
        pose
      },
      lighting: {
        intensity: lightIntensity,
        position: lightPosition
      }
    };
    
    console.log("Sending to FastAPI:", aiPayload);

    // MOCK DELAY: Simulating Replicate/IDM-VTON processing time (typically 10-20 seconds)
    setTimeout(() => {
      // Mock generated image response
      setGeneratedImage("https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop");
      setIsGenerating(false);
    }, 4000);
  };

  // Handle Image Download
  const handleDownload = async () => {
    if (!generatedImage) return;
    try {
      const response = await fetch(generatedImage);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `try-on-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans text-gray-900">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">AI Studio Studio</h1>
          <p className="text-gray-500">Configure your model, lighting, and pose to visualize your garments.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Controls (8 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Garment Upload Section */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="flex items-center text-lg font-semibold mb-4">
                <Upload className="w-5 h-5 mr-2 text-indigo-500" /> Garment Upload
              </h2>
              <div 
                className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition"
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                {garmentImage ? (
                  <img src={garmentImage} alt="Garment" className="h-48 object-contain rounded-md" />
                ) : (
                  <>
                    <ImageIcon className="w-12 h-12 text-gray-300 mb-3" />
                    <p className="text-sm font-medium text-gray-600">Click to upload flat-lay garment</p>
                    <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</p>
                  </>
                )}
              </div>
            </div>

            {/* 2. Model Settings Section */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="flex items-center text-lg font-semibold mb-4">
                <User className="w-5 h-5 mr-2 text-indigo-500" /> Model Library
              </h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Gender</label>
                  <select 
                    value={gender} 
                    onChange={(e) => setGender(e.target.value as 'female' | 'male')}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="female">Female Model</option>
                    <option value="male">Male Model</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Skin Tone</label>
                  <select 
                    value={skinTone} 
                    onChange={(e) => setSkinTone(e.target.value as 'light' | 'brown' | 'dark')}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="light">Light</option>
                    <option value="brown">Brown</option>
                    <option value="dark">Dark</option>
                  </select>
                </div>
                <div className="space-y-3 col-span-2">
                  <label className="text-sm font-medium text-gray-700">Pose & Style</label>
                  <select 
                    value={pose} 
                    onChange={(e) => setPose(e.target.value as any)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="standing">Standing (Default)</option>
                    <option value="sitting">Sitting on stool</option>
                    <option value="walking">Walking forward</option>
                    <option value="dynamic">Dynamic / Fashion Pose</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 3. Lighting Controls Section */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="flex items-center text-lg font-semibold mb-4">
                <Sun className="w-5 h-5 mr-2 text-indigo-500" /> Environment Lighting
              </h2>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">Lighting Intensity</label>
                    <span className="text-sm text-gray-500">{lightIntensity}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" max="100" 
                    value={lightIntensity} 
                    onChange={(e) => setLightIntensity(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-3">Light Source Position</label>
                  <div className="flex gap-3">
                    {['front', 'left', 'right', 'top'].map((pos) => (
                      <button
                        key={pos}
                        onClick={() => setLightPosition(pos as any)}
                        className={`px-4 py-2 text-sm capitalize rounded-lg border transition ${
                          lightPosition === pos 
                          ? 'bg-indigo-50 border-indigo-200 text-indigo-700 font-medium' 
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {pos}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Output (5 cols) */}
          <div className="lg:col-span-5 h-full">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col">
              <h2 className="flex items-center text-lg font-semibold mb-4">
                <Sparkles className="w-5 h-5 mr-2 text-indigo-500" /> Result
              </h2>
              
              <div className="flex-1 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center relative overflow-hidden min-h-[400px]">
                {!isGenerating && !generatedImage && (
                  <div className="text-center p-6">
                    <ImageIcon className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Configure parameters and hit generate</p>
                  </div>
                )}
                
                {isGenerating && (
                  <div className="flex flex-col items-center">
                    <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-3" />
                    <p className="text-sm font-medium text-gray-600 animate-pulse">Running IDM-VTON Pipeline...</p>
                  </div>
                )}

                {!isGenerating && generatedImage && (
                  <img src={generatedImage} alt="Result" className="w-full h-full object-cover absolute inset-0" />
                )}
              </div>

              {/* Actions */}
              <div className="mt-6 flex gap-3">
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !garmentImage}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-xl font-medium transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isGenerating ? 'Generating...' : 'Generate Try-On'}
                </button>
                
                {generatedImage && (
                  <button 
                    onClick={handleDownload}
                    className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-4 py-3 rounded-xl font-medium transition flex items-center justify-center shadow-sm"
                    title="Download High-Res Image"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}