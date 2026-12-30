import { useRef, useState } from "react";
import { AudioLines, Clapperboard, Film, FileAudio, FileVideo, FolderOpen, Play, Plus, Sparkles, Upload, WandSparkles } from "lucide-react";

type MediaFile = { id: string; file: File; url: string; kind: "video" | "audio" };

export default function App() {
  const [media, setMedia] = useState<MediaFile[]>([]);
  const [script, setScript] = useState("");
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [notice, setNotice] = useState("Tambahkan audio narasi dan klip video untuk memulai.");
  const videoInput = useRef<HTMLInputElement>(null);
  const audioInput = useRef<HTMLInputElement>(null);

  function addFiles(files: FileList | null, kind: "video" | "audio") {
    if (!files) return;
    const accepted = Array.from(files).filter((file) =>
      kind === "video" ? file.type.startsWith("video/") : file.type.startsWith("audio/"),
    );
    const next = accepted.map((file) => ({
      id: crypto.randomUUID(),
      file,
      url: URL.createObjectURL(file),
      kind,
    }));
    setMedia((current) => [...current, ...next]);
    if (kind === "video" && next.length && !activeVideo) setActiveVideo(next[0].url);
    if (next.length) setNotice(`${next.length} file ${kind === "video" ? "video" : "audio"} ditambahkan.`);
  }

  const videos = media.filter((item) => item.kind === "video");
  const audios = media.filter((item) => item.kind === "audio");

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Clapperboard size={18} /></span> frame<span className="brand-dot">.</span></a>
        <div className="topbar-center"><span className="status-dot" /> PROJECT BARU <span className="topbar-divider">/</span> 9:16 SHORT VIDEO</div>
        <div className="topbar-right"><span className="save-state">Prototype · local session</span><button className="avatar">D</button></div>
      </header>

      <section className="workspace">
        <aside className="sidebar">
          <div className="side-label">WORKSPACE</div>
          <button className="side-item active"><Film size={16} /> Editor</button>
          <button className="side-item" onClick={() => setNotice("Pengaturan proyek akan ditambahkan pada tahap berikutnya.")}><FolderOpen size={16} /> Media library</button>
          <div className="sidebar-bottom"><Sparkles size={16} /><span>Built step by step.<br /><b>Target biaya: Rp0</b></span></div>
        </aside>

        <section className="editor">
          <div className="page-heading">
            <div><div className="eyebrow">VIDEO WORKSPACE</div><h1>AI Video Editor</h1><p>Susun footage mengikuti narasi, lalu tinjau hasil edit sebelum render.</p></div>
            <div className="project-chip"><span className="status-dot" /> Draft project</div>
          </div>

          <div className="editor-grid">
            <section className="panel media-panel">
              <div className="panel-heading"><div><span className="step">01</span><h2>Media & narasi</h2></div><span className="muted-count">{media.length} FILE</span></div>
              <div className="upload-grid">
                <button className="upload-card" onClick={() => videoInput.current?.click()}>
                  <span className="upload-icon"><FileVideo size={20} /></span><b>Tambah footage</b><small>Video MP4, MOV, WebM</small><span className="upload-action"><Plus size={14} /> Pilih video</span>
                </button>
                <button className="upload-card" onClick={() => audioInput.current?.click()}>
                  <span className="upload-icon audio"><FileAudio size={20} /></span><b>Tambah voice-over</b><small>Audio MP3, WAV, M4A</small><span className="upload-action"><Plus size={14} /> Pilih audio</span>
                </button>
                <input ref={videoInput} hidden type="file" accept="video/*" multiple onChange={(event) => addFiles(event.target.files, "video")} />
                <input ref={audioInput} hidden type="file" accept="audio/*" multiple onChange={(event) => addFiles(event.target.files, "audio")} />
              </div>

              <div className="asset-section">
                <div className="asset-title"><span>VIDEO CLIPS</span><span>{videos.length}</span></div>
                {videos.length ? videos.map((item) => <button key={item.id} className={`asset-row ${activeVideo === item.url ? "selected" : ""}`} onClick={() => setActiveVideo(item.url)}><span className="asset-thumb"><FileVideo size={15} /></span><span className="asset-name">{item.file.name}</span><span className="asset-size">{(item.file.size / 1048576).toFixed(1)} MB</span></button>) : <div className="empty-assets">Belum ada footage yang ditambahkan.</div>}
              </div>
              <div className="asset-section">
                <div className="asset-title"><span>VOICE-OVER</span><span>{audios.length}</span></div>
                {audios.length ? audios.map((item) => <div key={item.id} className="asset-row"><span className="asset-thumb audio-thumb"><AudioLines size={15} /></span><span className="asset-name">{item.file.name}</span><span className="asset-size">{(item.file.size / 1048576).toFixed(1)} MB</span></div>) : <div className="empty-assets">Belum ada audio narasi.</div>}
              </div>

              <div className="script-block"><div className="asset-title"><span>NASKAH (OPSIONAL)</span><span>{script.length} KARAKTER</span></div><textarea value={script} onChange={(event) => setScript(event.target.value)} placeholder="Tempel naskah voice-over di sini jika tersedia..." rows={4} /></div>
            </section>

            <section className="panel preview-panel">
              <div className="panel-heading"><div><span className="step">02</span><h2>Preview</h2></div><span className="aspect-tag">9:16</span></div>
              <div className="preview-stage">
                {activeVideo ? <video className="preview-video" src={activeVideo} controls playsInline /> : <div className="preview-placeholder"><div className="preview-symbol"><Play size={24} /></div><b>Preview akan tampil di sini</b><span>Tambahkan footage untuk melihat klip.</span></div>}
              </div>
              <div className="preview-caption"><span className="live-dot" /> LIVE PREVIEW <span className="preview-hint">Pilih klip di Media & narasi</span></div>
              <div className="notice"><Sparkles size={15} /><span>{notice}</span></div>
            </section>
          </div>

          <section className="panel timeline-panel">
            <div className="panel-heading"><div><span className="step">03</span><h2>Timeline</h2></div><span className="muted-count">COMING NEXT</span></div>
            <div className="timeline-empty"><div className="timeline-icon"><Clapperboard size={19} /></div><div><b>Timeline otomatis belum aktif</b><span>Tahap berikutnya: sinkronisasi klip dengan voice-over, teks animasi, transisi, dan render MP4.</span></div></div>
          </section>

          <div className="bottom-actions"><span className="prototype-note"><WandSparkles size={14} /> Ini fondasi UI, belum melakukan AI editing atau rendering.</span><button className="primary-button" disabled><Sparkles size={16} /> Generate video <span className="soon">SEGERA</span></button></div>
        </section>
      </section>
      <footer>FRAME EDITOR <span>·</span> EARLY PROTOTYPE <span>·</span> NO PAID API CONNECTED</footer>
    </main>
  );
}
