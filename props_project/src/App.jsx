import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Card from '../components/card';



function App() {
  const jobs = [
    {
      brandLogo:"https://imgs.search.brave.com/8xtKdURqFnna4KKPIbhHjlUO2MRYWfvOG2Ln_SM69Zc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA2Lzk1LzEzLzgx/LzM2MF9GXzY5NTEz/ODE0OV9HZFJJUHhT/b1hVMGE2VGdINlNs/M1o5VEdhT1NqekhC/ZC5qcGc",
      companyName: "Google",
      daysAgo: "6 days ago",
      post: "Senior UI/UX Designer",
      time: "Full Time",
      pay: "$120/hr",
      location: "Mountain View, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/8ua-LE6rZuBIQs6pyr0m3LR2UCCHhcmiOKKUSaYb2J0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bG9nby53aW5lL2Ev/bG9nby9NaWNyb3Nv/ZnQvTWljcm9zb2Z0/LUxvZ28ud2luZS5z/dmc",
      companyName: "Microsoft",
      daysAgo: "2 weeks ago",
      post: "Cloud Solutions Architect",
      time: "Full Time",
      pay: "$145/hr",
      location: "Redmond, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/-F_RhOgtKoBSLZNJp0z2NGyCGZIeKZ3HKyAlN7dIZZ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTkv/NzY2LzE5OC9zbWFs/bC9hcHBsZS1sb2dv/LWFwcGxlLWljb24t/dHJhbnNwYXJlbnQt/ZnJlZS1wbmcucG5n",
      companyName: "Apple",
      daysAgo: "3 days ago",
      post: "Product Designer",
      time: "Full Time",
      pay: "$130/hr",
      location: "Cupertino, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/Yq1s_vzLmldjmFJsyCb4kZoNLvIkoDpt1khXCmX3W-c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y2l0eXBuZy5jb20v/cHVibGljL3VwbG9h/ZHMvcHJldmlldy9h/bWF6b24tb2ZmaWNp/YWwtbG9nby03MDE3/NTE2OTQ3OTE5NjUx/ZXBveWhrcW9yLnBu/Zw",
      companyName: "Amazon",
      daysAgo: "1 week ago",
      post: "Frontend Developer",
      time: "Part Time",
      pay: "$95/hr",
      location: "Seattle, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/A5WvQcms-L_1oIEzCIwawK3QQXmhPzvFOlLZzDWR0zI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mcmVl/YmllaGl2ZS5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMjEv/MTAvTWV0YS1Mb2dv/LVBORy03NTh4NDcz/LmpwZw",
      companyName: "Meta",
      daysAgo: "4 days ago",
      post: "Senior React Engineer",
      time: "Full Time",
      pay: "$140/hr",
      location: "Menlo Park, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/YSYL7U9rmc1WORztPKcdSQuKuU6DqiJSCfSgqh10JT4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIxLzA0/L1Rlc2xhLWxvZ28t/NTAweDI4MS5wbmc",
      companyName: "Tesla",
      daysAgo: "2 days ago",
      post: "Software Automation Engineer",
      time: "Full Time",
      pay: "$110/hr",
      location: "Austin, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/jG0OLQpROdufVHA6FplklXvcDUKT0YgiIjZgvsR-zz4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y2l0eXBuZy5jb20v/cHVibGljL3VwbG9h/ZHMvcHJldmlldy9u/ZXRmbGl4LXZlY3Rv/ci1mbGF0LWxvZ28t/NzM1ODExNjk2MjYx/Njcxbmh6bHZnY215/Zi5wbmc",
      companyName: "Netflix",
      daysAgo: "5 days ago",
      post: "Backend Engineer",
      time: "Contract",
      pay: "$150/hr",
      location: "Los Gatos, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/bk59lq1CTmI_TFphPcYuIip6rutL1VjM96j_z2yTKQ0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y2l0eXBuZy5jb20v/cHVibGljL3VwbG9h/ZHMvcHJldmlldy9u/dmlkaWEtYmxhY2st/bG9nby1oZC1wbmct/NzAxNzUxNjk0NzA2/Mzk3anR6Z2toN3Jk/ZS5wbmc",
      companyName: "NVIDIA",
      daysAgo: "3 weeks ago",
      post: "AI Research Scientist",
      time: "Full Time",
      pay: "$165/hr",
      location: "Santa Clara, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/adobe.com",
      companyName: "Adobe",
      daysAgo: "8 days ago",
      post: "UX Researcher",
      time: "Part Time",
      pay: "$85/hr",
      location: "San Jose, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/ibm.com",
      companyName: "IBM",
      daysAgo: "10 days ago",
      post: "Cybersecurity Engineer",
      time: "Full Time",
      pay: "$125/hr",
      location: "Bangalore, India"
    }
  ];

  return (


    <div className="parent">
      {jobs.map(function(elem){
        return (
          <Card brandLogo={elem.brandLogo} companyName={elem.companyName} 
          daysAgo={elem.daysAgo} post={elem.post} time={elem.time} pay={elem.pay} 
          location={elem.location}/>
        );
       
      })}



    </div>
  );


}

export default App
