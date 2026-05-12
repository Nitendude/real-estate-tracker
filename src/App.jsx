import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Banknote,
  Bell,
  Building2,
  Camera,
  CheckCircle2,
  Clock3,
  FileImage,
  Filter,
  Home,
  MessageSquareText,
  Plus,
  Search,
  ShieldCheck,
  UserRound,
  Wrench,
} from 'lucide-react'
import './App.css'

const initialRenters = [
  {
    id: 1,
    name: 'Maya Santos',
    unit: 'Apt 2B',
    property: 'Maple Court',
    rent: 1450,
    dueDate: 'May 5, 2026',
    paid: 1450,
    status: 'Paid',
    phone: '+1 (555) 018-2241',
  },
  {
    id: 2,
    name: 'Jon Bell',
    unit: 'Townhome 4',
    property: 'Cedar Row',
    rent: 2100,
    dueDate: 'May 1, 2026',
    paid: 900,
    status: 'Partial',
    phone: '+1 (555) 018-5167',
  },
  {
    id: 3,
    name: 'Priya Nair',
    unit: 'Studio 8',
    property: 'Harbor Flats',
    rent: 1225,
    dueDate: 'May 3, 2026',
    paid: 0,
    status: 'Overdue',
    phone: '+1 (555) 018-9930',
  },
  {
    id: 4,
    name: 'Elena Cruz',
    unit: 'Apt 6A',
    property: 'Maple Court',
    rent: 1680,
    dueDate: 'May 12, 2026',
    paid: 0,
    status: 'Pending',
    phone: '+1 (555) 018-6320',
  },
]

const initialReports = [
  {
    id: 101,
    tenant: 'Jon Bell',
    unit: 'Townhome 4',
    property: 'Cedar Row',
    category: 'Water damage',
    urgency: 'High',
    status: 'In Review',
    submitted: 'May 10, 2026',
    description: 'Ceiling stain appeared after heavy rain. Paint is bubbling near the hallway light.',
    attachments: [
      {
        name: 'ceiling-stain.jpg',
        url: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=500&q=80',
      },
    ],
  },
  {
    id: 102,
    tenant: 'Priya Nair',
    unit: 'Studio 8',
    property: 'Harbor Flats',
    category: 'Appliance',
    urgency: 'Medium',
    status: 'Submitted',
    submitted: 'May 11, 2026',
    description: 'Refrigerator is running but not cooling. Food spoiled overnight.',
    attachments: [
      {
        name: 'fridge-panel.jpg',
        url: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=500&q=80',
      },
    ],
  },
  {
    id: 103,
    tenant: 'Maya Santos',
    unit: 'Apt 2B',
    property: 'Maple Court',
    category: 'Door lock',
    urgency: 'Low',
    status: 'Scheduled',
    submitted: 'May 7, 2026',
    description: 'Balcony door lock sticks and needs force to close.',
    attachments: [],
  },
]

const reportStatuses = ['Submitted', 'In Review', 'Scheduled', 'Resolved']
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

function statusClass(status) {
  return status.toLowerCase().replaceAll(' ', '-')
}

function App() {
  const [renters, setRenters] = useState(initialRenters)
  const [reports, setReports] = useState(initialReports)
  const [activeView, setActiveView] = useState('admin')
  const [query, setQuery] = useState('')
  const [reportForm, setReportForm] = useState({
    tenant: 'Elena Cruz',
    unit: 'Apt 6A',
    category: 'Structural damage',
    urgency: 'Medium',
    description: '',
    attachments: [],
  })

  const totals = useMemo(() => {
    const rentDue = renters.reduce((sum, renter) => sum + renter.rent, 0)
    const collected = renters.reduce((sum, renter) => sum + renter.paid, 0)
    const openReports = reports.filter((report) => report.status !== 'Resolved').length

    return {
      rentDue,
      collected,
      overdue: rentDue - collected,
      openReports,
    }
  }, [renters, reports])

  const filteredRenters = renters.filter((renter) =>
    `${renter.name} ${renter.unit} ${renter.property} ${renter.status}`.toLowerCase().includes(query.toLowerCase()),
  )

  function updatePayment(id, status) {
    setRenters((current) =>
      current.map((renter) => {
        if (renter.id !== id) return renter
        const paid = status === 'Paid' ? renter.rent : status === 'Partial' ? Math.round(renter.rent / 2) : 0
        return { ...renter, status, paid }
      }),
    )
  }

  function updateReportStatus(id, status) {
    setReports((current) => current.map((report) => (report.id === id ? { ...report, status } : report)))
  }

  function handleAttachment(event) {
    const files = Array.from(event.target.files || [])
    if (!files.length) return

    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader()
            reader.onload = () => resolve({ name: file.name, url: reader.result })
            reader.readAsDataURL(file)
          }),
      ),
    ).then((attachments) => {
      setReportForm((current) => ({ ...current, attachments: [...current.attachments, ...attachments] }))
    })
  }

  function submitReport(event) {
    event.preventDefault()
    const tenant = renters.find((renter) => renter.name === reportForm.tenant)
    const report = {
      id: Date.now(),
      tenant: reportForm.tenant,
      unit: tenant?.unit || reportForm.unit,
      property: tenant?.property || 'Unassigned',
      category: reportForm.category,
      urgency: reportForm.urgency,
      status: 'Submitted',
      submitted: 'May 12, 2026',
      description: reportForm.description || 'No description provided.',
      attachments: reportForm.attachments,
    }

    setReports((current) => [report, ...current])
    setReportForm((current) => ({ ...current, description: '', attachments: [] }))
    setActiveView('admin')
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Building2 size={24} aria-hidden="true" />
          </div>
          <div>
            <p>RentFlow</p>
            <span>Property payments and reports</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Primary">
          <button className={activeView === 'admin' ? 'active' : ''} type="button" onClick={() => setActiveView('admin')}>
            <ShieldCheck size={18} aria-hidden="true" />
            Admin desk
          </button>
          <button className={activeView === 'tenant' ? 'active' : ''} type="button" onClick={() => setActiveView('tenant')}>
            <UserRound size={18} aria-hidden="true" />
            Tenant portal
          </button>
        </nav>

        <div className="sidebar-note">
          <Bell size={18} aria-hidden="true" />
          <div>
            <strong>{totals.openReports} open reports</strong>
            <span>Review urgent damages before approving repairs.</span>
          </div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">{activeView === 'admin' ? 'Owner dashboard' : 'Renter self-service'}</p>
            <h1>{activeView === 'admin' ? 'Track rent, repairs, and evidence.' : 'Submit a property report.'}</h1>
          </div>
          <div className="search-box">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search renters"
              aria-label="Search renters"
            />
          </div>
        </header>

        {activeView === 'admin' ? (
          <>
            <section className="metric-grid" aria-label="Rent overview">
              <Metric icon={Banknote} label="Collected" value={money.format(totals.collected)} tone="green" />
              <Metric icon={Clock3} label="Outstanding" value={money.format(totals.overdue)} tone="amber" />
              <Metric icon={Wrench} label="Open reports" value={totals.openReports} tone="blue" />
              <Metric icon={Home} label="Managed units" value={renters.length} tone="gray" />
            </section>

            <section className="split-layout">
              <div className="panel wide-panel">
                <div className="panel-heading">
                  <div>
                    <p className="eyebrow">Payments</p>
                    <h2>Renters</h2>
                  </div>
                  <button className="icon-button" type="button" aria-label="Filter renters" title="Filter renters">
                    <Filter size={18} aria-hidden="true" />
                  </button>
                </div>

                <div className="renter-list">
                  {filteredRenters.map((renter) => (
                    <article className="renter-row" key={renter.id}>
                      <div className="avatar" aria-hidden="true">
                        {renter.name
                          .split(' ')
                          .map((part) => part[0])
                          .join('')}
                      </div>
                      <div className="renter-main">
                        <strong>{renter.name}</strong>
                        <span>
                          {renter.property} • {renter.unit} • Due {renter.dueDate}
                        </span>
                      </div>
                      <div className="rent-amount">
                        <strong>{money.format(renter.paid)}</strong>
                        <span>of {money.format(renter.rent)}</span>
                      </div>
                      <span className={`status-pill ${statusClass(renter.status)}`}>{renter.status}</span>
                      <select
                        value={renter.status}
                        onChange={(event) => updatePayment(renter.id, event.target.value)}
                        aria-label={`Update payment status for ${renter.name}`}
                      >
                        <option>Paid</option>
                        <option>Pending</option>
                        <option>Partial</option>
                        <option>Overdue</option>
                      </select>
                    </article>
                  ))}
                </div>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <p className="eyebrow">Reports</p>
                    <h2>Damage inbox</h2>
                  </div>
                  <button className="primary-button" type="button" onClick={() => setActiveView('tenant')}>
                    <Plus size={16} aria-hidden="true" />
                    New
                  </button>
                </div>

                <div className="report-stack">
                  {reports.map((report) => (
                    <ReportCard key={report.id} report={report} onStatusChange={updateReportStatus} />
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          <section className="tenant-layout">
            <form className="panel report-form" onSubmit={submitReport}>
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Evidence upload</p>
                  <h2>Report damage or maintenance</h2>
                </div>
                <Camera size={22} aria-hidden="true" />
              </div>

              <div className="form-grid">
                <label>
                  Tenant
                  <select
                    value={reportForm.tenant}
                    onChange={(event) => {
                      const tenant = renters.find((renter) => renter.name === event.target.value)
                      setReportForm((current) => ({
                        ...current,
                        tenant: event.target.value,
                        unit: tenant?.unit || current.unit,
                      }))
                    }}
                  >
                    {renters.map((renter) => (
                      <option key={renter.id}>{renter.name}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Category
                  <select
                    value={reportForm.category}
                    onChange={(event) => setReportForm((current) => ({ ...current, category: event.target.value }))}
                  >
                    <option>Structural damage</option>
                    <option>Water damage</option>
                    <option>Appliance</option>
                    <option>Door lock</option>
                    <option>Electrical</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Urgency
                  <select
                    value={reportForm.urgency}
                    onChange={(event) => setReportForm((current) => ({ ...current, urgency: event.target.value }))}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </label>
              </div>

              <label>
                Description
                <textarea
                  value={reportForm.description}
                  onChange={(event) => setReportForm((current) => ({ ...current, description: event.target.value }))}
                  placeholder="Describe the damage, where it is located, and when it started."
                  rows="6"
                />
              </label>

              <label className="upload-zone">
                <FileImage size={22} aria-hidden="true" />
                <strong>Add screenshots or photos</strong>
                <span>JPG, PNG, or screenshots from the property</span>
                <input type="file" accept="image/*" multiple onChange={handleAttachment} />
              </label>

              {reportForm.attachments.length > 0 && (
                <div className="attachment-grid">
                  {reportForm.attachments.map((attachment) => (
                    <figure key={`${attachment.name}-${attachment.url}`}>
                      <img src={attachment.url} alt={attachment.name} />
                      <figcaption>{attachment.name}</figcaption>
                    </figure>
                  ))}
                </div>
              )}

              <button className="submit-button" type="submit">
                <MessageSquareText size={18} aria-hidden="true" />
                Submit report
              </button>
            </form>

            <div className="panel tenant-summary">
              <p className="eyebrow">Tenant view</p>
              <h2>What renters can see</h2>
              <div className="tenant-card">
                <CheckCircle2 size={20} aria-hidden="true" />
                <div>
                  <strong>Rent status</strong>
                  <span>Current balance, due date, and payment state.</span>
                </div>
              </div>
              <div className="tenant-card">
                <AlertTriangle size={20} aria-hidden="true" />
                <div>
                  <strong>Report trail</strong>
                  <span>Submitted damage reports with photos and status updates.</span>
                </div>
              </div>
              <div className="tenant-card">
                <Wrench size={20} aria-hidden="true" />
                <div>
                  <strong>Repair progress</strong>
                  <span>Landlord review, scheduled service, and resolution history.</span>
                </div>
              </div>
            </div>
          </section>
        )}
      </section>
    </main>
  )
}

function Metric({ icon: Icon, label, value, tone }) {
  return (
    <article className={`metric-card ${tone}`}>
      <Icon size={22} aria-hidden="true" />
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  )
}

function ReportCard({ report, onStatusChange }) {
  return (
    <article className="report-card">
      <div className="report-topline">
        <div>
          <strong>{report.category}</strong>
          <span>
            {report.tenant} • {report.property} • {report.unit}
          </span>
        </div>
        <span className={`urgency ${report.urgency.toLowerCase()}`}>{report.urgency}</span>
      </div>
      <p>{report.description}</p>
      {report.attachments.length > 0 && (
        <div className="mini-gallery">
          {report.attachments.map((attachment) => (
            <img src={attachment.url} alt={attachment.name} key={`${report.id}-${attachment.name}`} />
          ))}
        </div>
      )}
      <div className="report-actions">
        <span>{report.submitted}</span>
        <select value={report.status} onChange={(event) => onStatusChange(report.id, event.target.value)}>
          {reportStatuses.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </div>
    </article>
  )
}

export default App
