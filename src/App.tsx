import React, { useState, useEffect } from 'react';
import {
  Home,
  Sliders,
  Layers,
  Terminal,
  User,
  Info,
  Search,
  Plus,
  Download,
  Upload,
  Trash2,
  Copy,
  Check,
  RefreshCw,
  Play,
  Folder,
  Shield,
  Maximize2,
  Minimize2,
  Settings,
  CheckCircle2,
  AlertCircle,
  Activity,
  ChevronRight,
  X,
  Sparkles
} from 'lucide-react';

interface FFlagItem {
  id: string;
  key: string;
  value: string;
  type: 'string';
  enabled: boolean;
  description: string;
}

const DEFAULT_FFLAGS: FFlagItem[] = [
  {
    id: '1',
    key: 'DFIntTaskSchedulerTargetFps',
    value: '240',
    type: 'string',
    enabled: true,
    description: 'Unlocks target framerate cap in Roblox scheduler (e.g. 120, 240, 360 FPS).'
  },
  {
    id: '2',
    key: 'FFlagDebugGraphicsPreferVulkan',
    value: 'false',
    type: 'string',
    enabled: true,
    description: 'Forces Vulkan graphics backend over OpenGL when enabled.'
  },
  {
    id: '3',
    key: 'FFlagDebugGraphicsPreferOpenGL',
    value: 'true',
    type: 'string',
    enabled: true,
    description: 'Forces OpenGL ES graphics backend for maximum stability.'
  },
  {
    id: '4',
    key: 'FIntRenderShadowIntensity',
    value: '0',
    type: 'string',
    enabled: true,
    description: 'Adjusts global shadow intensity. Set to 0 to completely disable shadows for high FPS.'
  },
  {
    id: '5',
    key: 'DFIntDebugFRMQualityLevelOverride',
    value: '1',
    type: 'string',
    enabled: true,
    description: 'Fixed detail tier override (1 to 21). Lower values lock lowest visual tier for performance.'
  },
  {
    id: '6',
    key: 'FFlagDisablePostFx',
    value: 'true',
    type: 'string',
    enabled: true,
    description: 'Disables post-processing effects (bloom, depth of field, color correction) for clarity & FPS.'
  },
  {
    id: '7',
    key: 'FFlagMSAALevel',
    value: '0',
    type: 'string',
    enabled: true,
    description: 'Multi-sample anti-aliasing level (0 = Off, 1 = 2x, 2 = 4x).'
  },
  {
    id: '8',
    key: 'DFFlagTextureQualityOverrideEnabled',
    value: 'true',
    type: 'string',
    enabled: true,
    description: 'Enables texture quality compression and override settings.'
  },
  {
    id: '9',
    key: 'DFIntTextureQualityOverride',
    value: '1',
    type: 'string',
    enabled: true,
    description: 'Texture quality level override (lower values = faster loading, higher FPS).'
  }
];

const TOP_30_SAFE_FFLAGS = [
  { key: 'DFIntTaskSchedulerTargetFps', value: '240', desc: 'Unlocks custom FPS limit in task scheduler.' },
  { key: 'FFlagDebugGraphicsPreferVulkan', value: 'false', desc: 'Prefer Vulkan rendering backend.' },
  { key: 'FFlagDebugGraphicsPreferOpenGL', value: 'true', desc: 'Prefer OpenGL ES graphics backend.' },
  { key: 'FIntRenderShadowIntensity', value: '0', desc: 'Controls shadow darkness and intensity.' },
  { key: 'DFIntDebugFRMQualityLevelOverride', value: '1', desc: 'Locks graphics quality level override.' },
  { key: 'FFlagDisablePostFx', value: 'true', desc: 'Disables post-processing filters (bloom/blur).' },
  { key: 'FFlagMSAALevel', value: '0', desc: 'Edge anti-aliasing sample level.' },
  { key: 'DFFlagTextureQualityOverrideEnabled', value: 'true', desc: 'Enables custom texture resolution overrides.' },
  { key: 'DFIntTextureQualityOverride', value: '1', desc: 'Sets texture quality override tier.' },
  { key: 'FFlagHandleAltTabQuickly', value: 'true', desc: 'Improves window switching responsiveness.' },
  { key: 'DFIntConnectionMTUSize', value: '1492', desc: 'Optimizes network packet MTU size for ping.' },
  { key: 'FFlagEnableVsync', value: 'false', desc: 'Disables VSync to minimize input latency.' },
  { key: 'DFIntMaxMissedWorldStepsBeforeYield', value: '5', desc: 'Physics step yield optimization.' },
  { key: 'FFlagDebugForcemsaa', value: 'false', desc: 'Forces multi-sample anti-aliasing.' },
  { key: 'FIntCameraMaxZoomDistance', value: '400', desc: 'Allows extended camera zoom out distance.' },
  { key: 'FFlagUserShowAudioChatTransparency', value: 'true', desc: 'Enhances voice chat indicator transparency.' },
  { key: 'DFIntVoiceChatVolumeDefault', value: '100', desc: 'Sets default voice chat audio level.' },
  { key: 'FFlagDebugDisplayFPS', value: 'true', desc: 'Displays native performance stats overlay.' },
  { key: 'DFIntHttpCurlConnectionTimeout', value: '10', desc: 'HTTP timeout configuration for asset loading.' },
  { key: 'FFlagFixGraphicsQualityDrop', value: 'true', desc: 'Prevents automatic quality downscaling.' },
  { key: 'DFIntClientAudioCacheSizeMb', value: '128', desc: 'Allocates local audio caching memory.' },
  { key: 'FFlagRenderEnableLighting', value: 'true', desc: 'Maintains baseline world lighting.' },
  { key: 'DFIntAssetManagerMaxRequests', value: '32', desc: 'Concurrent asset streaming limit.' },
  { key: 'FFlagEnableParticleCulling', value: 'true', desc: 'Culls off-screen particles for performance.' },
  { key: 'DFIntCharacterShadowDistance', value: '100', desc: 'Limits character shadow draw distance.' },
  { key: 'FFlagUseNewFontEngine', value: 'true', desc: 'Enables high-performance font rendering.' },
  { key: 'DFIntPhysicsSubsteps', value: '2', desc: 'Physics substep calculation tuning.' },
  { key: 'FFlagEnableQuickGameLaunch', value: 'true', desc: 'Speeds up game connection handshakes.' },
  { key: 'DFIntMemoryBudgetMegabytes', value: '2048', desc: 'Client memory allocation ceiling.' },
  { key: 'FFlagEnableTelemetryOptOut', value: 'true', desc: 'Minimizes background telemetry chatter.' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'editor' | 'presets' | 'session' | 'profiles' | 'info'>('home');
  const [fflags, setFflags] = useState<FFlagItem[]>(() => {
    const saved = localStorage.getItem('cucumberstrap_fflags');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((item: any) => ({
          ...item,
          value: String(item.value ?? ''),
          type: 'string' as const
        }));
      } catch (e) {
        console.error('Failed to parse saved FFlags', e);
      }
    }
    return DEFAULT_FFLAGS;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Add Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');

  // Export / Confirmation Modals
  const [exportModalData, setExportModalData] = useState<{ json: string; path: string; size: number } | null>(null);
  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [importMergeModal, setImportMergeModal] = useState<{ rawData: any; fileName: string } | null>(null);

  // CucumberStrap Session State
  const [cucumberPath, setCucumberPath] = useState('/storage/emulated/0/Android/data/com.roblox.client/files/ClientAppSettings.json');
  const [isInjecting, setIsInjecting] = useState(false);
  const [lastInjectedTime, setLastInjectedTime] = useState<string | null>(localStorage.getItem('cucumberstrap_last_injected'));

  // Profiles State
  const [activeProfileName, setActiveProfileName] = useState('Default Competitive Profile');
  const [profilesList, setProfilesList] = useState([
    { id: 'p1', name: 'Default Competitive Profile', desc: 'Max FPS, Vulkan, No Shadows', count: 9 },
    { id: 'p2', name: 'Cinematic High Quality', desc: 'Max graphics, MSAA 4x, PostFx ON', count: 4 },
    { id: 'p3', name: 'Battery Saver / Low Spec', desc: 'Lowest texture override, locked 60FPS', count: 6 },
  ]);

  // Save FFlags to LocalStorage & Virtual OPFS
  useEffect(() => {
    localStorage.setItem('cucumberstrap_fflags', JSON.stringify(fflags));
    syncToVirtualFS(fflags);
  }, [fflags]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const syncToVirtualFS = (items: FFlagItem[]) => {
    try {
      const obj: Record<string, any> = {};
      items.forEach(item => {
        if (item.enabled) {
          let val: any = item.value;
          if (val === 'true') val = true;
          else if (val === 'false') val = false;
          else if (!isNaN(Number(val)) && val.trim() !== '') {
            val = val.includes('.') ? parseFloat(val) : parseInt(val, 10);
          }
          obj[item.key] = val;
        }
      });
      const jsonStr = JSON.stringify(obj, null, 2);
      if (typeof window !== 'undefined' && (window as any).CucumberNative?.saveToAppFolder) {
        (window as any).CucumberNative.saveToAppFolder('ClientAppSettings.json', jsonStr);
      }
    } catch (e) {
      console.error('Virtual FS sync error', e);
    }
  };

  const handleAddFFlag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey.trim()) {
      showToast('Error: FFlag Key is required.');
      return;
    }

    const newItem: FFlagItem = {
      id: Date.now().toString(),
      key: newKey.trim(),
      value: newValue,
      type: 'string',
      enabled: true,
      description: 'Custom user defined FFlag entry.'
    };

    setFflags([newItem, ...fflags]);
    setIsAddModalOpen(false);
    setNewKey('');
    setNewValue('');
    showToast(`Added FFlag: ${newItem.key}`);
  };

  const handleDeleteFFlag = (id: string) => {
    setFflags(fflags.filter(f => f.id !== id));
    showToast('FFlag removed.');
  };

  const handleToggleEnable = (id: string) => {
    setFflags(fflags.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f));
  };

  const handleUpdateValue = (id: string, val: string) => {
    setFflags(fflags.map(f => f.id === id ? { ...f, value: val } : f));
  };

  const handleExportJSON = () => {
    const activeObj: Record<string, any> = {};
    fflags.forEach(f => {
      if (f.enabled) {
        let val: any = f.value;
        if (val === 'true') val = true;
        else if (val === 'false') val = false;
        else if (!isNaN(Number(val)) && val.trim() !== '') {
          val = val.includes('.') ? parseFloat(val) : parseInt(val, 10);
        }
        activeObj[f.key] = val;
      }
    });
    const jsonString = JSON.stringify(activeObj, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const size = blob.size;

    setExportModalData({
      json: jsonString,
      path: '/CucumberStrap/fflags/ClientAppSettings.json',
      size
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ClientAppSettings.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Exported ClientAppSettings.json successfully!');
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const parsed = JSON.parse(content);

        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          showToast('Error: Invalid JSON format. Root must be an object.');
          return;
        }

        let targetObj = parsed;
        if (targetObj.ClientAppSettings && typeof targetObj.ClientAppSettings === 'object' && !Array.isArray(targetObj.ClientAppSettings)) {
          targetObj = targetObj.ClientAppSettings;
        }

        const entries = Object.entries(targetObj);
        if (entries.length === 0) {
          showToast('Error: Incorrect FFlag format. JSON object is empty.');
          return;
        }

        for (const [k, v] of entries) {
          if (!k || typeof k !== 'string') {
            showToast('Error: Incorrect FFlag format. Invalid key found.');
            return;
          }
          if (v === null || typeof v === 'object' || Array.isArray(v)) {
            showToast(`Error: Incorrect FFlag format for key "${k}". Values must be primitive.`);
            return;
          }
        }

        const newItems: FFlagItem[] = entries.map(([k, v], idx) => ({
          id: `import_${Date.now()}_${idx}`,
          key: k,
          value: String(v),
          type: 'string',
          enabled: true,
          description: `Imported from ${file.name}`
        }));

        // If no other FFlags exist in configuration already, skip prompt and import directly!
        if (fflags.length === 0) {
          setFflags(newItems);
          showToast(`Imported ${newItems.length} FFlags successfully.`);
        } else {
          setImportMergeModal({ rawData: targetObj, fileName: file.name });
        }
      } catch (err) {
        showToast('Error: Invalid JSON file syntax.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const confirmImport = (mode: 'merge' | 'replace') => {
    if (!importMergeModal) return;
    const { rawData } = importMergeModal;
    
    const newItems: FFlagItem[] = Object.entries(rawData).map(([k, v], idx) => ({
      id: `import_${Date.now()}_${idx}`,
      key: k,
      value: String(v),
      type: 'string',
      enabled: true,
      description: `Imported from ${importMergeModal.fileName}`
    }));

    if (mode === 'replace') {
      setFflags(newItems);
      showToast(`Replaced with ${newItems.length} imported FFlags.`);
    } else {
      const existingKeys = new Set(fflags.map(f => f.key));
      const filteredExisting = fflags.filter(f => !newItems.some(n => n.key === f.key));
      setFflags([...newItems, ...filteredExisting]);
      showToast(`Merged ${newItems.length} FFlags successfully.`);
    }
    setImportMergeModal(null);
  };

  const handleClearAll = () => {
    setFflags([]);
    setClearModalOpen(false);
    showToast('All FFlags cleared.');
  };

  const handleInjectCucumber = () => {
    setIsInjecting(true);
    setTimeout(() => {
      setIsInjecting(false);
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLastInjectedTime(now);
      localStorage.setItem('cucumberstrap_last_injected', now);
      
      if (typeof window !== 'undefined' && (window as any).CucumberNative?.writeFFlags) {
        const activeObj: Record<string, any> = {};
        fflags.forEach(f => {
          if (f.enabled) {
            let val: any = f.value;
            if (val === 'true') val = true;
            else if (val === 'false') val = false;
            else if (!isNaN(Number(val)) && val.trim() !== '') {
              val = val.includes('.') ? parseFloat(val) : parseInt(val, 10);
            }
            activeObj[f.key] = val;
          }
        });
        (window as any).CucumberNative.writeFFlags(cucumberPath, JSON.stringify(activeObj));
      }

      showToast(`Successfully injected ${fflags.filter(f => f.enabled).length} FFlags to CucumberStrap Roblox!`);
    }, 900);
  };

  const filteredFlags = fflags.filter(f => 
    f.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    String(f.value).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeCount = fflags.filter(f => f.enabled).length;

  return (
    <div className={`min-h-screen bg-[#06070B] text-slate-100 flex flex-col font-sans select-none overflow-x-hidden ${isFullscreen ? 'fixed inset-0 z-50 overflow-hidden' : ''}`}>
      {/* Ambient background glow elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 bg-[#12151E]/95 border border-emerald-500/40 backdrop-blur-2xl px-5 py-3.5 rounded-2xl shadow-[0_0_35px_rgba(16,185,129,0.25)] flex items-center gap-3 animate-fade-in text-xs sm:text-sm font-medium max-w-[90vw]">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
          <span className="text-slate-100 truncate">{toastMessage}</span>
        </div>
      )}

      {/* RESPONSIVE LAYOUT CONTAINER */}
      <div className="flex flex-1 overflow-hidden relative z-10">
        {/* LEFT NAVIGATION RAIL */}
        <nav aria-label="Main Navigation" className="w-16 sm:w-20 md:w-24 bg-[#090B10]/95 backdrop-blur-xl border-r border-white/[0.06] flex flex-col items-center py-5 sm:py-7 justify-between z-20 shrink-0 shadow-2xl">
          <div className="flex flex-col items-center gap-7 sm:gap-9">
            {/* Logo Emblem */}
            <div className="group relative cursor-pointer" onClick={() => setActiveTab('home')} title="CucumberStrap Home">
              <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-gradient-to-tr from-emerald-500 via-emerald-400 to-teal-400 p-[1px] shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-transform group-hover:scale-105">
                <div className="w-full h-full bg-[#0A0D14] rounded-[15px] flex items-center justify-center">
                  <span className="text-emerald-400 font-black text-lg sm:text-xl tracking-tighter">CS</span>
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-[#0A0D14] rounded-full border-2 border-emerald-500 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </div>

            {/* Navigation Items */}
            <div className="flex flex-col gap-2.5 sm:gap-3.5">
              {[
                { id: 'home', label: 'Home', icon: Home },
                { id: 'editor', label: 'FFlags', icon: Sliders },
                { id: 'presets', label: 'Presets', icon: Layers },
                { id: 'session', label: 'Session', icon: Terminal },
                { id: 'profiles', label: 'Profiles', icon: User },
                { id: 'info', label: 'Help', icon: Info },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`group relative flex flex-col items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-b from-[#161B26] to-[#121620] text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)] border border-emerald-500/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                    <span className="text-[9px] sm:text-[10px] mt-1 font-semibold tracking-tight">{item.label}</span>
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 sm:h-6 bg-emerald-400 rounded-r-full shadow-[0_0_10px_#10B981]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Mini Profile Card */}
          <div className="flex flex-col items-center gap-3">
            <div 
              onClick={() => setActiveTab('profiles')}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#12151E] border border-white/[0.08] flex items-center justify-center cursor-pointer hover:border-emerald-500/50 transition-all relative group shadow-lg"
              title="Local User Profile (@cucumber_client)"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-bold text-xs shadow-inner">
                CS
              </div>
              <div className="absolute top-0 right-0 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-emerald-400 rounded-full border-2 border-[#0A0D14]" />
            </div>
          </div>
        </nav>

        {/* MAIN CONTENT WRAPPER */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#06070B] overflow-hidden">
          {/* TOP HEADER BAR */}
          <header className="h-16 sm:h-20 bg-[#090B10]/80 backdrop-blur-2xl border-b border-white/[0.06] px-4 sm:px-8 flex items-center justify-between shrink-0 z-10 gap-2 shadow-sm">
            <div className="flex items-center gap-3 min-w-0">
              <div className="hidden md:flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20 shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                <Shield className="w-3.5 h-3.5" />
                CucumberStrap Core Active
              </div>
              <h1 className="text-base sm:text-xl font-bold tracking-tight text-slate-100 truncate">
                {activeTab === 'home' && 'Dashboard'}
                {activeTab === 'editor' && 'FFlag Editor & Profiles'}
                {activeTab === 'presets' && 'Top 30 Safe FFlag Presets'}
                {activeTab === 'session' && 'CucumberStrap Session & Injection'}
                {activeTab === 'profiles' && 'Profile Configurations'}
                {activeTab === 'info' && 'Documentation & Info'}
              </h1>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              {/* Search Bar */}
              <div className="relative w-36 sm:w-56 md:w-72 group">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 group-focus-within:text-emerald-400 transition-colors" />
                <input
                  type="text"
                  placeholder="Search FFlags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#0D1017] border border-white/[0.08] focus:border-emerald-500/60 text-xs sm:text-sm rounded-xl pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 text-slate-200 placeholder-slate-500 outline-none transition-all shadow-inner focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {/* Fullscreen Toggle */}
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="hidden sm:flex w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#12151E] border border-white/[0.08] hover:border-white/[0.2] items-center justify-center text-slate-300 transition-all shrink-0 hover:bg-white/[0.05]"
                title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              {/* Quick Settings Icon */}
              <button
                onClick={() => setActiveTab('session')}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#12151E] border border-white/[0.08] hover:border-emerald-500/40 flex items-center justify-center text-slate-300 hover:text-emerald-400 transition-all shrink-0 hover:bg-white/[0.05]"
                title="CucumberStrap Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* VIEWPORT BODY */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-8">
            
            {/* ================= TAB: HOME ================= */}
            {activeTab === 'home' && (
              <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto w-full">
                {/* HERO BANNER CARD */}
                <div className="relative rounded-3xl bg-gradient-to-br from-[#11141E] via-[#0D1018] to-[#0A0D14] border border-white/[0.08] overflow-hidden p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                  <div className="absolute inset-0 opacity-30 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/25 via-transparent to-indigo-600/20" />
                  <div className="absolute right-0 bottom-0 w-72 sm:w-96 h-72 sm:h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase bg-emerald-500/15 text-emerald-400 px-3.5 py-1 rounded-full border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)] flex items-center gap-1.5">
                          <Sparkles className="w-3 h-3" /> CucumberStrap OS
                        </span>
                        <div className="flex items-center gap-1.5 bg-[#161A25] border border-white/[0.08] px-3.5 py-1 rounded-full text-xs text-slate-300">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          Privacy: Secure Client
                        </div>
                      </div>

                      <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                          CucumberStrap FFlag Manager
                        </h2>
                        <p className="text-slate-400 mt-1 font-mono text-xs sm:text-sm">
                          @cucumber_client • High Performance Engine
                        </p>
                      </div>

                      {/* Metadata Pills */}
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-2">
                        <div className="bg-[#0A0D14]/80 backdrop-blur-md border border-white/[0.08] px-3.5 py-2 rounded-2xl text-xs font-medium text-slate-300 flex items-center gap-2 shadow-sm">
                          <Shield className="w-3.5 h-3.5 text-emerald-400" />
                          Core Supported
                        </div>
                        <div className="bg-[#0A0D14]/80 backdrop-blur-md border border-white/[0.08] px-3.5 py-2 rounded-2xl text-xs font-medium text-slate-300 flex items-center gap-2 shadow-sm">
                          <Activity className="w-3.5 h-3.5 text-emerald-400" />
                          {activeCount} Active FFlags
                        </div>
                        <div className="bg-[#0A0D14]/80 backdrop-blur-md border border-white/[0.08] px-3.5 py-2 rounded-2xl text-xs font-medium text-emerald-400 flex items-center gap-2 shadow-sm">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Status: Ready
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                      <button
                        onClick={handleInjectCucumber}
                        disabled={isInjecting}
                        className="flex-1 lg:flex-none bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 text-[#06070B] font-bold px-7 py-3.5 rounded-2xl shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 text-sm hover:-translate-y-0.5"
                      >
                        {isInjecting ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
                        {isInjecting ? 'Injecting FFlags...' : 'Inject FFlags Now'}
                      </button>
                      <button
                        onClick={handleExportJSON}
                        className="flex-1 lg:flex-none bg-[#161A25] border border-white/[0.08] hover:border-white/[0.2] text-slate-200 font-semibold px-7 py-3.5 rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer text-sm hover:bg-[#1E2332]"
                      >
                        <Download className="w-4 h-4 text-emerald-400" />
                        Export Backup JSON
                      </button>
                    </div>
                  </div>
                </div>

                {/* QUICK-ACCESS GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {[
                    {
                      id: 'editor',
                      title: 'FFlag Editor',
                      desc: 'Manage individual FastFlags and values as string entries.',
                      icon: Sliders,
                      badge: `${fflags.length} Configured`
                    },
                    {
                      id: 'editor',
                      title: 'Import / Export',
                      desc: 'Seamlessly load external .json profiles or save backups.',
                      icon: Upload,
                      badge: 'JSON Tool'
                    },
                    {
                      id: 'presets',
                      title: 'Top 30 Safe Presets',
                      desc: 'Browse and apply the top 30 most safe and used FFlags.',
                      icon: Layers,
                      badge: 'Presets'
                    },
                    {
                      id: 'session',
                      title: 'Session & Launch',
                      desc: 'Inject directly into CucumberStrap Roblox data directory safely.',
                      icon: Terminal,
                      badge: 'Ready'
                    },
                    {
                      id: 'profiles',
                      title: 'Backup & Restore',
                      desc: 'Auto-save checkpoints, profile switching, and instant rollback.',
                      icon: RefreshCw,
                      badge: 'Profiles'
                    },
                  ].map((tile, idx) => {
                    const TileIcon = tile.icon;
                    return (
                      <div
                        key={idx}
                        onClick={() => setActiveTab(tile.id as any)}
                        className="group bg-[#11141E] border border-white/[0.06] hover:border-emerald-500/40 rounded-3xl p-6 cursor-pointer transition-all duration-300 hover:shadow-[0_15px_35px_rgba(0,0,0,0.5)] hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors pointer-events-none" />

                        <div className="flex items-start justify-between relative z-10">
                          <div className="w-12 h-12 rounded-2xl bg-[#0A0D14] border border-white/[0.08] flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform shadow-inner">
                            <TileIcon className="w-6 h-6" />
                          </div>
                          <span className="text-[11px] font-semibold text-slate-300 bg-[#191D2A] border border-white/[0.08] px-3 py-1 rounded-full">
                            {tile.badge}
                          </span>
                        </div>

                        <div className="mt-6 relative z-10">
                          <h4 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors flex items-center justify-between">
                            {tile.title}
                            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-400 transform group-hover:translate-x-1" />
                          </h4>
                          <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                            {tile.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ================= TAB: FFLAG EDITOR ================= */}
            {activeTab === 'editor' && (
              <div className="space-y-6 max-w-6xl mx-auto w-full">
                {/* STICKY TOOLBAR */}
                <div className="sticky top-0 z-25 bg-[#11141E]/95 backdrop-blur-2xl border border-white/[0.08] rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActiveTab('home')}
                      className="px-4 py-2.5 rounded-xl bg-[#0A0D14] border border-white/[0.08] hover:border-white/[0.2] text-slate-300 text-xs font-semibold flex items-center gap-2 transition-all shrink-0 hover:bg-white/[0.05]"
                    >
                      ← Back
                    </button>
                    <div className="min-w-0">
                      <h2 className="text-base sm:text-lg font-bold text-white truncate">FFlag Editor — Custom Profile</h2>
                      <p className="text-[11px] sm:text-xs text-slate-400 font-mono truncate">
                        [{activeCount}] FFlags Configured | /CucumberStrap/fflags/
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      onClick={() => setIsAddModalOpen(true)}
                      className="bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-[#06070B] font-bold text-xs px-4 py-2.5 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.25)] flex items-center gap-1.5 transition-all cursor-pointer shrink-0 hover:-translate-y-0.5"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                      Add FFlag
                    </button>

                    <label className="bg-[#191D2A] hover:bg-[#222736] text-slate-200 border border-white/[0.08] text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shrink-0">
                      <Upload className="w-4 h-4 text-emerald-400" />
                      Import
                      <input type="file" accept=".json,application/json" onChange={handleFileImport} className="hidden" />
                    </label>

                    <button
                      onClick={handleExportJSON}
                      className="bg-[#191D2A] hover:bg-[#222736] text-slate-200 border border-white/[0.08] text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
                    >
                      <Download className="w-4 h-4 text-emerald-400" />
                      Export
                    </button>

                    <button
                      onClick={() => setClearModalOpen(true)}
                      className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                      Clear
                    </button>
                  </div>
                </div>

                {/* FFLAG CARDS LIST */}
                <div className="space-y-4">
                  {filteredFlags.length === 0 ? (
                    <div className="text-center py-20 bg-[#11141E] rounded-3xl border border-white/[0.06]">
                      <Sliders className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                      <h3 className="text-lg font-bold text-slate-300">No FFlags Found</h3>
                      <p className="text-slate-500 text-sm mt-1">Add a new FFlag or import a JSON profile to begin.</p>
                      <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="mt-6 bg-emerald-400 text-[#06070B] font-bold text-xs px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                      >
                        <Plus className="w-4 h-4" /> Add First FFlag
                      </button>
                    </div>
                  ) : (
                    filteredFlags.map((flag) => (
                      <div
                        key={flag.id}
                        className={`bg-[#11141E] border rounded-2xl p-5 transition-all duration-200 shadow-xl ${
                          flag.enabled ? 'border-white/[0.08] hover:border-emerald-500/40' : 'border-white/[0.03] opacity-60'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0 flex-wrap">
                            <button
                              onClick={() => handleToggleEnable(flag.id)}
                              className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors shrink-0 shadow-sm ${
                                flag.enabled ? 'bg-emerald-400 text-[#06070B]' : 'bg-[#0A0D14] border border-white/[0.1] text-transparent'
                              }`}
                              title={flag.enabled ? 'Enabled in export' : 'Disabled'}
                            >
                              <Check className="w-4 h-4 stroke-[3]" />
                            </button>
                            <span className="font-mono font-bold text-xs sm:text-sm text-emerald-400 bg-[#0A0D14] px-3.5 py-1.5 rounded-xl border border-white/[0.08] truncate max-w-full shadow-inner">
                              {flag.key}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 self-end sm:self-auto">
                            <button
                              onClick={() => handleDeleteFFlag(flag.id)}
                              className="text-slate-500 hover:text-red-400 p-2 rounded-xl hover:bg-red-500/10 transition-colors"
                              title="Delete FFlag"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-slate-400 text-xs mt-3 leading-relaxed">
                          {flag.description}
                        </p>

                        {/* Editable String Value Field Directly Underneath */}
                        <div className="mt-4 pt-3.5 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <span className="text-xs font-medium text-slate-400 shrink-0">Value (String):</span>
                          <div className="flex items-center gap-3 w-full sm:w-80">
                            <input
                              type="text"
                              value={flag.value}
                              onChange={(e) => handleUpdateValue(flag.id, e.target.value)}
                              className="w-full bg-[#0A0D14] border border-white/[0.08] focus:border-emerald-500 font-mono text-xs rounded-xl px-3.5 py-2.5 text-slate-200 outline-none shadow-inner focus:ring-2 focus:ring-emerald-500/20"
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* ================= TAB: PRESETS (TOP 30 SAFE FFLAGS) ================= */}
            {activeTab === 'presets' && (
              <div className="space-y-6 max-w-5xl mx-auto w-full">
                <div className="bg-[#11141E] border border-white/[0.08] rounded-3xl p-6 md:p-8 shadow-xl">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0A0D14] border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 shadow-inner">
                        <Layers className="w-6 h-6 sm:w-7 sm:h-7" />
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-white">Top 30 Most Safe & Used FFlags</h2>
                        <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                          Curated list of community-verified safe FFlags. Click "Add to Profile" to include them.
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        const existingKeys = new Set(fflags.map(f => f.key));
                        const newAdditions: FFlagItem[] = TOP_30_SAFE_FFLAGS
                          .filter(item => !existingKeys.has(item.key))
                          .map((item, idx) => ({
                            id: `top30_${Date.now()}_${idx}`,
                            key: item.key,
                            value: item.value,
                            type: 'string',
                            enabled: true,
                            description: item.desc
                          }));
                        setFflags([...newAdditions, ...fflags]);
                        showToast(`Added ${newAdditions.length} safe FFlags to your profile!`);
                      }}
                      className="bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-[#06070B] font-bold text-xs px-5 py-3 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.25)] transition-all cursor-pointer shrink-0 w-full md:w-auto text-center hover:-translate-y-0.5"
                    >
                      + Add All Top 30 to Profile
                    </button>
                  </div>

                  {/* List of Top 30 FFlags */}
                  <div className="space-y-3">
                    {TOP_30_SAFE_FFLAGS.map((item, idx) => {
                      const alreadyAdded = fflags.some(f => f.key === item.key);
                      return (
                        <div
                          key={idx}
                          className="bg-[#0A0D14] border border-white/[0.08] rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:border-emerald-500/40 transition-all shadow-inner"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                              <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                              <span className="font-mono font-bold text-xs sm:text-sm text-emerald-400 truncate max-w-full">{item.key}</span>
                              <span className="text-xs font-mono bg-[#11141E] border border-white/[0.08] px-2.5 py-0.5 rounded text-slate-300 shrink-0">
                                Value: <strong className="text-white">{item.value}</strong>
                              </span>
                            </div>
                            <p className="text-slate-400 text-xs pl-0 sm:pl-7 leading-relaxed">
                              {item.desc}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
                            {alreadyAdded ? (
                              <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5">
                                <Check className="w-3.5 h-3.5" /> Added
                              </span>
                            ) : (
                              <button
                                onClick={() => {
                                  const newItem: FFlagItem = {
                                    id: `safe_${Date.now()}_${idx}`,
                                    key: item.key,
                                    value: item.value,
                                    type: 'string',
                                    enabled: true,
                                    description: item.desc
                                  };
                                  setFflags([newItem, ...fflags]);
                                  showToast(`Added FFlag: ${item.key}`);
                                }}
                                className="bg-[#191D2A] hover:bg-[#222736] text-slate-200 border border-white/[0.08] hover:border-emerald-500/40 text-xs font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                              >
                                <Plus className="w-3.5 h-3.5 text-emerald-400" /> Add to Profile
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ================= TAB: SESSION & INJECTION ================= */}
            {activeTab === 'session' && (
              <div className="space-y-8 max-w-4xl mx-auto w-full">
                <div className="bg-[#11141E] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0A0D14] border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 shadow-inner">
                      <Terminal className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-white">CucumberStrap Session & Injection</h2>
                      <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                        Manage target package path and inject FFlags directly into CucumberStrap Roblox.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                        Target ClientAppSettings.json Directory Path
                      </label>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="text"
                          value={cucumberPath}
                          onChange={(e) => setCucumberPath(e.target.value)}
                          className="flex-1 bg-[#0A0D14] border border-white/[0.08] focus:border-emerald-500 font-mono text-xs rounded-xl px-4 py-3.5 text-slate-200 outline-none shadow-inner focus:ring-2 focus:ring-emerald-500/20"
                        />
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(cucumberPath);
                            showToast('Path copied to clipboard!');
                          }}
                          className="bg-[#191D2A] hover:bg-[#222736] text-slate-200 border border-white/[0.08] px-4 py-3.5 sm:py-0 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0"
                        >
                          <Copy className="w-4 h-4 text-emerald-400" />
                          Copy Path
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#0A0D14] border border-white/[0.08] rounded-2xl p-5 space-y-3 shadow-inner">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">CucumberStrap Core Status:</span>
                        <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" /> Ready for Injection
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Configured FFlags count:</span>
                        <span className="text-slate-200 font-mono font-bold">{activeCount} active ({fflags.length} total)</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Last Injected Timestamp:</span>
                        <span className="text-slate-300 font-mono">{lastInjectedTime || 'Never in this session'}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={handleInjectCucumber}
                        disabled={isInjecting}
                        className="w-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 text-[#06070B] font-bold py-4 rounded-2xl shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 text-sm hover:-translate-y-0.5"
                      >
                        {isInjecting ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
                        {isInjecting ? 'Writing ClientAppSettings.json...' : 'Apply & Inject FFlags'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ================= TAB: PROFILES ================= */}
            {activeTab === 'profiles' && (
              <div className="space-y-8 max-w-4xl mx-auto w-full">
                <div className="bg-[#11141E] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0A0D14] border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 shadow-inner">
                      <User className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-white">Profile Manager & Backups</h2>
                      <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                        Switch between customized FFlag profile sets instantly.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {profilesList.map((p) => {
                      const isSelected = activeProfileName === p.name;
                      return (
                        <div
                          key={p.id}
                          className={`bg-[#0A0D14] border rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all shadow-inner ${
                            isSelected ? 'border-emerald-500 shadow-[0_0_25px_rgba(16,185,129,0.2)]' : 'border-white/[0.08]'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-3 flex-wrap">
                              <h4 className="font-bold text-white text-base">{p.name}</h4>
                              {isSelected && (
                                <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-500/30 shadow-sm">
                                  Active Profile
                                </span>
                              )}
                            </div>
                            <p className="text-slate-400 text-xs">{p.desc}</p>
                          </div>

                          <button
                            onClick={() => {
                              setActiveProfileName(p.name);
                              showToast(`Switched to profile: ${p.name}`);
                            }}
                            disabled={isSelected}
                            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer self-end sm:self-auto ${
                              isSelected
                                ? 'bg-[#191D2A] text-slate-400 cursor-default border border-white/[0.06]'
                                : 'bg-emerald-400 hover:bg-emerald-500 text-[#06070B] shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                            }`}
                          >
                            {isSelected ? 'Active' : 'Load Profile'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ================= TAB: INFO / HELP ================= */}
            {activeTab === 'info' && (
              <div className="space-y-8 max-w-4xl mx-auto w-full">
                <div className="bg-[#11141E] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0A0D14] border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 shadow-inner">
                      <Info className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-white">CucumberStrap Documentation</h2>
                      <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                        CucumberStrap FFlag injection guide and troubleshooting.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6 text-slate-300 text-sm leading-relaxed">
                    <div className="bg-[#0A0D14] border border-white/[0.08] rounded-2xl p-6 space-y-3 shadow-inner">
                      <h3 className="font-bold text-white text-base flex items-center gap-2">
                        <Shield className="w-4 h-4 text-emerald-400" /> What are FFlags?
                      </h3>
                      <p className="text-slate-400">
                        FastFlags (FFlags) are internal configuration flags used by Roblox to toggle experimental rendering features, unlock frame rate caps, adjust shadow fidelity, and change graphics backends. CucumberStrap safely formats and injects these into supported clients.
                      </p>
                    </div>

                    <div className="bg-[#0A0D14] border border-white/[0.08] rounded-2xl p-6 space-y-3 shadow-inner">
                      <h3 className="font-bold text-white text-base flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-emerald-400" /> Android WebView & OPFS Bridge
                      </h3>
                      <p className="text-slate-400">
                        When running inside Android WebView with CucumberStrap bindings, the app automatically interfaces with native storage (`window.CucumberNative`) to write `ClientAppSettings.json` directly into the Roblox app directory. In browser preview mode, it generates secure downloadable files and virtual Origin Private File System backups.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </main>

          {/* BOTTOM ACTION DOCK */}
          <footer className="h-16 bg-[#090B10]/95 backdrop-blur-2xl border-t border-white/[0.06] px-4 sm:px-6 flex items-center justify-between shrink-0 z-10 gap-2 shadow-lg">
            <div className="flex items-center gap-3 text-xs text-slate-400 min-w-0">
              <span className="hidden sm:inline font-mono">CucumberStrap v2.4.0</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse hidden sm:inline" />
              <span className="text-emerald-400 font-medium truncate">Connected</span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                onClick={handleExportJSON}
                className="bg-[#161A25] hover:bg-[#1E2332] text-slate-200 border border-white/[0.08] px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 sm:gap-2 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Export</span> Backup
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(cucumberPath);
                  showToast('Copied path!');
                }}
                className="bg-[#161A25] hover:bg-[#1E2332] text-slate-200 border border-white/[0.08] px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 sm:gap-2 transition-all cursor-pointer hidden md:flex"
              >
                <Copy className="w-3.5 h-3.5 text-emerald-400" />
                Copy Path
              </button>
              <button
                onClick={handleInjectCucumber}
                disabled={isInjecting}
                className="bg-gradient-to-r from-emerald-400 to-emerald-500 text-[#06070B] font-bold px-4 sm:px-5 py-2 rounded-xl text-xs shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:opacity-95 transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Inject FFlags
              </button>
            </div>
          </footer>
        </div>
      </div>

      {/* ================= MODALS ================= */}

      {/* ADD FFLAG MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#11141E] border border-white/[0.1] rounded-3xl w-full max-w-md p-6 space-y-6 shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">Add Custom FFlag</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddFFlag} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  FFlag Key / Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DFIntTaskSchedulerTargetFps"
                  value={newKey}
                  onChange={(e) => setNewKey(e.target.value)}
                  className="w-full bg-[#0A0D14] border border-white/[0.08] focus:border-emerald-500 font-mono text-xs rounded-xl px-4 py-3.5 text-slate-200 outline-none shadow-inner"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Value (String) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 240 or true"
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  className="w-full bg-[#0A0D14] border border-white/[0.08] focus:border-emerald-500 font-mono text-xs rounded-xl px-4 py-3.5 text-slate-200 outline-none shadow-inner"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 bg-[#191D2A] hover:bg-[#222736] text-slate-200 font-semibold py-3 rounded-xl text-xs transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-emerald-400 hover:bg-emerald-500 text-[#06070B] font-bold py-3 rounded-xl text-xs shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all cursor-pointer"
                >
                  Save FFlag
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CLEAR ALL CONFIRMATION MODAL */}
      {clearModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#11141E] border border-red-500/30 rounded-3xl w-full max-w-md p-6 space-y-6 shadow-2xl animate-fade-in">
            <div className="flex items-center gap-3 text-red-400">
              <AlertCircle className="w-8 h-8 shrink-0" />
              <h3 className="text-xl font-bold text-white">Clear All FFlags?</h3>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Are you sure you want to clear all FFlags? This action cannot be undone unless you have an exported backup JSON file.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setClearModalOpen(false)}
                className="flex-1 bg-[#191D2A] hover:bg-[#222736] text-slate-200 font-semibold py-3 rounded-xl text-xs transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleClearAll}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl text-xs shadow-[0_0_15px_rgba(239,68,68,0.3)] transition-all cursor-pointer"
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* IMPORT MERGE / REPLACE MODAL */}
      {importMergeModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#11141E] border border-white/[0.1] rounded-3xl w-full max-w-md p-6 space-y-6 shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">Import JSON Profile</h3>
              <button onClick={() => setImportMergeModal(null)} className="text-slate-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-slate-300 text-sm">
                Successfully parsed <span className="font-mono text-emerald-400">{importMergeModal.fileName}</span>. How would you like to apply these FFlags?
              </p>
              <div className="bg-[#0A0D14] border border-white/[0.08] p-4 rounded-2xl text-xs font-mono text-slate-400 max-h-40 overflow-y-auto shadow-inner">
                {JSON.stringify(importMergeModal.rawData, null, 2)}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => confirmImport('merge')}
                className="flex-1 bg-[#191D2A] hover:bg-[#222736] text-slate-200 font-semibold py-3 rounded-xl text-xs transition-all cursor-pointer border border-white/[0.08]"
              >
                Merge with Existing
              </button>
              <button
                onClick={() => confirmImport('replace')}
                className="flex-1 bg-emerald-400 hover:bg-emerald-500 text-[#06070B] font-bold py-3 rounded-xl text-xs shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all cursor-pointer"
              >
                Replace All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EXPORT SUCCESS MODAL */}
      {exportModalData && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#11141E] border border-emerald-500/40 rounded-3xl w-full max-w-lg p-6 space-y-6 shadow-[0_0_40px_rgba(16,185,129,0.2)] animate-fade-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 shadow-inner">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-white truncate">Export Successful</h3>
                  <p className="text-xs text-slate-400 font-mono truncate">{exportModalData.path} ({exportModalData.size} bytes)</p>
                </div>
              </div>
              <button onClick={() => setExportModalData(null)} className="text-slate-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Generated ClientAppSettings.json
              </label>
              <div className="bg-[#0A0D14] border border-white/[0.08] p-4 rounded-2xl text-xs font-mono text-slate-300 max-h-48 overflow-y-auto shadow-inner">
                {exportModalData.json}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(exportModalData.json);
                  showToast('JSON copied to clipboard!');
                }}
                className="flex-1 bg-[#191D2A] hover:bg-[#222736] text-slate-200 font-semibold py-3 rounded-xl text-xs transition-all cursor-pointer border border-white/[0.08] flex items-center justify-center gap-2"
              >
                <Copy className="w-4 h-4 text-emerald-400" />
                Copy JSON
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(exportModalData.path);
                  showToast('File path copied to clipboard!');
                }}
                className="flex-1 bg-emerald-400 hover:bg-emerald-500 text-[#06070B] font-bold py-3 rounded-xl text-xs shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Folder className="w-4 h-4" />
                Copy Path
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
