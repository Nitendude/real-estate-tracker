import { useMemo, useState } from 'react'
import {
  Banknote,
  Bell,
  Building2,
  Camera,
  CheckCircle2,
  Clock3,
  Download,
  FileImage,
  FileText,
  LogOut,
  MessageSquareText,
  Moon,
  Plus,
  Printer,
  ReceiptText,
  RotateCcw,
  Search,
  ShieldCheck,
  Sun,
  UserRound,
  Wrench,
} from 'lucide-react'
import './App.css'

const initialRenters = [
  {
    id: 1,
    name: 'Maria Dela Cruz',
    unit: 'Unit 2B',
    property: 'Sampaguita Residences',
    rent: 18000,
    dueDate: 'May 5, 2026',
    paid: 18000,
    status: 'Paid',
    phone: '+63 917 555 2241',
    email: 'maria@example.com',
    history: [
      { month: 'March 2026', amount: 18000, status: 'Paid', receipt: 'RF-1001' },
      { month: 'April 2026', amount: 18000, status: 'Paid', receipt: 'RF-1027' },
      { month: 'May 2026', amount: 18000, status: 'Paid', receipt: 'RF-1055' },
    ],
  },
  {
    id: 2,
    name: 'Juan Reyes',
    unit: 'Townhouse 4',
    property: 'Mabuhay Townhomes',
    rent: 32000,
    dueDate: 'May 1, 2026',
    paid: 15000,
    status: 'Partial',
    phone: '+63 917 555 5167',
    email: 'juan@example.com',
    history: [
      { month: 'March 2026', amount: 32000, status: 'Paid', receipt: 'RF-1008' },
      { month: 'April 2026', amount: 32000, status: 'Paid', receipt: 'RF-1033' },
      { month: 'May 2026', amount: 15000, status: 'Partial', receipt: 'RF-1061' },
    ],
  },
  {
    id: 3,
    name: 'Ana Garcia',
    unit: 'Studio 8',
    property: 'Bayani Flats',
    rent: 14500,
    dueDate: 'May 3, 2026',
    paid: 0,
    status: 'Overdue',
    phone: '+63 917 555 9930',
    email: 'ana@example.com',
    history: [
      { month: 'March 2026', amount: 14500, status: 'Paid', receipt: 'RF-1015' },
      { month: 'April 2026', amount: 14500, status: 'Paid', receipt: 'RF-1042' },
      { month: 'May 2026', amount: 0, status: 'Overdue', receipt: 'Pending' },
    ],
  },
  {
    id: 4,
    name: 'Paolo Santos',
    unit: 'Unit 6A',
    property: 'Sampaguita Residences',
    rent: 22000,
    dueDate: 'May 12, 2026',
    paid: 0,
    status: 'Pending',
    phone: '+63 917 555 6320',
    email: 'paolo@example.com',
    history: [
      { month: 'March 2026', amount: 22000, status: 'Paid', receipt: 'RF-1019' },
      { month: 'April 2026', amount: 22000, status: 'Paid', receipt: 'RF-1049' },
      { month: 'May 2026', amount: 0, status: 'Pending', receipt: 'Pending' },
    ],
  },
]

const initialReports = [
  {
    id: 101,
    tenant: 'Juan Reyes',
    unit: 'Townhouse 4',
    property: 'Mabuhay Townhomes',
    category: 'Water damage',
    urgency: 'High',
    status: 'In Review',
    submitted: 'May 10, 2026',
    assignedTo: 'Bayanihan Maintenance',
    repairCost: 7800,
    tenantConfirmed: false,
    description: 'Ceiling stain appeared after heavy rain. Paint is bubbling near the hallway light.',
    attachments: [
      {
        name: 'ceiling-stain.jpg',
        url: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=500&q=80',
      },
    ],
    afterPhotos: [],
    comments: [
      { author: 'Miguel Lopez', body: 'Contractor requested. Waiting on roof inspection.', time: 'May 10, 2026' },
    ],
    timeline: ['Submitted', 'Viewed by landlord', 'Assigned to Bayanihan Maintenance'],
  },
  {
    id: 102,
    tenant: 'Ana Garcia',
    unit: 'Studio 8',
    property: 'Bayani Flats',
    category: 'Appliance',
    urgency: 'Medium',
    status: 'Submitted',
    submitted: 'May 11, 2026',
    assignedTo: 'Unassigned',
    repairCost: 0,
    tenantConfirmed: false,
    description: 'Refrigerator is running but not cooling. Food spoiled overnight.',
    attachments: [
      {
        name: 'fridge-panel.jpg',
        url: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=500&q=80',
      },
    ],
    afterPhotos: [],
    comments: [],
    timeline: ['Submitted'],
  },
  {
    id: 103,
    tenant: 'Maria Dela Cruz',
    unit: 'Unit 2B',
    property: 'Sampaguita Residences',
    category: 'Door lock',
    urgency: 'Low',
    status: 'Scheduled',
    submitted: 'May 7, 2026',
    assignedTo: 'Kandado Pros',
    repairCost: 2500,
    tenantConfirmed: false,
    description: 'Balcony door lock sticks and needs force to close.',
    attachments: [],
    afterPhotos: [],
    comments: [{ author: 'Maria Dela Cruz', body: 'I am available Friday morning.', time: 'May 8, 2026' }],
    timeline: ['Submitted', 'Viewed by landlord', 'Repair scheduled'],
  },
]

const reportStatuses = ['Submitted', 'In Review', 'Scheduled', 'Resolved']
const categories = ['Structural damage', 'Water damage', 'Appliance', 'Door lock', 'Electrical', 'Other']
const vendors = ['Unassigned', 'Bayanihan Maintenance', 'Kandado Pros', 'Kusina Appliance Repair', 'Meralco Partner Electrician']
const money = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 })
const demoSteps = {
  landlord: [
    'Review the KPI cards and monthly snapshot.',
    'Search a renter, update payment status, then send a reminder.',
    'Open the damage inbox, assign a vendor, add repair cost, and print a report preview.',
    'Export the CSV, switch theme, then enable Client Mode before presenting.',
  ],
  tenant: [
    'Show the tenant balance and payment history.',
    'Click Pay Rent to simulate an in-app payment.',
    'Submit a repair report with an uploaded photo.',
    'Open an existing report, add a comment, and print the report preview.',
  ],
}

function statusClass(status) {
  return status.toLowerCase().replaceAll(' ', '-')
}

function createAccounts(renters) {
  return [
    {
      id: 'landlord',
      role: 'landlord',
      name: 'Miguel Lopez',
      label: 'Landlord',
      detail: 'Manage all renters, rent payments, and damage reports.',
    },
    ...renters.map((renter) => ({
      id: `tenant-${renter.id}`,
      role: 'tenant',
      name: renter.name,
      label: 'Tenant',
      detail: `${renter.property} • ${renter.unit}`,
      renterId: renter.id,
    })),
  ]
}

function App() {
  const [renters, setRenters] = useState(initialRenters)
  const [reports, setReports] = useState(initialReports)
  const [nextRenterId, setNextRenterId] = useState(5)
  const [nextReportId, setNextReportId] = useState(200)
  const [nextPaymentId, setNextPaymentId] = useState(7000)
  const [currentUser, setCurrentUser] = useState(null)
  const [theme, setTheme] = useState('light')
  const [clientMode, setClientMode] = useState(false)
  const [demoStep, setDemoStep] = useState(0)
  const [previewReport, setPreviewReport] = useState(null)
  const [paymentRenter, setPaymentRenter] = useState(null)
  const [paymentForm, setPaymentForm] = useState({ amount: '', method: 'GCash', reference: '' })
  const [paymentReceipt, setPaymentReceipt] = useState(null)
  const [query, setQuery] = useState('')
  const [reportFilter, setReportFilter] = useState('All')
  const [toast, setToast] = useState('')
  const [newComment, setNewComment] = useState({})
  const [renterForm, setRenterForm] = useState({
    name: '',
    property: '',
    unit: '',
    rent: '',
    dueDate: '',
    phone: '',
    email: '',
  })
  const [reportForm, setReportForm] = useState({
    category: 'Structural damage',
    urgency: 'Medium',
    description: '',
    attachments: [],
  })

  const accounts = useMemo(() => createAccounts(renters), [renters])
  const loggedInTenant = currentUser?.role === 'tenant' ? renters.find((renter) => renter.id === currentUser.renterId) : null
  const tenantReports = loggedInTenant ? reports.filter((report) => report.tenant === loggedInTenant.name) : []
  const filteredRenters = renters.filter((renter) =>
    `${renter.name} ${renter.unit} ${renter.property} ${renter.status}`.toLowerCase().includes(query.toLowerCase()),
  )
  const filteredReports = reports.filter((report) => reportFilter === 'All' || report.status === reportFilter)

  const totals = useMemo(() => {
    const rentDue = renters.reduce((sum, renter) => sum + renter.rent, 0)
    const collected = renters.reduce((sum, renter) => sum + renter.paid, 0)
    const openReports = reports.filter((report) => report.status !== 'Resolved').length
    const repairCosts = reports.reduce((sum, report) => sum + Number(report.repairCost || 0), 0)

    return {
      rentDue,
      collected,
      overdue: rentDue - collected,
      openReports,
      repairCosts,
    }
  }, [renters, reports])

  const statusCounts = useMemo(
    () =>
      reportStatuses.map((status) => ({
        status,
        count: reports.filter((report) => report.status === status).length,
      })),
    [reports],
  )

  const activity = useMemo(() => {
    const reportItems = reports.slice(0, 4).map((report) => `${report.status}: ${report.category} for ${report.tenant}`)
    const paymentItems = renters
      .filter((renter) => renter.status !== 'Paid')
      .map((renter) => `${renter.status}: ${renter.name} owes ${money.format(renter.rent - renter.paid)}`)

    return [...reportItems, ...paymentItems].slice(0, 6)
  }, [renters, reports])

  function flash(message) {
    setToast(message)
  }

  function login(account) {
    setCurrentUser(account)
    setQuery('')
    setDemoStep(0)
    setReportForm({
      category: 'Structural damage',
      urgency: 'Medium',
      description: '',
      attachments: [],
    })
    flash(`Signed in as ${account.name}`)
  }

  function logout() {
    setCurrentUser(null)
    setQuery('')
    setToast('')
    setPreviewReport(null)
  }

  function resetDemoData() {
    setRenters(initialRenters)
    setReports(initialReports)
    setNextRenterId(5)
    setNextReportId(200)
    setNextPaymentId(7000)
    setQuery('')
    setReportFilter('All')
    setNewComment({})
    setRenterForm({ name: '', property: '', unit: '', rent: '', dueDate: '', phone: '', email: '' })
    setReportForm({ category: 'Structural damage', urgency: 'Medium', description: '', attachments: [] })
    setDemoStep(0)
    setPreviewReport(null)
    setPaymentRenter(null)
    setPaymentReceipt(null)
    flash('Demo data reset')
  }

  function openPayment(renter) {
    const balance = Math.max(renter.rent - renter.paid, 0)
    setPaymentRenter(renter)
    setPaymentReceipt(null)
    setPaymentForm({
      amount: String(balance || renter.rent),
      method: 'GCash',
      reference: `PAY-${renter.id}-0526`,
    })
  }

  function closePayment() {
    setPaymentRenter(null)
    setPaymentReceipt(null)
  }

  function confirmPayment(event) {
    event.preventDefault()
    if (!paymentRenter) return

    const amount = Math.max(0, Math.min(Number(paymentForm.amount || 0), paymentRenter.rent - paymentRenter.paid))
    if (!amount) return

    const paidTotal = paymentRenter.paid + amount
    const status = paidTotal >= paymentRenter.rent ? 'Paid' : 'Partial'
    const receipt = `RF-${paymentForm.method.toUpperCase().replaceAll(' ', '')}-${nextPaymentId}`

    setRenters((current) =>
      current.map((item) =>
        item.id === paymentRenter.id
          ? {
              ...item,
              paid: paidTotal,
              status,
              history: item.history.map((historyItem) =>
                historyItem.month === 'May 2026'
                  ? { ...historyItem, amount: paidTotal, status, receipt }
                  : historyItem,
              ),
            }
          : item,
      ),
    )
    setPaymentReceipt({
      receipt,
      tenant: paymentRenter.name,
      amount,
      method: paymentForm.method,
      reference: paymentForm.reference || 'Demo reference',
      balance: paymentRenter.rent - paidTotal,
      date: 'May 12, 2026',
    })
    setNextPaymentId((current) => current + 1)
    flash(`Payment posted: ${money.format(amount)}`)
  }

  function updatePayment(id, status) {
    setRenters((current) =>
      current.map((renter) => {
        if (renter.id !== id) return renter
        const paid = status === 'Paid' ? renter.rent : status === 'Partial' ? Math.round(renter.rent / 2) : 0
        const latestHistory = renter.history.map((item) =>
          item.month === 'May 2026'
            ? { ...item, amount: paid, status, receipt: status === 'Paid' ? `RF-10${60 + renter.id}` : item.receipt }
            : item,
        )
        return { ...renter, status, paid, history: latestHistory }
      }),
    )
    flash(`Payment marked ${status}`)
  }

  function updateRenter(id, field, value) {
    setRenters((current) =>
      current.map((renter) =>
        renter.id === id
          ? {
              ...renter,
              [field]: field === 'rent' || field === 'paid' ? Number(value) : value,
            }
          : renter,
      ),
    )
  }

  function addRenter(event) {
    event.preventDefault()
    if (!renterForm.name || !renterForm.property || !renterForm.unit || !renterForm.rent) return

    const rent = Number(renterForm.rent)
    const renter = {
      id: nextRenterId,
      name: renterForm.name,
      unit: renterForm.unit,
      property: renterForm.property,
      rent,
      dueDate: renterForm.dueDate || 'June 1, 2026',
      paid: 0,
      status: 'Pending',
      phone: renterForm.phone || '+63 917 555 0000',
      email: renterForm.email || 'newtenant@example.com',
      history: [
        { month: 'March 2026', amount: rent, status: 'Paid', receipt: `RF-11${nextRenterId}` },
        { month: 'April 2026', amount: rent, status: 'Paid', receipt: `RF-12${nextRenterId}` },
        { month: 'May 2026', amount: 0, status: 'Pending', receipt: 'Pending' },
      ],
    }

    setRenters((current) => [...current, renter])
    setNextRenterId((current) => current + 1)
    setRenterForm({ name: '', property: '', unit: '', rent: '', dueDate: '', phone: '', email: '' })
    flash(`${renter.name} added as a tenant account`)
  }

  function updateReport(id, patch) {
    setReports((current) =>
      current.map((report) => {
        if (report.id !== id) return report
        const nextTimeline =
          patch.status && patch.status !== report.status ? [...report.timeline, `Status changed to ${patch.status}`] : report.timeline
        return { ...report, ...patch, timeline: nextTimeline }
      }),
    )
  }

  function addComment(reportId, author) {
    const body = (newComment[reportId] || '').trim()
    if (!body) return

    setReports((current) =>
      current.map((report) =>
        report.id === reportId
          ? {
              ...report,
              comments: [...report.comments, { author, body, time: 'May 12, 2026' }],
              timeline: [...report.timeline, `${author} commented`],
            }
          : report,
      ),
    )
    setNewComment((current) => ({ ...current, [reportId]: '' }))
    flash('Comment added')
  }

  function confirmResolved(reportId) {
    updateReport(reportId, { tenantConfirmed: true })
    setReports((current) =>
      current.map((report) =>
        report.id === reportId ? { ...report, timeline: [...report.timeline, 'Tenant confirmed resolution'] } : report,
      ),
    )
    flash('Resolution confirmed')
  }

  function sendReminder(renter) {
    flash(`Demo reminder queued for ${renter.name}: ${money.format(renter.rent - renter.paid)} outstanding`)
  }

  function downloadCsv() {
    const rows = [
      ['Tenant', 'Property', 'Unit', 'Rent', 'Paid', 'Status', 'Open Reports'],
      ...renters.map((renter) => [
        renter.name,
        renter.property,
        renter.unit,
        renter.rent,
        renter.paid,
        renter.status,
        reports.filter((report) => report.tenant === renter.name && report.status !== 'Resolved').length,
      ]),
    ]
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'rentflow-demo-report.csv'
    link.click()
    URL.revokeObjectURL(url)
    flash('CSV report exported')
  }

  function downloadStatement(renter) {
    const rows = renter.history.map((item) => `${item.month}: ${money.format(item.amount)} - ${item.status} - ${item.receipt}`)
    const blob = new Blob([[`${renter.name} statement`, `${renter.property} ${renter.unit}`, ...rows].join('\n')], {
      type: 'text/plain;charset=utf-8;',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${renter.name.toLowerCase().replaceAll(' ', '-')}-statement.txt`
    link.click()
    URL.revokeObjectURL(url)
    flash('Statement downloaded')
  }

  function handleAttachment(event, target = 'new-report') {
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
      if (target === 'new-report') {
        setReportForm((current) => ({ ...current, attachments: [...current.attachments, ...attachments] }))
      } else {
        setReports((current) =>
          current.map((report) =>
            report.id === target
              ? {
                  ...report,
                  afterPhotos: [...report.afterPhotos, ...attachments],
                  timeline: [...report.timeline, 'After-repair photo added'],
                }
              : report,
          ),
        )
        flash('After-repair photo added')
      }
    })
  }

  function submitReport(event) {
    event.preventDefault()
    if (!loggedInTenant) return

    const priorityStatus = reportForm.urgency === 'High' ? 'In Review' : 'Submitted'
    const report = {
      id: nextReportId,
      tenant: loggedInTenant.name,
      unit: loggedInTenant.unit,
      property: loggedInTenant.property,
      category: reportForm.category,
      urgency: reportForm.urgency,
      status: priorityStatus,
      submitted: 'May 12, 2026',
      assignedTo: reportForm.urgency === 'High' ? 'Bayanihan Maintenance' : 'Unassigned',
      repairCost: 0,
      tenantConfirmed: false,
      description: reportForm.description || 'No description provided.',
      attachments: reportForm.attachments,
      afterPhotos: [],
      comments: [],
      timeline: ['Submitted', ...(priorityStatus === 'In Review' ? ['Auto-prioritized for landlord review'] : [])],
    }

    setReports((current) => [report, ...current])
    setNextReportId((current) => current + 1)
    setReportForm((current) => ({ ...current, description: '', attachments: [] }))
    flash('Report submitted and added to your history')
  }

  if (!currentUser) {
    const landlordAccount = accounts.find((a) => a.role === 'landlord')
    const tenantAccounts = accounts.filter((a) => a.role === 'tenant')

    return (
      <main className={`login-page ${theme}`}>
        <div className="login-container">
          <section className="login-hero">
            <div className="brand">
              <div className="brand-mark">
                <Building2 size={28} aria-hidden="true" />
              </div>
              <div>
                <p>RentFlow</p>
                <span>Property Management</span>
              </div>
            </div>
            <div className="hero-copy">
              <h1>Welcome to the Demo Workspace</h1>
              <p>Experience how RentFlow simplifies property payments, maintenance requests, and tenant communication.</p>
            </div>
            <div className="hero-features">
              <div className="feature-item">
                <Banknote size={20} aria-hidden="true" />
                <span>Track rent payments</span>
              </div>
              <div className="feature-item">
                <Wrench size={20} aria-hidden="true" />
                <span>Manage repair reports</span>
              </div>
              <div className="feature-item">
                <MessageSquareText size={20} aria-hidden="true" />
                <span>Communicate easily</span>
              </div>
            </div>
          </section>

          <section className="login-selection">
            <div className="login-header">
              <h2>Select an account</h2>
              <p>Choose a persona below to explore the application.</p>
            </div>

            <div className="account-group">
              <h3>Landlord View</h3>
              {landlordAccount && (
                <button className="account-card landlord-card" type="button" onClick={() => login(landlordAccount)}>
                  <div className="account-icon">
                    <ShieldCheck size={28} aria-hidden="true" />
                  </div>
                  <div className="account-info">
                    <strong>{landlordAccount.name}</strong>
                    <span>{landlordAccount.detail}</span>
                  </div>
                </button>
              )}
            </div>

            <div className="account-group">
              <h3>Tenant View</h3>
              <div className="tenant-grid">
                {tenantAccounts.map((account) => (
                  <button className="account-card tenant-login-card" type="button" key={account.id} onClick={() => login(account)}>
                    <div className="account-icon">
                      <UserRound size={24} aria-hidden="true" />
                    </div>
                    <div className="account-info">
                      <strong>{account.name}</strong>
                      <span>{account.detail}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    )
  }

  return (
    <main className={`app-shell ${theme}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Building2 size={24} aria-hidden="true" />
          </div>
          <div>
            <p>RentFlow</p>
            <span>Demo workspace</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Primary">
          <button className="active" type="button">
            {currentUser.role === 'landlord' ? <ShieldCheck size={18} aria-hidden="true" /> : <UserRound size={18} aria-hidden="true" />}
            {currentUser.role === 'landlord' ? 'Landlord desk' : 'My portal'}
          </button>
        </nav>

        <div className="sidebar-note">
          <Bell size={18} aria-hidden="true" />
          <div>
            <strong>
              {currentUser.role === 'tenant' ? `${tenantReports.length} reports` : `${totals.openReports} open reports`}
            </strong>
            <span>
              {currentUser.role === 'tenant'
                ? 'Your rent, reports, comments, and repair confirmations are tied to this account.'
                : clientMode
                  ? 'Review urgent reports and payment follow-ups from one workspace.'
                  : 'Demo data resets on refresh until a database is added.'}
            </span>
          </div>
        </div>

        <button className="logout-button" type="button" onClick={logout}>
          <LogOut size={17} aria-hidden="true" />
          Sign out
        </button>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">{currentUser.role === 'landlord' ? 'Owner dashboard' : `Signed in as ${currentUser.name}`}</p>
            <h1>{currentUser.role === 'landlord' ? 'Track rent, repairs, evidence, and reports.' : 'Your rent and repair portal.'}</h1>
          </div>
          {currentUser.role === 'landlord' ? (
            <div className="topbar-actions">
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
              <button className="primary-button" type="button" onClick={downloadCsv}>
                <Download size={16} aria-hidden="true" />
                Export
              </button>
            </div>
          ) : (
            <div className="account-chip">
              <UserRound size={18} aria-hidden="true" />
              <span>{loggedInTenant ? `${loggedInTenant.property} • ${loggedInTenant.unit}` : currentUser.label}</span>
            </div>
          )}
        </header>

        <div className="presenter-tools">
          <button className="secondary-button" type="button" onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}>
            {theme === 'light' ? <Moon size={15} aria-hidden="true" /> : <Sun size={15} aria-hidden="true" />}
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
          <button className="secondary-button" type="button" onClick={() => setClientMode((current) => !current)}>
            {clientMode ? 'Show demo guide' : 'Client Mode'}
          </button>
          <button className="secondary-button" type="button" onClick={resetDemoData}>
            <RotateCcw size={15} aria-hidden="true" />
            Reset demo
          </button>
        </div>

        {!clientMode && (
          <DemoGuide
            role={currentUser.role}
            step={demoStep}
            onNext={() => setDemoStep((current) => (current + 1) % demoSteps[currentUser.role].length)}
          />
        )}

        {toast && (
          <div className="toast" role="status">
            <CheckCircle2 size={18} aria-hidden="true" />
            {toast}
            <button type="button" onClick={() => setToast('')} aria-label="Dismiss notification">
              x
            </button>
          </div>
        )}

        {currentUser.role === 'landlord' ? (
          <LandlordDashboard
            activity={activity}
            addRenter={addRenter}
            downloadCsv={downloadCsv}
            filteredRenters={filteredRenters}
            filteredReports={filteredReports}
            handleAttachment={handleAttachment}
            newComment={newComment}
            renterForm={renterForm}
            reportFilter={reportFilter}
            sendReminder={sendReminder}
            setNewComment={setNewComment}
            setRenterForm={setRenterForm}
            setReportFilter={setReportFilter}
            statusCounts={statusCounts}
            totals={totals}
            updatePayment={updatePayment}
            updateRenter={updateRenter}
            updateReport={updateReport}
            addComment={addComment}
            onPreviewReport={setPreviewReport}
          />
        ) : (
          <TenantPortal
            addComment={addComment}
            confirmResolved={confirmResolved}
            downloadStatement={downloadStatement}
            handleAttachment={handleAttachment}
            loggedInTenant={loggedInTenant}
            newComment={newComment}
            onPayRent={openPayment}
            onPreviewReport={setPreviewReport}
            reportForm={reportForm}
            setNewComment={setNewComment}
            setReportForm={setReportForm}
            submitReport={submitReport}
            tenantReports={tenantReports}
          />
        )}
        {previewReport && <ReportPreview report={previewReport} onClose={() => setPreviewReport(null)} />}
        {paymentRenter && (
          <PaymentModal
            form={paymentForm}
            onChange={setPaymentForm}
            onClose={closePayment}
            onSubmit={confirmPayment}
            receipt={paymentReceipt}
            renter={renters.find((renter) => renter.id === paymentRenter.id) || paymentRenter}
          />
        )}
      </section>
    </main>
  )
}

function DemoGuide({ role, step, onNext }) {
  const steps = demoSteps[role]

  return (
    <section className="demo-guide">
      <Bell size={18} aria-hidden="true" />
      <div>
        <strong>
          Demo step {step + 1}/{steps.length}
        </strong>
        <span>{steps[step]}</span>
      </div>
      <button className="secondary-button" type="button" onClick={onNext}>
        Next step
      </button>
    </section>
  )
}

function LandlordDashboard({
  activity,
  addRenter,
  downloadCsv,
  filteredRenters,
  filteredReports,
  handleAttachment,
  newComment,
  renterForm,
  reportFilter,
  sendReminder,
  setNewComment,
  setRenterForm,
  setReportFilter,
  statusCounts,
  totals,
  updatePayment,
  updateRenter,
  updateReport,
  addComment,
  onPreviewReport,
}) {
  return (
    <>
      <section className="metric-grid" aria-label="Rent overview">
        <Metric icon={Banknote} label="Collected" value={money.format(totals.collected)} tone="green" />
        <Metric icon={Clock3} label="Outstanding" value={money.format(totals.overdue)} tone="amber" />
        <Metric icon={Wrench} label="Open reports" value={totals.openReports} tone="blue" />
        <Metric icon={ReceiptText} label="Repair costs" value={money.format(totals.repairCosts)} tone="gray" />
      </section>

      <section className="admin-grid">
        <div className="panel wide-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Payments</p>
              <h2>Renters and rent terms</h2>
            </div>
          </div>

          <div className="renter-list">
            {filteredRenters.map((renter) => (
              <article className="renter-row" key={renter.id}>
                <div className="avatar" aria-hidden="true">
                  {initials(renter.name)}
                </div>
                <div className="renter-main">
                  <input value={renter.name} onChange={(event) => updateRenter(renter.id, 'name', event.target.value)} aria-label="Tenant name" />
                  <span>
                    {renter.property} • {renter.unit} • Due {renter.dueDate}
                  </span>
                </div>
                <label className="compact-field">
                  Rent
                  <input
                    type="number"
                    value={renter.rent}
                    onChange={(event) => updateRenter(renter.id, 'rent', event.target.value)}
                    aria-label={`Rent for ${renter.name}`}
                  />
                </label>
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
                <button className="secondary-button" type="button" onClick={() => sendReminder(renter)}>
                  <Bell size={15} aria-hidden="true" />
                  Remind
                </button>
              </article>
            ))}
          </div>
        </div>

        <aside className="side-stack">
          <form className="panel add-renter" onSubmit={addRenter}>
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Accounts</p>
                <h2>Add renter</h2>
              </div>
              <Plus size={20} aria-hidden="true" />
            </div>
            <div className="mini-form">
              <input placeholder="Tenant name" value={renterForm.name} onChange={(event) => setRenterForm((current) => ({ ...current, name: event.target.value }))} />
              <input placeholder="Property" value={renterForm.property} onChange={(event) => setRenterForm((current) => ({ ...current, property: event.target.value }))} />
              <input placeholder="Unit" value={renterForm.unit} onChange={(event) => setRenterForm((current) => ({ ...current, unit: event.target.value }))} />
              <input placeholder="Monthly rent" type="number" value={renterForm.rent} onChange={(event) => setRenterForm((current) => ({ ...current, rent: event.target.value }))} />
              <input placeholder="Due date" value={renterForm.dueDate} onChange={(event) => setRenterForm((current) => ({ ...current, dueDate: event.target.value }))} />
              <input placeholder="Email" value={renterForm.email} onChange={(event) => setRenterForm((current) => ({ ...current, email: event.target.value }))} />
            </div>
            <button className="submit-button" type="submit">Add tenant</button>
          </form>

          <div className="panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Monthly report</p>
                <h2>Snapshot</h2>
              </div>
              <button className="icon-button" type="button" onClick={downloadCsv} aria-label="Download report">
                <Download size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="chart-list">
              <ChartBar label="Collected" value={totals.collected} max={totals.rentDue} />
              <ChartBar label="Outstanding" value={totals.overdue} max={totals.rentDue} />
              <ChartBar label="Repair cost" value={totals.repairCosts} max={Math.max(totals.repairCosts, 1000)} />
            </div>
            <div className="status-chart">
              {statusCounts.map((item) => (
                <div key={item.status}>
                  <span>{item.status}</span>
                  <strong>{item.count}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <p className="eyebrow">Activity feed</p>
            <div className="activity-list">
              {activity.map((item) => (
                <div className="activity-item" key={item}>
                  <Clock3 size={15} aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="panel reports-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Reports</p>
            <h2>Damage inbox and repair workflow</h2>
          </div>
          <select value={reportFilter} onChange={(event) => setReportFilter(event.target.value)} aria-label="Filter reports">
            <option>All</option>
            {reportStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>

        <div className="report-grid">
          {filteredReports.map((report) => (
            <ReportCard
              key={report.id}
              addComment={addComment}
              canManage
              handleAttachment={handleAttachment}
              newComment={newComment}
              report={report}
              setNewComment={setNewComment}
              updateReport={updateReport}
              onPreviewReport={onPreviewReport}
            />
          ))}
        </div>
      </section>
    </>
  )
}

function TenantPortal({
  addComment,
  confirmResolved,
  downloadStatement,
  handleAttachment,
  loggedInTenant,
  newComment,
  onPayRent,
  onPreviewReport,
  reportForm,
  setNewComment,
  setReportForm,
  submitReport,
  tenantReports,
}) {
  if (!loggedInTenant) return null

  return (
    <section className="tenant-layout">
      <div className="tenant-main">
        <section className="metric-grid compact-metrics" aria-label="Tenant rent overview">
          <Metric icon={Banknote} label="Paid this month" value={money.format(loggedInTenant.paid)} tone="green" />
          <Metric icon={Clock3} label="Balance" value={money.format(loggedInTenant.rent - loggedInTenant.paid)} tone="amber" />
          <Metric icon={FileText} label="Due date" value={loggedInTenant.dueDate} tone="blue" />
        </section>

        <form className="panel report-form" onSubmit={submitReport}>
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Evidence upload</p>
              <h2>Report damage or maintenance</h2>
            </div>
            <Camera size={22} aria-hidden="true" />
          </div>

          <div className="tenant-identity">
            <div className="avatar" aria-hidden="true">
              {initials(loggedInTenant.name)}
            </div>
            <div>
              <strong>{loggedInTenant.name}</strong>
              <span>
                {loggedInTenant.property} • {loggedInTenant.unit}
              </span>
            </div>
          </div>

          <div className="form-grid">
            <label>
              Category
              <select
                value={reportForm.category}
                onChange={(event) => setReportForm((current) => ({ ...current, category: event.target.value }))}
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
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
            <input type="file" accept="image/*" multiple onChange={(event) => handleAttachment(event)} />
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

        <section className="panel my-reports">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Report history</p>
              <h2>My existing reports</h2>
            </div>
            <span className="status-pill in-review">{tenantReports.length}</span>
          </div>

          {tenantReports.length > 0 ? (
            <div className="report-grid">
              {tenantReports.map((report) => (
                <ReportCard
                  key={report.id}
                  addComment={addComment}
                  confirmResolved={confirmResolved}
                  newComment={newComment}
                  onPreviewReport={onPreviewReport}
                  report={report}
                  setNewComment={setNewComment}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Wrench size={22} aria-hidden="true" />
              <strong>No existing reports for this account</strong>
              <span>When you submit a report, it will appear here and in the landlord damage inbox.</span>
            </div>
          )}
        </section>
      </div>

      <aside className="side-stack">
        <div className="panel tenant-summary">
          <p className="eyebrow">Rent status</p>
          <h2>My balance</h2>
          <div className="tenant-card">
            <CheckCircle2 size={20} aria-hidden="true" />
            <div>
              <strong>{loggedInTenant.status}</strong>
              <span>
                {money.format(loggedInTenant.paid)} paid of {money.format(loggedInTenant.rent)}.
              </span>
            </div>
          </div>
          <button className="secondary-button wide-action" type="button" onClick={() => downloadStatement(loggedInTenant)}>
            <Download size={15} aria-hidden="true" />
            Download statement
          </button>
          <button
            className="submit-button wide-action"
            type="button"
            disabled={loggedInTenant.rent - loggedInTenant.paid <= 0}
            onClick={() => onPayRent(loggedInTenant)}
          >
            <Banknote size={15} aria-hidden="true" />
            {loggedInTenant.rent - loggedInTenant.paid <= 0 ? 'Rent Paid' : 'Pay Rent'}
          </button>
        </div>

        <div className="panel">
          <p className="eyebrow">Payment history</p>
          <div className="payment-history">
            {loggedInTenant.history.map((item) => (
              <div key={item.month}>
                <div>
                  <strong>{item.month}</strong>
                  <span>{item.receipt}</span>
                </div>
                <span className={`status-pill ${statusClass(item.status)}`}>{item.status}</span>
                <strong>{money.format(item.amount)}</strong>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </section>
  )
}

function ReportCard({
  addComment,
  canManage = false,
  confirmResolved,
  handleAttachment,
  newComment,
  onPreviewReport,
  report,
  setNewComment,
  updateReport,
}) {
  const commentValue = newComment?.[report.id] || ''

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

      {(report.attachments.length > 0 || report.afterPhotos.length > 0) && (
        <div className="gallery-block">
          {report.attachments.length > 0 && <MiniGallery label="Before" photos={report.attachments} />}
          {report.afterPhotos.length > 0 && <MiniGallery label="After" photos={report.afterPhotos} />}
        </div>
      )}

      <div className="report-meta">
        <span className={`status-pill ${statusClass(report.status)}`}>{report.status}</span>
        <span>{report.submitted}</span>
        <span>{report.assignedTo}</span>
        <span>{money.format(Number(report.repairCost || 0))}</span>
      </div>

      <div className="timeline">
        {report.timeline.map((item) => (
          <span key={`${report.id}-${item}`}>{item}</span>
        ))}
      </div>

      {canManage && (
        <div className="manager-tools">
          <select value={report.status} onChange={(event) => updateReport(report.id, { status: event.target.value })}>
            {reportStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
          <select value={report.assignedTo} onChange={(event) => updateReport(report.id, { assignedTo: event.target.value })}>
            {vendors.map((vendor) => (
              <option key={vendor}>{vendor}</option>
            ))}
          </select>
          <input
            type="number"
            value={report.repairCost}
            onChange={(event) => updateReport(report.id, { repairCost: Number(event.target.value) })}
            aria-label="Repair cost"
          />
          <label className="mini-upload">
            <Camera size={15} aria-hidden="true" />
            After photo
            <input type="file" accept="image/*" multiple onChange={(event) => handleAttachment(event, report.id)} />
          </label>
        </div>
      )}

      <div className="comments">
        {report.comments.map((comment) => (
          <div className="comment" key={`${report.id}-${comment.author}-${comment.body}`}>
            <strong>{comment.author}</strong>
            <span>{comment.time}</span>
            <p>{comment.body}</p>
          </div>
        ))}
      </div>

      <div className="comment-box">
        <input
          value={commentValue}
          onChange={(event) => setNewComment((current) => ({ ...current, [report.id]: event.target.value }))}
          placeholder="Add a comment"
          aria-label="Add report comment"
        />
        <button className="secondary-button" type="button" onClick={() => addComment(report.id, canManage ? 'Miguel Lopez' : report.tenant)}>
          Send
        </button>
      </div>

      <button className="secondary-button wide-action" type="button" onClick={() => onPreviewReport(report)}>
        <Printer size={15} aria-hidden="true" />
        Print preview
      </button>

      {!canManage && report.status === 'Resolved' && !report.tenantConfirmed && (
        <button className="submit-button" type="button" onClick={() => confirmResolved(report.id)}>
          Confirm resolved
        </button>
      )}
      {!canManage && report.tenantConfirmed && <span className="confirmation">Resolution confirmed by tenant</span>}
    </article>
  )
}

function ReportPreview({ report, onClose }) {
  return (
    <div className="preview-backdrop">
      <section className="print-preview">
        <div className="preview-actions">
          <button className="secondary-button" type="button" onClick={onClose}>
            Close
          </button>
          <button className="submit-button" type="button" onClick={() => window.print()}>
            <Printer size={15} aria-hidden="true" />
            Print
          </button>
        </div>

        <div className="print-sheet">
          <div className="print-header">
            <div>
              <p className="eyebrow">RentFlow Report</p>
              <h2>{report.category}</h2>
            </div>
            <span className={`status-pill ${statusClass(report.status)}`}>{report.status}</span>
          </div>

          <div className="print-grid">
            <div>
              <span>Tenant</span>
              <strong>{report.tenant}</strong>
            </div>
            <div>
              <span>Property</span>
              <strong>{report.property}</strong>
            </div>
            <div>
              <span>Unit</span>
              <strong>{report.unit}</strong>
            </div>
            <div>
              <span>Submitted</span>
              <strong>{report.submitted}</strong>
            </div>
            <div>
              <span>Urgency</span>
              <strong>{report.urgency}</strong>
            </div>
            <div>
              <span>Assigned vendor</span>
              <strong>{report.assignedTo}</strong>
            </div>
            <div>
              <span>Repair cost</span>
              <strong>{money.format(Number(report.repairCost || 0))}</strong>
            </div>
            <div>
              <span>Tenant confirmation</span>
              <strong>{report.tenantConfirmed ? 'Confirmed' : 'Pending'}</strong>
            </div>
          </div>

          <div className="print-section">
            <span>Description</span>
            <p>{report.description}</p>
          </div>

          <div className="print-section">
            <span>Timeline</span>
            <ul>
              {report.timeline.map((item) => (
                <li key={`preview-${report.id}-${item}`}>{item}</li>
              ))}
            </ul>
          </div>

          {report.comments.length > 0 && (
            <div className="print-section">
              <span>Comments</span>
              {report.comments.map((comment) => (
                <p key={`preview-${report.id}-${comment.author}-${comment.body}`}>
                  <strong>{comment.author}:</strong> {comment.body}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function PaymentModal({ form, onChange, onClose, onSubmit, receipt, renter }) {
  const balance = Math.max(renter.rent - renter.paid, 0)

  return (
    <div className="preview-backdrop">
      <section className="payment-modal">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Demo payment</p>
            <h2>Pay rent</h2>
          </div>
          <button className="secondary-button" type="button" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="tenant-identity">
          <div className="avatar" aria-hidden="true">
            {initials(renter.name)}
          </div>
          <div>
            <strong>{renter.name}</strong>
            <span>
              {renter.property} • {renter.unit}
            </span>
          </div>
        </div>

        <div className="payment-summary">
          <div>
            <span>Monthly rent</span>
            <strong>{money.format(renter.rent)}</strong>
          </div>
          <div>
            <span>Paid</span>
            <strong>{money.format(renter.paid)}</strong>
          </div>
          <div>
            <span>Balance</span>
            <strong>{money.format(balance)}</strong>
          </div>
        </div>

        {!receipt ? (
          <form className="payment-form" onSubmit={onSubmit}>
            <label>
              Amount
              <input
                type="number"
                min="1"
                max={balance}
                value={form.amount}
                onChange={(event) => onChange((current) => ({ ...current, amount: event.target.value }))}
              />
            </label>
            <label>
              Method
              <select value={form.method} onChange={(event) => onChange((current) => ({ ...current, method: event.target.value }))}>
                <option>GCash</option>
                <option>Maya</option>
                <option>Bank Transfer</option>
                <option>Cash</option>
              </select>
            </label>
            <label>
              Reference
              <input
                value={form.reference}
                onChange={(event) => onChange((current) => ({ ...current, reference: event.target.value }))}
                placeholder="Payment reference"
              />
            </label>
            <button className="submit-button wide-action" type="submit">
              <Banknote size={16} aria-hidden="true" />
              Confirm payment
            </button>
          </form>
        ) : (
          <div className="receipt-card">
            <ReceiptText size={28} aria-hidden="true" />
            <p className="eyebrow">Receipt generated</p>
            <h2>{receipt.receipt}</h2>
            <div className="print-grid">
              <div>
                <span>Tenant</span>
                <strong>{receipt.tenant}</strong>
              </div>
              <div>
                <span>Amount</span>
                <strong>{money.format(receipt.amount)}</strong>
              </div>
              <div>
                <span>Method</span>
                <strong>{receipt.method}</strong>
              </div>
              <div>
                <span>Remaining balance</span>
                <strong>{money.format(receipt.balance)}</strong>
              </div>
            </div>
            <span>{receipt.date} • {receipt.reference}</span>
            <button className="secondary-button wide-action" type="button" onClick={() => window.print()}>
              <Printer size={15} aria-hidden="true" />
              Print receipt
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

function MiniGallery({ label, photos }) {
  return (
    <div>
      <span className="gallery-label">{label}</span>
      <div className="mini-gallery">
        {photos.map((attachment) => (
          <img src={attachment.url} alt={attachment.name} key={`${label}-${attachment.name}-${attachment.url}`} />
        ))}
      </div>
    </div>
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

function ChartBar({ label, value, max }) {
  const width = max ? Math.max(8, Math.round((value / max) * 100)) : 0
  return (
    <div className="chart-bar">
      <div>
        <span>{label}</span>
        <strong>{money.format(value)}</strong>
      </div>
      <i style={{ width: `${width}%` }} />
    </div>
  )
}

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

export default App
