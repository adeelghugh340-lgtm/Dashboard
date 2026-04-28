"use client";
import React, { useState } from 'react'
import { GoZap } from "react-icons/go";
import ghugh from '../assets/ghugh.png'
import Image from "next/image";
import adeel from "../assets/adeel.jpg";
import { 
  badge,
   BarChart3,
    Bell,
     Calendar,
      
       ChevronDown,
      
       CreditCard,
        FileText,
         LayoutDashboard, 
         MessageSquare,
          Package, Plus, 
          Settings, 
          ShoppingBag, 
          Sun, Users
         } from 'lucide-react';


const menuItems =[
  {
    id:"Dashboard",
    icon:LayoutDashboard,
    label:"Dashboard",
    active:true,
    badge:"New",
  },
  {
    id:"analytices",
    icon:BarChart3,
    label:"Analytices",
    submenu:[
      {id:"overview", label:"overview"},
      {id:"reports", label:"reports"},
      {id:"insights", label:"insights",}
    ],
  },
  {
    id:"user",
    icon:Users,
    label:"users",
    count:"2.4k",
      submenu:[
      {id:"all-users", label:"All Users"},
      {id:"roles", label:"Roles & permission"},
      {id:"activity", label:"user Activity"},
    ],
  },
  {
    id:"ecommerce",
    icon:ShoppingBag,
    label:"E-commerce",
    
submenu:[
      {id:"products", label:"products"},
      {id:"orders", label:"Order"},
      {id:"customers", label:"Customers"},
    ],

  },
  {
     id:"inventory",
    icon:Package,
    label:"Inventory",
    count:"847",
  },
  {
     id:"transaction",
    icon:CreditCard,
    label:"Transaction",
    
  },
  {
     id:"messages",
    icon:MessageSquare,
    label:"Massege",
    badge:"12",
    
  },
   {
     id:"calender",
    icon:Calendar,
    label:"Calendar",
    
    
  },
  {
     id:"reports",
    icon:FileText,
    label:"Reports",
    
    
  },
  {
     id:"setting",
    icon:Settings,
    label:"Setting",
    
    
  },
]
const Sidebar = ({collapsed, onToggle,currentPage,onPageChange}) => {
  const [expandedItems,setExpandedItems]=useState(new Set(["analytices"]));
  const toggleExpended = (itemid)=>{
    const newExpanded = new Set(expandedItems);
    if(newExpanded.has(itemid)){
      newExpanded.delete(itemid);

     } else{
      newExpanded.add(itemid);
    }
    setExpandedItems(newExpanded)
  };
  return (
    <div className={`${
      collapsed ? "w-20" : "w-72"
  }  transition-all duration-300 ease-in-out bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col relative z-10`}>
        {/* logo */}
        <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
        <div className='flex items-center space-x-3'>
<div className='w-10 h-10  bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg '>
    <GoZap  className='w-6 h-6 text-white'/>
</div>
{/* conditional randring */}
{!collapsed && (<div>
  <h1 className='text-xl font-bold text-slate-800 dark:text-white'>
    Nexus
    </h1>
  <p className='text-xs text-slate-500 dark:text-slate-400'>
    Admin Panel
    </p>
</div>)}

        </div>
        </div>

{/* Navigation i will display dynamic menu  */}
<nav className='flex-1 p-4 space-y-2 overflow-y-auto'>
  {menuItems.map((item)=>{
return(
    <div key={item.id}>
      <button className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200  ${currentPage === item.id  && !collapsed ? 
          "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25" :"text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50"}`} 
           onClick={()=>{
            if(item.submenu){
toggleExpended(item.id);
            }else{
onPageChange(item.id)
            }
           }}
           >
<div className='flex items-center space-x-3 '>
  <item.icon className={`w-5 h-5`}/>
  {/* conditinal randring  */}
  
  {!collapsed && ( 
    <>
    <span className='font-medium ml-2'>{item.label}</span>
   {item.badge && ( <span className='px-2 py-1 text-x5 bg-red-500 text-white- rounded-full'>{item.badge}</span>)}
 {item.count && (<span className='px-2 py-1 text-x5 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full'>
  {item.count}
  </span>
)}
</>
)}
 


 
 
  
</div>


{ !collapsed && item.submenu && (
  <ChevronDown className='w-4 h-4 transition-transform'
  />)}
      </button>
{/* Sub menu  */}

{!collapsed && item.submenu &&  expandedItems.has(item.id) && (
  <div className='ml-8 mt-2 space-y-1'>
  {item.submenu.map((subitem)=>{
    return <button key={subitem.id}
     className='w-full text-left p-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-all'>
      {subitem.label}</button>;

    
  })}
</div>
)}

    </div>
);
  })}
</nav>
{/* user profile */}
{!collapsed && <div className='p-4 border-t border-slate-200/50 dark:border-slate-700/50 '>
<div className='flex item-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800-50'>

  <Image
   src={ghugh}
    alt='ghugh'
     className='w-10 h-10 rounded-full ring-2 ring-blue-500 '/>
  <div className='flex-1 min-w-0 '>
    <div className='flex-1 min-w-0'>
      <p className='text-sm font-medium text-slate-800  truncate'>Adeel Ghugh</p>
<p className='text-xs text-slate-500 dark:text-slate-400 truncate'>Administrater</p>
    </div>

  </div>
</div>
</div>}

    </div>
  )
}

export default Sidebar