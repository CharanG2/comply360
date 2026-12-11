import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, FileImage, FileArchive, CheckCircle2 } from 'lucide-react';
import TiltCard from '../components/3d/TiltCard';
import { useApp } from '../context/AppContext';

const iconFor = (type) => {
  if (type === 'PDF' || type === 'DOCX') return FileText;
  if (type === 'JPG' || type === 'PNG') return FileImage;
  return FileArchive;
};

const colorFor = (type) => {
  if (type === 'PDF') return 'text-rose-400 bg-rose-500/15';
  if (type === 'DOCX') return 'text-blue-400 bg-blue-500/15';
  if (type === 'JPG' || type === 'PNG') return 'text-emerald-400 bg-emerald-500/15';
  return 'text-slate-300 bg-white/10';
};

export default function Evidence() {
  const { evidence, addEvidence } = useApp();
  const inputRef = useRef();
  const [dragOver, setDragOver] = useState(false);
  const [justUploaded, setJustUploaded] = useState(false);

  const handleFile = (file) => {
    if (!file) return;
    addEvidence({
      fileName: file.name,
      type: file.name.split('.').pop().toUpperCase(),
      size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
      uploadedBy: 'Admin',
      uploadedAt: new Date().toISOString().slice(0, 10),
      linkedTo: 'Unlinked'
    });
    setJustUploaded(true);
    setTimeout(() => setJustUploaded(false), 2500);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold gradient-text">Evidence & Documents</h2>
        <p className="text-sm text-slate-400 mt-1">Upload and manage compliance evidence files</p>
      </div>

      {/* Drop zone */}
      <motion.div
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
        onClick={() => inputRef.current.click()}
        animate={{
          borderColor: dragOver ? 'rgb(139,92,246)' : 'rgba(255,255,255,0.1)',
          scale: dragOver ? 1.01 : 1
        }}
        className={`glass rounded-2xl p-10 text-center cursor-pointer border-2 border-dashed transition-all ${
          dragOver ? 'bg-brand-500/10 shadow-glow-brand' : 'hover:border-brand-500/50'
        }`}
      >
        {justUploaded ? (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center">
            <CheckCircle2 size={40} className="text-emerald-400" />
            <p className="mt-3 text-emerald-300 font-medium">File uploaded successfully!</p>
          </motion.div>
        ) : (
          <>
            <motion.div
              animate={{ y: dragOver ? -6 : 0 }}
              className="inline-flex p-3 rounded-2xl bg-brand-500/15 text-brand-300"
            >
              <Upload size={32} />
            </motion.div>
            <p className="mt-3 text-white font-medium">Drag & drop files, or click to upload</p>
            <p className="text-xs text-slate-400 mt-1">PDF, DOCX, JPG, PNG supported</p>
          </>
        )}
        <input ref={inputRef} type="file" hidden onChange={e => handleFile(e.target.files[0])} />
      </motion.div>

      {/* List */}
      <TiltCard intensity={4} className="glass rounded-2xl ring-1 ring-white/5 shadow-3d">
        <div className="p-4 border-b border-white/5">
          <h3 className="font-bold text-white">Uploaded Documents</h3>
        </div>
        <div className="divide-y divide-white/5">
          {evidence.map((e, i) => {
            const Icon = iconFor(e.type);
            return (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="p-4 flex items-center gap-4 hover:bg-white/5 transition-colors"
              >
                <div className={`p-2.5 rounded-xl ${colorFor(e.type)}`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{e.fileName}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {e.type} · {e.size} · Uploaded by {e.uploadedBy} on {e.uploadedAt}
                  </p>
                </div>
                <span className="text-xs text-slate-300 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                  {e.linkedTo}
                </span>
              </motion.div>
            );
          })}
        </div>
      </TiltCard>
    </motion.div>
  );
}