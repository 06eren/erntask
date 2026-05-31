import React, { useState } from 'react'
import Layout from '../components/Layout'
import DashboardContent from '../components/DashboardContent'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('pano')

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <DashboardContent activeTab={activeTab} />
    </Layout>
  )
}
