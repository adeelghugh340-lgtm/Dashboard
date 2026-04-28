import React from 'react'
import StateGrid from '../Dashboard/StateGrid'
import ChartSection from '../Dashboard/ChartSection'
import TableSection from '../Dashboard/TableSection'
import ActivityFeed from '../Dashboard/ActivityFeed'
const Dashboard = ({sideBarCollapsed,   onToggleSidebar}) => {
  return (
    <div className='space-y-6'>
        {/* status section  */}
        <StateGrid/> 
        {/* chartsection */}
        <ChartSection/>
        <div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
          <div className='xl:col-span-2'>
<TableSection/>
          </div>
          <div>
            <ActivityFeed/>
          </div>
        </div>
        </div>
  )
}

export default Dashboard
 