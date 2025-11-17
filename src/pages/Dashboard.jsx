import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Reports from './Report'
import Settings from './Settings'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts'

// chart data
const lineData = [
  { month: 'Jan', users: 120 },
  { month: 'Feb', users: 210 },
  { month: 'Mar', users: 300 },
  { month: 'Apr', users: 280 },
  { month: 'May', users: 350 },
  { month: 'Jun', users: 420 },
]

const barData = [
  { name: 'Electronics', sales: 4000 },
  { name: 'Clothing', sales: 3000 },
  { name: 'Home', sales: 2000 },
  { name: 'Toys', sales: 2780 },
]

const pieData = [
  { name: 'Completed', value: 400 },
  { name: 'In Progress', value: 300 },
  { name: 'Pending', value: 300 },
]

const COLORS = ['#0088FE', '#00C49F', '#FFBB28']

const Dashboard = () => {
  const [collapsed, setCollapsed] = useState(false)
  const userEmail = localStorage.getItem('auth') || 'User'

  const handleLogout = () => {
    localStorage.removeItem('auth')
    window.location.href = '/login'
  }

  return (
    <div className="app-root">
      <Navbar
        collapsed={collapsed}
        toggle={() => setCollapsed(c => !c)}
        onLogout={handleLogout}
        userEmail={userEmail}
      />
      <main className={`main ${collapsed ? 'collapsed' : ''}`}>
        <header className="main-header">
          <h2>Welcome, {userEmail}</h2>
          <p className="muted">Here are your business insights</p>
         
        </header>

        <Routes>
          <Route
            path="/"
            element={
              <section className="charts-grid">
                <div className="card chart-card">
                  <h4>User Growth</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={lineData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="users" stroke="#8884d8" activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="card chart-card">
                  <h4>Monthly Sales by Category</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="sales" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="card chart-card">
                  <h4>Task Status Breakdown</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </section>
            }
          />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
         
  

        </Routes>
      </main>
    </div>
  )
}


export default Dashboard