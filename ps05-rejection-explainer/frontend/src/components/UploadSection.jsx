import React, { useState, useRef } from 'react';
import axios from 'axios';
import { UploadCloud, FileText, Loader2, AlertCircle, Plus } from 'lucide-react';

const UploadSection = ({ setAnalysisResult, isLoading, setIsLoading, error, setError }) => {
  const [file, setFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && (selected.type === "application/pdf" || selected.name.endsWith('.docx'))) {
      setFile(selected);
      setError(null);
    } else {
      setError("Please upload a valid PDF or DOCX file.");
      setFile(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file || !jdText.trim()) {
      setError("Provide both a resume and a job description.");
      return;
    }
    setIsLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("job_description", jdText);

    try {
      const response = await axios.post("http://localhost:8000/api/analyze", formData);
      setAnalysisResult(response.data);
    } catch (err) {
      setError("Connection failed. Check if backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Compact File Upload */}
        <div 
          onClick={() => fileInputRef.current?.click()}
          className={`h-24 border border-dashed rounded-lg flex items-center px-4 cursor-pointer transition-all
            ${file ? 'border-[#00F5FF]/50 bg-[#00F5FF]/5' : 'border-gray-700 hover:border-gray-500 bg-gray-900/50'}`}
        >
          <input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-md ${file ? 'bg-[#00F5FF]/20' : 'bg-gray-800'}`}>
              <UploadCloud className={`w-5 h-5 ${file ? 'text-[#00F5FF]' : 'text-gray-500'}`} />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate max-w-[150px]">
                {file ? file.name : "Upload Resume"}
              </p>
              <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                {file ? (file.size / 1024).toFixed(0) + " KB" : "PDF or DOCX"}
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleAnalyze}
          disabled={isLoading || !file || !jdText.trim()}
          className="btn-primary"
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Analyze Match"}
        </button>
      </div>

      <div className="relative">
        <textarea
          className="w-full bg-[#161B29] border border-gray-800 rounded-lg p-4 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#00F5FF]/50 transition-all min-h-[120px] resize-none"
          placeholder="Paste Job Description..."
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
        />
        <div className="absolute top-4 right-4 text-gray-700">
          <FileText className="w-4 h-4" />
        </div>
      </div>

      {error && (
        <p className="text-xs font-bold text-rose-500 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" /> {error}
        </p>
      )}
    </div>
  );
};

export default UploadSection;
