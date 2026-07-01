
import { ArrowDownRight, ArrowUpRight, DollarSign, Eye, ShoppingCart, Users } from 'lucide-react'
import React from 'react'

const stats = [
  {
    title: "Total Revenue",
    value:"$124,563",
    change:"+12.5%",
    trend:"up",
    icon:DollarSign,
    gradient:["#10b981", "#14b8a6"], 
    bgColor:"bg-emerald-50 dark:bg-emerald-900/20",
    textColor:"text-emerald-600 dark:text-emerald-400"
  },
  {
    title: "Active Users",
    value:"8,549",
    change:"+8.2%",
    trend:"up",
    icon:Users,
    gradient:["#3b82f6", "#6366f1"],
    bgColor:"bg-blue-50 dark:bg-blue-900/20",
    textColor:"text-blue-600 dark:text-blue-400"
  },
  {
    title: "Total Orders",
    value:"2,847",
    change:"+15.3%",
    trend:"up",
    icon:ShoppingCart,
    gradient:["#a855f7", "#9333ea"],
    bgColor:"bg-purple-50 dark:bg-purple-900/20",
    textColor:"text-purple-600 dark:text-purple-400"
  },
  {
    title: "Page Views",
    value:"45,892",
    change:"-2.1%",
    trend:"down",
    icon:Eye,
    gradient:["#f97316", "#ef4444"],
    bgColor:"bg-orange-50 dark:bg-orange-900/20",
    textColor:"text-orange-600 dark:text-orange-400"
  },
]

const StateGrid = () => {
  return (
    <div className=' grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'>
       
      {stats.map((item,index)=>{

        return(
          <div 
            key={index}
            className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300 group'
          >
            
            <div className='flex items-start justify-between'>
              
              <div className='flex-1'>
                <p className='text-sm font-medium text-slate-600 dark:text-slate-400 mb-2'>
                  {item.title}
                </p>

                <p className='text-3xl font-bold text-slate-800 dark:text-white mb-4'>
                  {item.value}
                </p>

                <div className='flex items-center space-x-2'>
                  {item.trend === "up" 
                    ? <ArrowUpRight className='w-4 h-4 text-emerald-500'/> 
                    : <ArrowDownRight className='w-4 h-4 text-red-500'/>}

                  <span className={`text-sm font-semibold ${
                    item.trend === "up" ? "text-emerald-500" : "text-red-500"
                  }`}>
                    {item.change}
                  </span>

                  <span className='text-sm text-slate-500 dark:text-slate-400'>
                    VS Last Month
                  </span>
                </div>
              </div>

              <div className={`p-3 rounded-xl ${item.bgColor}`}>
                <item.icon className={`w-6 h-6 ${item.textColor}`}/>
              </div>

            </div>

            {/* ✅ Progress Bar FIX */}
            <div className='mt-4 h-2 bg-slate-100 dark:bg-slate-800 rounded-full'>
              <div
                className='h-full rounded-full transition-all duration-500'
                style={{
                  width: item.trend === "up" ? "75%" : "45%",
                  background: `linear-gradient(to right, ${item.gradient[0]}, ${item.gradient[1]})`
                }}
              ></div>
            </div>

          </div>
        )
      })}
       
    </div>
  )
}

export default StateGrid