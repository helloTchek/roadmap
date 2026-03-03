import { useState, useRef, useEffect, useCallback } from 'react'
import './App.css'

interface FeatureDetail {
  id: string
  title: string
  description: string
  value: string
  highlights: string[]
  image?: string
  track: 'digital' | 'ai' | 'future' | 'done'
  tag?: { label: string; type: string }
  metric?: string
  quarter?: 'Q1' | 'Q2'
}

interface HeroContent {
  title1: string
  title2: string
  subtitle: string
  badge: string
}

interface PhaseLabel {
  phase1Title: string
  phase1Span: string
  phase2Title: string
  phase2Span: string
  q1Label: string
  q2Label: string
}

const TAG_OPTIONS = [
  { label: 'New', type: 'new' },
  { label: 'Upgrade', type: 'upgrade' },
  { label: 'Integration', type: 'integration' },
  { label: 'Done', type: 'done' },
]

const defaultHero: HeroContent = {
  title1: 'Product',
  title2: 'Roadmap',
  subtitle: "Our vision for the future of AI-powered vehicle inspection. Here's what we're building to transform the automotive industry.",
  badge: '2026 Strategy',
}

const defaultPhaseLabels: PhaseLabel = {
  phase1Title: 'Now →',
  phase1Span: 'June 2026',
  phase2Title: 'After',
  phase2Span: 'June 2026',
  q1Label: 'Q1 — Jan → Mar 2026',
  q2Label: 'Q2 — Apr → Jun 2026',
}

const defaultFeatures: FeatureDetail[] = [
  {
    id: 'f1', title: 'New Hub "Vehicle List"',
    description: 'Redesigned vehicle list interface with advanced filtering, sorting, and batch operations.',
    value: 'Cut fleet management time in half with faster search, bulk actions, and a modern interface.',
    highlights: ['⚡ Enhanced Performance', '🖥️ Modern, Responsive Design', '🔍 Advanced Filtering & Bulk Actions'],
    image: '/vehicle-list-preview.png', track: 'digital', tag: { label: 'New', type: 'new' }, quarter: 'Q1',
  },
  {
    id: 'f2', title: 'Add Damage Detection',
    description: 'AI-assisted damage detection integrated directly into the damage addition workflow.',
    value: 'Reduce manual damage input errors and speed up the annotation process with AI suggestions.',
    highlights: ['🎯 Streamlined damage addition process', '🤖 AI suggestions while adding damages', '📸 Smart image analysis during input'],
    track: 'digital', tag: { label: 'Integration', type: 'integration' }, quarter: 'Q1',
  },
  {
    id: 'f3', title: 'Configuration Interface',
    description: 'Centralized configuration panel for customizing inspection workflows and parameters. Internal rollout first, then customer-facing.',
    value: 'Enable self-service workflow customization — reduce support tickets and onboarding time.',
    highlights: ['⚙️ Centralized workflow customization', '🏢 Internal rollout first', '👥 Customer-facing in a second phase'],
    track: 'digital', tag: { label: 'New', type: 'new' }, quarter: 'Q2',
  },
  {
    id: 'f4', title: 'New Hub "Fast-Track"',
    description: 'Streamlined fast-track inspection flow for quick vehicle assessments — remote and on-site.',
    value: 'Complete a vehicle assessment in under 5 minutes — on-site or remotely.',
    highlights: ['🚀 Quick vehicle assessments', '🌐 Remote inspection support', '📍 On-site inspection support'],
    track: 'digital', tag: { label: 'New', type: 'new' }, quarter: 'Q1',
  },
  {
    id: 'f5', title: 'New Hub "Report"',
    description: 'Enhanced reporting with smart damage grouping logic for clearer condition reports.',
    value: 'Deliver clearer, more professional reports — fewer back-and-forth with customers.',
    highlights: ['📊 Smart damage grouping', '📄 Clearer condition reports', '🔗 Logical damage associations'],
    track: 'digital', tag: { label: 'New', type: 'new' }, quarter: 'Q2',
  },
  {
    id: 'f6', title: 'Dynamic Repair Costs',
    description: 'Real-time repair cost estimation that adapts to market data and vehicle specifics.',
    value: 'Improve quote accuracy and reduce manual pricing effort with market-adaptive estimates.',
    highlights: ['💰 Market-adaptive pricing', '🚗 Vehicle-specific estimates', '📈 Real-time cost updates'],
    track: 'digital', tag: { label: 'Upgrade', type: 'upgrade' }, quarter: 'Q2',
  },
  {
    id: 'f7', title: 'New SI Flow',
    description: 'Smarter Shoot & Inspect flow for quicker inspections and higher detection performance.',
    value: 'Faster inspections with fewer missed damages — directly improving customer satisfaction.',
    highlights: ['🧠 Smarter capture guidance', '⚡ Quicker inspection flow', '🎯 Higher detection performance'],
    track: 'ai', tag: { label: 'New', type: 'new' }, metric: '📈 +3 pts recall', quarter: 'Q2',
  },
  {
    id: 'f8', title: 'AI Model — New Release with 3D Integration',
    description: 'Next-generation damage detection model incorporating 3D vehicle understanding for higher accuracy.',
    value: 'Catch more damages automatically — reduce expert review workload and improve trust in AI results.',
    highlights: ['🧊 3D vehicle understanding', '🎯 Higher detection accuracy', '🔬 Advanced model architecture'],
    track: 'ai', tag: { label: 'Upgrade', type: 'upgrade' }, metric: '📈 +5 pts recall', quarter: 'Q1',
  },
  {
    id: 'f9', title: 'New Part Segmentation Model',
    description: 'Advanced part segmentation for precise identification of vehicle components and damage zones.',
    value: 'Enable precise per-part damage attribution — critical for accurate repair cost allocation.',
    highlights: ['🔍 Precise part identification', '🗺️ Accurate damage zone mapping', '🧩 Component-level analysis'],
    track: 'ai', tag: { label: 'New', type: 'new' }, quarter: 'Q2',
  },
]

const defaultFutureFeatures: FeatureDetail[] = [
  {
    id: 'ff1', title: 'New Shoot & Inspect',
    description: 'Improved experience with real-time guidance, video capture, and enhanced user interaction.',
    value: 'Make inspections accessible to non-experts with guided capture and video support.',
    highlights: ['🎥 Video capture support', '🧭 Real-time guidance', '✨ Enhanced user interaction'],
    track: 'future',
  },
  {
    id: 'ff2', title: 'Dynamic Shoot & Inspect',
    description: 'Dynamic masks and repair cost overlays adapting in real-time during the inspection flow.',
    value: 'Get instant cost visibility during capture — no waiting for post-processing.',
    highlights: ['🎭 Dynamic masks overlay', '💰 Real-time repair cost display', '🔄 Adaptive inspection flow'],
    track: 'future',
  },
  {
    id: 'ff3', title: 'New BI Pages in Webapp',
    description: 'Business Intelligence dashboards directly in the web application for data-driven insights.',
    value: 'Turn inspection data into actionable business intelligence without third-party tools.',
    highlights: ['📊 Interactive dashboards', '📈 Data-driven insights', '🖥️ In-app analytics'],
    track: 'future',
  },
  {
    id: 'ff4', title: 'Image / SI Detection',
    description: 'Image-level and Shoot & Inspect-level damage detection for more flexible analysis.',
    value: 'Analyze damages from any image source — not just structured Shoot & Inspect sessions.',
    highlights: ['🖼️ Image-level detection', '📱 SI-level detection', '🔀 Flexible analysis modes'],
    track: 'future',
  },
  {
    id: 'ff5', title: 'Quality Check for Non-Carbody Images',
    description: 'Extending quality control to images beyond the car body — interior, tyres, rims, documents, and more.',
    value: 'Ensure consistent image quality across the full inspection — not just exterior shots.',
    highlights: ['🪑 Interior image validation', '🔘 Tyre & rim quality checks', '📄 Document image verification', '🔍 Expanded coverage beyond car body'],
    track: 'future',
  },
  {
    id: 'ff6', title: 'Tyre & Windshield Detection',
    description: 'Automated detection of tyre wear and windshield damage for a more complete vehicle condition assessment.',
    value: 'Cover critical safety components — reducing missed damages on tyres and windshields.',
    highlights: ['🔘 Tyre wear level detection', '🪟 Windshield crack & chip detection', '🛡️ Safety-critical damage coverage', '📋 Integrated into condition reports'],
    track: 'future',
  },
  {
    id: 'ff7', title: 'Comparison',
    description: 'Side-by-side inspection comparison designed for fleet management and rental workflows — track vehicle condition over time.',
    value: 'Prove damage accountability at check-in/check-out — essential for fleet managers and rental companies.',
    highlights: ['↔️ Before/after inspection comparison', '🚗 Check-in vs check-out analysis', '🏢 Fleet condition tracking over time', '📝 Rental damage accountability reports'],
    track: 'future',
  },
  {
    id: 'ff8', title: 'Parent & Subsidiary Company Logic',
    description: 'Hierarchical company structure with parent-subsidiary relationships for centralized fleet management and reporting across entities.',
    value: 'Manage multiple subsidiaries from a single parent account — unified oversight with per-entity control.',
    highlights: ['🏛️ Parent-subsidiary hierarchy', '📊 Cross-entity reporting', '🔐 Per-entity access controls', '🏢 Centralized fleet management'],
    track: 'future',
  },
  {
    id: 'ff9', title: 'Multi-Company User Access',
    description: 'Users can be linked to multiple companies instead of a single one, enabling cross-company collaboration and shared resources.',
    value: 'One user, multiple companies — ideal for consultants, auditors, and multi-site managers.',
    highlights: ['👤 User linked to multiple companies', '🔄 Seamless company switching', '🤝 Cross-company collaboration', '🔑 Role-based access per company'],
    track: 'future',
  },
]

const defaultDoneFeatures: FeatureDetail[] = [
  {
    id: 'd1', title: 'Multiple Workflows per Company',
    description: 'Support for multiple inspection workflows per company, enabling different processes for different use cases within the same account.',
    value: 'Tailor inspection flows per use case — no more one-size-fits-all for multi-activity companies.',
    highlights: ['🔀 Multiple workflows per account', '🏢 Use-case specific inspection flows', '⚡ Flexible company configuration'],
    track: 'done',
    tag: { label: 'Done', type: 'done' },
  },
  {
    id: 'd2', title: 'Warning Lights Detection Model',
    description: 'New AI model for detecting and classifying dashboard warning lights, including distinction between alert (!) and parking (P) indicators.',
    value: 'Automate warning light identification — no more manual dashboard checks or misclassifications.',
    highlights: ['🚨 Warning light detection', '⚠️ Alert (!) vs Parking (P) classification', '🤖 Automated dashboard analysis'],
    track: 'done',
    tag: { label: 'Done', type: 'done' },
  },
  {
    id: 'd3', title: 'OCR Reading Model',
    description: 'New-generation OCR model for reading license plates, VIN numbers, and mileage with over 95% accuracy.',
    value: 'Eliminate manual data entry errors — license plates, VIN, and mileage read automatically at >95% accuracy.',
    highlights: ['🔤 License plate recognition', '🔢 VIN number extraction', '🛣️ Mileage reading', '🎯 >95% accuracy'],
    track: 'done',
    tag: { label: 'Done', type: 'done' },
    metric: '🎯 >95% accuracy',
  },
  {
    id: 'd4', title: 'Image-Based Part Attribution',
    description: 'Automatic part attribution based on image naming conventions, enabling precise mapping of images to vehicle parts — particularly useful for rims.',
    value: 'Automatically link images to the correct vehicle part — critical for rim-specific damage tracking.',
    highlights: ['🖼️ Image name-based part mapping', '🔘 Rim-specific attribution', '🔗 Automatic image-to-part linking', '📋 Cleaner inspection reports'],
    track: 'done',
    tag: { label: 'Done', type: 'done' },
  },
]

const STORAGE_KEY = 'tchek-roadmap-data'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* fallback to defaults */ }
  return null
}

function saveToStorage(data: {
  features: FeatureDetail[]
  futureFeatures: FeatureDetail[]
  doneFeatures: FeatureDetail[]
  hero: HeroContent
  phaseLabels: PhaseLabel
}) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

let nextId = 100

// ===== Editable Text Component =====
function EditableText({
  value,
  onChange,
  editing,
  className,
  tag = 'span',
  multiline = false,
}: {
  value: string
  onChange: (v: string) => void
  editing: boolean
  className?: string
  tag?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3'
  multiline?: boolean
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (ref.current && ref.current.innerText !== value) {
      ref.current.innerText = value
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing])

  const props = {
    className: editing ? `${className || ''} editable-field` : className,
    ...(editing ? {
      ref: ref as any,
      contentEditable: true,
      suppressContentEditableWarning: true,
      onBlur: () => { if (ref.current) onChange(ref.current.innerText.trim()) },
      onKeyDown: (e: React.KeyboardEvent) => {
        if (!multiline && e.key === 'Enter') { e.preventDefault(); (e.target as HTMLElement).blur() }
      },
    } : {}),
  }

  const content = editing ? undefined : value

  if (tag === 'div') return <div {...props}>{content}</div>
  if (tag === 'p') return <p {...props}>{content}</p>
  if (tag === 'h1') return <h1 {...props}>{content}</h1>
  if (tag === 'h2') return <h2 {...props}>{content}</h2>
  if (tag === 'h3') return <h3 {...props}>{content}</h3>
  return <span {...props}>{content}</span>
}

// ===== Main App =====
function App() {
  const stored = loadFromStorage()
  const [features, setFeatures] = useState<FeatureDetail[]>(stored?.features || defaultFeatures)
  const [futureFeatures, setFutureFeatures] = useState<FeatureDetail[]>(stored?.futureFeatures || defaultFutureFeatures)
  const [doneFeatures, setDoneFeatures] = useState<FeatureDetail[]>(stored?.doneFeatures || defaultDoneFeatures)
  const [hero, setHero] = useState<HeroContent>(stored?.hero || defaultHero)
  const [phaseLabels, setPhaseLabels] = useState<PhaseLabel>(stored?.phaseLabels || defaultPhaseLabels)
  const [editing, setEditing] = useState(false)
  const [selectedFeature, setSelectedFeature] = useState<FeatureDetail | null>(null)
  const [dragItem, setDragItem] = useState<{ id: string; list: 'features' | 'future' | 'done' } | null>(null)

  // Auto-save when data changes
  useEffect(() => {
    saveToStorage({ features, futureFeatures, doneFeatures, hero, phaseLabels })
  }, [features, futureFeatures, doneFeatures, hero, phaseLabels])

  // Feature update helpers
  const updateFeature = useCallback((id: string, patch: Partial<FeatureDetail>) => {
    setFeatures(prev => prev.map(f => f.id === id ? { ...f, ...patch } : f))
  }, [])

  const updateFutureFeature = useCallback((id: string, patch: Partial<FeatureDetail>) => {
    setFutureFeatures(prev => prev.map(f => f.id === id ? { ...f, ...patch } : f))
  }, [])

  const updateDoneFeature = useCallback((id: string, patch: Partial<FeatureDetail>) => {
    setDoneFeatures(prev => prev.map(f => f.id === id ? { ...f, ...patch } : f))
  }, [])

  const deleteFeature = (id: string) => {
    setFeatures(prev => prev.filter(f => f.id !== id))
  }

  const deleteFutureFeature = (id: string) => {
    setFutureFeatures(prev => prev.filter(f => f.id !== id))
  }

  const deleteDoneFeature = (id: string) => {
    setDoneFeatures(prev => prev.filter(f => f.id !== id))
  }

  const addFeature = (track: 'digital' | 'ai', quarter: 'Q1' | 'Q2') => {
    const newF: FeatureDetail = {
      id: `f_${nextId++}`,
      title: 'New Feature',
      description: 'Description goes here.',
      value: 'Customer value goes here.',
      highlights: ['✨ Highlight 1'],
      track,
      tag: { label: 'New', type: 'new' },
      quarter,
    }
    setFeatures(prev => [...prev, newF])
  }

  const addFutureFeature = () => {
    const newF: FeatureDetail = {
      id: `ff_${nextId++}`,
      title: 'New Feature',
      description: 'Description goes here.',
      value: 'Customer value goes here.',
      highlights: ['✨ Highlight 1'],
      track: 'future',
    }
    setFutureFeatures(prev => [...prev, newF])
  }

  const addDoneFeature = () => {
    const newF: FeatureDetail = {
      id: `d_${nextId++}`,
      title: 'Completed Feature',
      description: 'Description goes here.',
      value: 'Customer value goes here.',
      highlights: ['✨ Highlight 1'],
      track: 'done',
      tag: { label: 'Done', type: 'done' },
    }
    setDoneFeatures(prev => [...prev, newF])
  }

  // Drag & drop
  const handleDragStart = (id: string, list: 'features' | 'future' | 'done') => {
    setDragItem({ id, list })
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (targetId: string, targetList: 'features' | 'future' | 'done') => {
    if (!dragItem) return

    if (dragItem.list === targetList) {
      const setter = targetList === 'features' ? setFeatures : targetList === 'future' ? setFutureFeatures : setDoneFeatures
      setter(prev => {
        const items = [...prev]
        const fromIdx = items.findIndex(f => f.id === dragItem.id)
        const toIdx = items.findIndex(f => f.id === targetId)
        if (fromIdx === -1 || toIdx === -1) return prev
        const [moved] = items.splice(fromIdx, 1)
        items.splice(toIdx, 0, moved)
        return items
      })
    }
    setDragItem(null)
  }

  // Filtered lists
  const digitalQ1 = features.filter(f => f.track === 'digital' && f.quarter === 'Q1')
  const digitalQ2 = features.filter(f => f.track === 'digital' && f.quarter === 'Q2')
  const aiQ1 = features.filter(f => f.track === 'ai' && f.quarter === 'Q1')
  const aiQ2 = features.filter(f => f.track === 'ai' && f.quarter === 'Q2')

  // Render card
  const renderCard = (feature: FeatureDetail, list: 'features' | 'future' | 'done') => {
    const trackClass = feature.track === 'future' ? 'future' : feature.track
    const updater = list === 'features' ? updateFeature : list === 'future' ? updateFutureFeature : updateDoneFeature
    const deleter = list === 'features' ? deleteFeature : list === 'future' ? deleteFutureFeature : deleteDoneFeature

    return (
      <div
        key={feature.id}
        className={`card ${trackClass} clickable ${dragItem?.id === feature.id ? 'dragging' : ''}`}
        draggable={editing}
        onDragStart={() => handleDragStart(feature.id, list)}
        onDragOver={handleDragOver}
        onDrop={() => handleDrop(feature.id, list)}
        onClick={() => { if (!editing) setSelectedFeature(feature) }}
      >
        {editing && (
          <button className="card-delete" onClick={(e) => { e.stopPropagation(); deleter(feature.id) }} title="Delete card">✕</button>
        )}
        <div className="card-top-row">
          <EditableText
            value={feature.title}
            onChange={(v) => updater(feature.id, { title: v })}
            editing={editing}
            className="card-title"
            tag="div"
          />
          {feature.quarter && editing ? (
            <select
              className={`card-quarter-select ${feature.quarter.toLowerCase()}`}
              value={feature.quarter}
              onChange={(e) => updater(feature.id, { quarter: e.target.value as 'Q1' | 'Q2' })}
              onClick={(e) => e.stopPropagation()}
            >
              <option value="Q1">Q1</option>
              <option value="Q2">Q2</option>
            </select>
          ) : feature.quarter ? (
            <span className={`card-quarter ${feature.quarter.toLowerCase()}`}>{feature.quarter}</span>
          ) : null}
        </div>
        <EditableText
          value={feature.value}
          onChange={(v) => updater(feature.id, { value: v })}
          editing={editing}
          className="card-value"
          tag="div"
          multiline
        />
        <div className="card-footer">
          {feature.tag && editing ? (
            <select
              className={`card-tag-select ${feature.tag.type}`}
              value={feature.tag.type}
              onChange={(e) => {
                const opt = TAG_OPTIONS.find(t => t.type === e.target.value)
                if (opt) updater(feature.id, { tag: opt })
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {TAG_OPTIONS.map(t => (
                <option key={t.type} value={t.type}>{t.label}</option>
              ))}
            </select>
          ) : feature.tag ? (
            <span className={`card-tag ${feature.tag.type}`}>{feature.tag.label}</span>
          ) : null}
          {feature.metric && (
            <EditableText
              value={feature.metric}
              onChange={(v) => updater(feature.id, { metric: v })}
              editing={editing}
              className="card-metric"
              tag="span"
            />
          )}
        </div>
      </div>
    )
  }

  const renderTrackSection = (
    trackLabel: string,
    trackIcon: string,
    items: FeatureDetail[],
    track: 'digital' | 'ai',
    quarter: 'Q1' | 'Q2',
  ) => (
    <div className="track">
      <div className="track-header">
        <div className={`track-icon ${track}`}>{trackIcon}</div>
        <span className="track-label">{trackLabel}</span>
        <span className="track-count">{items.length} items</span>
      </div>
      <div className="card-list">
        {items.map(f => renderCard(f, 'features'))}
        {editing && (
          <button className="add-card-btn" onClick={() => addFeature(track, quarter)}>
            + Add {trackLabel} Card
          </button>
        )}
      </div>
    </div>
  )

  const resetToDefaults = () => {
    if (confirm('Reset all changes to defaults? This cannot be undone.')) {
      setFeatures(defaultFeatures)
      setFutureFeatures(defaultFutureFeatures)
      setDoneFeatures(defaultDoneFeatures)
      setHero(defaultHero)
      setPhaseLabels(defaultPhaseLabels)
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  const downloadPDF = () => {
    window.print()
  }

  return (
    <div className={`app ${editing ? 'edit-mode' : ''}`}>
      {/* ===== Toolbar ===== */}
      <div className="edit-toolbar">
        <button className="pdf-btn" onClick={downloadPDF}>
          📄 Download PDF
        </button>
        <button
          className={`edit-toggle ${editing ? 'active' : ''}`}
          onClick={() => setEditing(!editing)}
        >
          {editing ? '✓ Done Editing' : '✏️ Edit Mode'}
        </button>
        {editing && (
          <button className="reset-btn" onClick={resetToDefaults}>
            ↺ Reset
          </button>
        )}
      </div>

      {/* ===== Hero ===== */}
      <section className="hero">
        <svg className="hero-logo" viewBox="0 0 200 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle"
            fill="#1ADF6D" fontFamily="Inter, sans-serif" fontSize="36" fontWeight="800"
            letterSpacing="-1">tchek</text>
        </svg>

        <h1 className="hero-title">
          <EditableText value={hero.title1} onChange={(v) => setHero(h => ({ ...h, title1: v }))} editing={editing} tag="span" />
          {' '}
          <EditableText value={hero.title2} onChange={(v) => setHero(h => ({ ...h, title2: v }))} editing={editing} tag="span" className="hero-title-accent" />
        </h1>

        <EditableText
          value={hero.subtitle}
          onChange={(v) => setHero(h => ({ ...h, subtitle: v }))}
          editing={editing}
          className="hero-subtitle"
          tag="p"
          multiline
        />

        <div className="hero-year">
          <span>●</span>{' '}
          <EditableText value={hero.badge} onChange={(v) => setHero(h => ({ ...h, badge: v }))} editing={editing} tag="span" />
        </div>
      </section>

      {/* ===== Timeline ===== */}
      <div className="timeline-container">
        <div className="timeline-nav">
          <span className="timeline-label current">Now</span>
          <div className="timeline-line active" />
          <span className="timeline-label">Q1</span>
          <div className="timeline-line active" />
          <div className="timeline-dot" />
          <div className="timeline-line active" />
          <span className="timeline-label">Q2</span>
          <div className="timeline-line active" />
          <span className="timeline-label">June 2026</span>
          <div className="timeline-line future-line" />
          <div className="timeline-dot future" />
          <div className="timeline-line future-line" />
          <span className="timeline-label" style={{ color: 'var(--gray-400)' }}>H2 2026+</span>
        </div>

        {/* ===== Completed Early 2026 ===== */}
        <section className="phase fade-in-up">
          <div className="phase-header">
            <span className="phase-badge done">✓ Completed</span>
            <h2 className="phase-title">
              Early <span className="phase-title-accent">2026</span>
            </h2>
            <div className="phase-separator" />
          </div>

          <div className="done-grid">
            {doneFeatures.map((feature) => renderCard(feature, 'done'))}
            {editing && (
              <button className="add-card-btn" onClick={addDoneFeature}>
                + Add Completed Feature
              </button>
            )}
          </div>
        </section>

        {/* ===== Phase 1 ===== */}
        <section className="phase fade-in-up">
          <div className="phase-header">
            <span className="phase-badge active">● In Progress</span>
            <h2 className="phase-title">
              <EditableText value={phaseLabels.phase1Title} onChange={(v) => setPhaseLabels(l => ({ ...l, phase1Title: v }))} editing={editing} tag="span" />
              {' '}
              <EditableText value={phaseLabels.phase1Span} onChange={(v) => setPhaseLabels(l => ({ ...l, phase1Span: v }))} editing={editing} tag="span" className="phase-title-accent" />
            </h2>
            <div className="phase-separator" />
          </div>

          {/* Q1 */}
          <div className="sub-phase">
            <div className="sub-phase-header">
              <EditableText
                value={phaseLabels.q1Label}
                onChange={(v) => setPhaseLabels(l => ({ ...l, q1Label: v }))}
                editing={editing}
                className="sub-phase-badge q1"
                tag="span"
              />
              <div className="sub-phase-line" />
            </div>
            <div className="tracks">
              {renderTrackSection('Digital', '🖥️', digitalQ1, 'digital', 'Q1')}
              {renderTrackSection('AI', '🧠', aiQ1, 'ai', 'Q1')}
            </div>
          </div>

          {/* Q2 */}
          <div className="sub-phase">
            <div className="sub-phase-header">
              <EditableText
                value={phaseLabels.q2Label}
                onChange={(v) => setPhaseLabels(l => ({ ...l, q2Label: v }))}
                editing={editing}
                className="sub-phase-badge q2"
                tag="span"
              />
              <div className="sub-phase-line" />
            </div>
            <div className="tracks">
              {renderTrackSection('Digital', '🖥️', digitalQ2, 'digital', 'Q2')}
              {renderTrackSection('AI', '🧠', aiQ2, 'ai', 'Q2')}
            </div>
          </div>
        </section>

        {/* ===== Phase 2 ===== */}
        <section className="phase fade-in-up">
          <div className="phase-header">
            <span className="phase-badge upcoming">◎ Upcoming</span>
            <h2 className="phase-title">
              <EditableText value={phaseLabels.phase2Title} onChange={(v) => setPhaseLabels(l => ({ ...l, phase2Title: v }))} editing={editing} tag="span" />
              {' '}
              <EditableText value={phaseLabels.phase2Span} onChange={(v) => setPhaseLabels(l => ({ ...l, phase2Span: v }))} editing={editing} tag="span" className="phase-title-accent" />
            </h2>
            <div className="phase-separator" />
          </div>

          <div className="future-grid">
            {futureFeatures.map((feature) => renderCard(feature, 'future'))}
            {editing && (
              <button className="add-card-btn future-add" onClick={addFutureFeature}>
                + Add Feature
              </button>
            )}
            {!editing && (
              <div className="card more-items">
                .../...
              </div>
            )}
          </div>
        </section>
      </div>

      {/* ===== Footer ===== */}
      <footer className="footer">
        <p>
          <span className="footer-brand">tchek</span>
          <span className="footer-green">.ai</span>
          {' '} — Product Roadmap 2026
        </p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.75rem' }}>AI-powered vehicle inspection technology</p>
      </footer>

      {/* ===== Modal ===== */}
      {selectedFeature && !editing && (
        <div className="modal-overlay" onClick={() => setSelectedFeature(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedFeature(null)}>✕</button>

            <div className="modal-header">
              <div className={`modal-track-badge ${selectedFeature.track}`}>
                {selectedFeature.track === 'digital' ? '🖥️ Digital' :
                  selectedFeature.track === 'ai' ? '🧠 AI' :
                    selectedFeature.track === 'done' ? '✓ Completed' : '🔮 Upcoming'}
              </div>
              {selectedFeature.tag && (
                <span className={`card-tag ${selectedFeature.tag.type}`}>{selectedFeature.tag.label}</span>
              )}
              {selectedFeature.quarter && (
                <span className={`card-quarter ${selectedFeature.quarter.toLowerCase()}`}>{selectedFeature.quarter}</span>
              )}
              {selectedFeature.metric && (
                <span className="card-metric">{selectedFeature.metric}</span>
              )}
            </div>

            <h2 className="modal-title">{selectedFeature.title}</h2>

            <div className="modal-value-banner">
              💡 {selectedFeature.value}
            </div>

            <p className="modal-description">{selectedFeature.description}</p>

            {selectedFeature.image && (
              <div className="modal-image-container">
                <img src={selectedFeature.image} alt={selectedFeature.title} className="modal-image" />
              </div>
            )}

            {selectedFeature.highlights && selectedFeature.highlights.length > 0 && (
              <div className="modal-highlights">
                <h3 className="modal-highlights-title">What's included:</h3>
                <ul className="modal-highlights-list">
                  {selectedFeature.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
