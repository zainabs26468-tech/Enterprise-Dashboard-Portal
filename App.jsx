
import './App.css'
import { useState, useEffect } from 'react'

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar
} from 'recharts'

// CHART DATA
const monthlyData = [
  { month: 'Jan', users: 400 },
  { month: 'Feb', users: 550 },
  { month: 'Mar', users: 480 },
  { month: 'Apr', users: 700 },
  { month: 'May', users: 650 },
  { month: 'Jun', users: 850 },
  { month: 'Jul', users: 920 },
  { month: 'Aug', users: 1050 }
]

const departmentData = [
  { department: 'Development', projects: 45 },
  { department: 'Marketing', projects: 30 },
  { department: 'Design', projects: 25 },
  { department: 'Sales', projects: 38 }
]

// EMPLOYEE DATA
const initialUsers = [
  { id: 1, name: 'Ali Ahmed', department: 'Development', status: 'Active' },
  { id: 2, name: 'Sara Khan', department: 'Marketing', status: 'Pending' },
  { id: 3, name: 'Ahmed Raza', department: 'Design', status: 'Active' },
  { id: 4, name: 'Ayesha Noor', department: 'Sales', status: 'Pending' },
  { id: 5, name: 'Usman Ali', department: 'Development', status: 'Active' }
]

const DEMO_TOKEN = 'DEMO-ADMIN-TOKEN-2026'

function App() {
  // LOGIN
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loginMessage, setLoginMessage] = useState('')

  // TOKEN
  const [token, setToken] = useState('')
  const [tokenInput, setTokenInput] = useState('')
  const [tokenMessage, setTokenMessage] = useState('')
  const [isTokenValid, setIsTokenValid] = useState(false)

  // NAVIGATION
  const [activeSection, setActiveSection] = useState('dashboard')

  // LIVE METRICS
  const [liveMetrics, setLiveMetrics] = useState({
    users: 13047,
    revenue: 48577,
    activeSessions: 300,
    timestamp: new Date().toLocaleTimeString()
  })

  const [latestJSON, setLatestJSON] = useState({
    users: 13047,
    revenue: 48577,
    activeSessions: 300,
    timestamp: new Date().toLocaleTimeString()
  })

  // TABLE SORTING
  const [users, setUsers] = useState(initialUsers)
  const [sortConfig, setSortConfig] = useState({
    key: 'name',
    direction: 'ascending'
  })

  // LIVE JSON STREAM
  useEffect(() => {
    const interval = setInterval(() => {
      const incomingData = {
        users: 13000 + Math.floor(Math.random() * 500),
        revenue: 47000 + Math.floor(Math.random() * 3000),
        activeSessions: 280 + Math.floor(Math.random() * 80),
        timestamp: new Date().toLocaleTimeString()
      }

      setLiveMetrics(incomingData)
      setLatestJSON(incomingData)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  // LOGIN FUNCTION
  const handleLogin = (e) => {
    e.preventDefault()

    if (username.trim() === 'admin' && password === 'admin123') {
      setIsLoggedIn(true)
      setToken(DEMO_TOKEN)
      setTokenInput(DEMO_TOKEN)
      setActiveSection('dashboard')
      setLoginMessage('')
      setIsTokenValid(false)
      setTokenMessage('Token generated. Please validate it in Settings.')
    } else {
      setLoginMessage('Invalid username or password.')
    }
  }

  // TOKEN VALIDATION
  const handleTokenValidation = (e) => {
    e.preventDefault()

    if (tokenInput.trim() === token && token !== '') {
      setIsTokenValid(true)
      setTokenMessage('Token verified successfully!')
    } else {
      setIsTokenValid(false)
      setTokenMessage('Invalid token. Please try again.')
    }
  }

  // LOGOUT
  const handleLogout = () => {
    setIsLoggedIn(false)
    setUsername('')
    setPassword('')
    setToken('')
    setTokenInput('')
    setIsTokenValid(false)
    setTokenMessage('')
    setActiveSection('dashboard')
  }

  // SORTING FUNCTION
  const handleSort = (key) => {
    let direction = 'ascending'

    if (
      sortConfig.key === key &&
      sortConfig.direction === 'ascending'
    ) {
      direction = 'descending'
    }

    const sortedUsers = [...users].sort((a, b) => {
      const valueA = a[key].toLowerCase()
      const valueB = b[key].toLowerCase()

      if (valueA < valueB) return direction === 'ascending' ? -1 : 1
      if (valueA > valueB) return direction === 'ascending' ? 1 : -1

      return 0
    })

    setUsers(sortedUsers)
    setSortConfig({ key, direction })
  }

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '↕'

    return sortConfig.direction === 'ascending' ? '↑' : '↓'
  }

  // LOGIN PAGE
  if (!isLoggedIn) {
    return (
      <div className="login-page">
        <form className="login-card" onSubmit={handleLogin}>
          <div className="login-icon">✦</div>

          <h1>Welcome Back</h1>
          <p>Sign in to your Enterprise Admin Portal</p>

          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="primary-button">
            Sign In →
          </button>

          {loginMessage && (
            <p className="error-message">{loginMessage}</p>
          )}

          <div className="demo-credentials">
            <strong>Demo Login Credentials</strong>
            <p>Username: admin</p>
            <p>Password: admin123</p>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">E</div>
          <h2>Enterprise</h2>
        </div>

        <p className="nav-heading">MAIN MENU</p>

        <nav>
          {[
            ['dashboard', '▦', 'Dashboard'],
            ['analytics', '◈', 'Analytics'],
            ['users', '♙', 'Users'],
            ['reports', '▤', 'Reports'],
            ['settings', '⚙', 'Settings']
          ].map(([id, icon, label]) => (
            <button
              key={id}
              className={activeSection === id ? 'nav-link active' : 'nav-link'}
              onClick={() => setActiveSection(id)}
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>Online</small>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>
              {activeSection === 'dashboard'
                ? 'Dashboard Overview'
                : activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
            </h1>
            <p>Welcome to your administration portal.</p>
          </div>

          <div className="header-actions">
            <span className="admin-label">Admin Panel</span>
            <button className="logout-button" onClick={handleLogout}>
              ↪ Logout
            </button>
          </div>
        </header>

        {/* DASHBOARD */}
        {activeSection === 'dashboard' && (
          <>
            <section className="stats-grid">

              <div className="stat-card blue-card">
                <div className="stat-top">
                  <span>Total Users</span>
                  <div className="stat-icon">♙</div>
                </div>
                <h2>{liveMetrics.users.toLocaleString()}</h2>
                <p><span className="live-dot"></span> Live updating</p>
              </div>

              <div className="stat-card green-card">
                <div className="stat-top">
                  <span>Total Revenue</span>
                  <div className="stat-icon">＄</div>
                </div>
                <h2>${liveMetrics.revenue.toLocaleString()}</h2>
                <p><span className="live-dot"></span> Live updating</p>
              </div>

              <div className="stat-card purple-card">
                <div className="stat-top">
                  <span>Active Sessions</span>
                  <div className="stat-icon">◉</div>
                </div>
                <h2>{liveMetrics.activeSessions}</h2>
                <p><span className="live-dot"></span> Live updating</p>
              </div>

              <div className="stat-card orange-card">
                <div className="stat-top">
                  <span>Pending Tasks</span>
                  <div className="stat-icon">▣</div>
                </div>
                <h2>24</h2>
                <p>Needs attention</p>
              </div>

            </section>

            <section className="stream-card">
              <div className="section-heading">
                <div>
                  <h2>Live JSON Stream <span className="red-dot">●</span></h2>
                  <p>Incoming JSON metrics update every 3 seconds</p>
                </div>
                <span className="stream-badge">LIVE DATA</span>
              </div>

              <pre>{JSON.stringify(latestJSON, null, 2)}</pre>
            </section>

            <section className="charts-grid">

              <div className="chart-card">
                <div className="chart-heading">
                  <h2>Users Growth</h2>
                  <p>Monthly user performance</p>
                </div>

                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyData} margin={{ top: 10, right: 15, left: -15, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e8edf5" />
                      <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} />
                      <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="users"
                        stroke="#3978f6"
                        strokeWidth={3}
                        dot={{ r: 4, fill: '#3978f6' }}
                        activeDot={{ r: 7 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="chart-card">
                <div className="chart-heading">
                  <h2>Department Analytics</h2>
                  <p>Projects by department</p>
                </div>

                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={departmentData} margin={{ top: 10, right: 10, left: -15, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e8edf5" />
                      <XAxis dataKey="department" tick={{ fill: '#64748b', fontSize: 10 }} />
                      <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="projects" fill="#16a085" radius={[7, 7, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </section>

            <section className="table-card">
              <div className="section-heading">
                <div>
                  <h2>Recent Employees</h2>
                  <p>Latest employee records</p>
                </div>
                <button className="view-button" onClick={() => setActiveSection('users')}>
                  View All →
                </button>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.slice(0, 5).map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.department}</td>
                      <td>
                        <span className={user.status === 'Active' ? 'active-status' : 'pending-status'}>
                          {user.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </>
        )}

        {/* ANALYTICS */}
        {activeSection === 'analytics' && (
          <section className="charts-grid analytics-page">
            <div className="chart-card">
              <div className="chart-heading">
                <h2>Users Growth</h2>
                <p>Monthly user performance</p>
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e8edf5" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="users" stroke="#3978f6" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-heading">
                <h2>Department Analytics</h2>
                <p>Projects by department</p>
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={departmentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="department" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="projects" fill="#16a085" radius={[7, 7, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        )}

        {/* USERS */}
        {activeSection === 'users' && (
          <section className="table-card">
            <div className="section-heading">
              <div>
                <h2>Employee Records</h2>
                <p>Click any column heading to sort the data</p>
              </div>
              <span className="record-count">{users.length} Employees</span>
            </div>

            <table>
              <thead>
                <tr>
                  <th onClick={() => handleSort('name')}>
                    Name {getSortIcon('name')}
                  </th>
                  <th onClick={() => handleSort('department')}>
                    Department {getSortIcon('department')}
                  </th>
                  <th onClick={() => handleSort('status')}>
                    Status {getSortIcon('status')}
                  </th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.department}</td>
                    <td>
                      <span className={user.status === 'Active' ? 'active-status' : 'pending-status'}>
                        {user.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* REPORTS */}
        {activeSection === 'reports' && (
          <section className="report-section">
            <div className="report-grid">
              <div className="report-card">
                <p>Total Users</p>
                <h2>{liveMetrics.users.toLocaleString()}</h2>
              </div>
              <div className="report-card">
                <p>Total Revenue</p>
                <h2>${liveMetrics.revenue.toLocaleString()}</h2>
              </div>
              <div className="report-card">
                <p>Active Sessions</p>
                <h2>{liveMetrics.activeSessions}</h2>
              </div>
              <div className="report-card">
                <p>Registered Employees</p>
                <h2>{users.length}</h2>
              </div>
            </div>

            <div className="table-card">
              <h2>Department Project Summary</h2>
              <table>
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Projects</th>
                  </tr>
                </thead>
                <tbody>
                  {departmentData.map((item) => (
                    <tr key={item.department}>
                      <td>{item.department}</td>
                      <td>{item.projects}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* SETTINGS */}
        {activeSection === 'settings' && (
          <section className="settings-section">
            <div className="settings-card">
              <h2>Administrator Account</h2>
              <p>Username: {username}</p>
              <p>Login status: <span className="active-status">Active</span></p>
            </div>

            <div className="settings-card">
              <h2>Token Validation</h2>
              <p>Enter your demo token to verify administrator access.</p>

              <form onSubmit={handleTokenValidation}>
                <label>Access Token</label>
                <input
                  type="text"
                  placeholder="Enter your token"
                  value={tokenInput}
                  onChange={(e) => {
                    setTokenInput(e.target.value)
                    setTokenMessage('')
                    setIsTokenValid(false)
                  }}
                  required
                />
                <button type="submit" className="primary-button">
                  Validate Token
                </button>
              </form>

              {tokenMessage && (
                <p className={isTokenValid ? 'success-message' : 'error-message'}>
                  {tokenMessage}
                </p>
              )}

              <div className="token-info">
                <strong>Demo Token</strong>
                <code>{token}</code>
                <small>Simulated token for project demonstration only.</small>
              </div>
            </div>
          </section>
        )}

      </main>
    </div>
  )
}

export default App

