import React from 'react'

import Card from './component/card'

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://imgs.search.brave.com/lI38jL4VwlgCUfQvGTUalNYl3PlgevbvHYUF5jmaRgA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9pbWFnZS1p/bGx1c3RyYXRpb24v/bWVubG8tcGFyay11/c2EtbWF5LTUtMjYw/bnctMjMwMzIzNzQy/My5qcGc",
    companyName: "Meta",
    postedDate: "5 days ago",
    post: "Frontend Developer",
    tag1: "Junior Level",
    tag2: "Full Time",
    pay: "$55/hr",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://imgs.search.brave.com/JODLj2NFc9e6Ub0M1_JA2bg4C_ZbvyhXY0RYEu_tt5g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA0LzU2LzAwLzkz/LzM2MF9GXzQ1NjAw/OTMyMl9ucWZqQm1i/VjJwak0xTXdNNmJi/WFdPcTZpQWl2QWNK/ai5qcGc",
    companyName: "Apple",
    postedDate: "7 days ago",
    post: "iOS Engineer",
    tag1: "Senior Level",
    tag2: "Full Time",
    pay: "$85/hr",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://imgs.search.brave.com/us-SCyLBHmAwii8IPFjnFdfN-OqYVuS7QQVupo3rk4s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2Y0LzI5/LzZhL2Y0Mjk2YWUy/ZjRjNzE2NjVkZGM4/OTgwZTAyN2Y5OGFl/LmpwZw",
    companyName: "Amazon",
    postedDate: "3 days ago",
    post: "Backend Developer",
    tag1: "Mid Level",
    tag2: "Full Time",
    pay: "$65/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/ewDtl2TvGyK5_opcbSs3rmO3I1dBJZhxDHt80MDJcHQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA1LzE5LzcyLzU0/LzM2MF9GXzUxOTcy/NTQwMl9CZTgxWHpU/SHA2S2tZMFpuejlK/ckJiZU5Yd1VLN3lo/Ti5qcGc",
    companyName: "Netflix",
    postedDate: "1 day ago",
    post: "UX / UI Designer",
    tag1: "Senior Level",
    tag2: "Part Time",
    pay: "$70/hr",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://imgs.search.brave.com/-fdpElSPhX0Gbeo4r4gn1g-I4oy2mLMlZZW3mMZC_yc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIxLzA1/L0dvb2dsZS1sb2dv/LTUwMHgyODEucG5n",
    companyName: "Google",
    postedDate: "2 days ago",
    post: "Software Engineer",
    tag1: "Junior Level",
    tag2: "Full Time",
    pay: "$60/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/cU13n8Wu61ZfYrYhBzrndNulyMPpE6gXQZmyS9kn4tg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZnJlZXBuZ2xvZ29z/LmNvbS91cGxvYWRz/L21pY3Jvc29mdC1s/b2dvLTQucG5n",
    companyName: "Microsoft",
    postedDate: "8 days ago",
    post: "Cloud Solutions Architect",
    tag1: "Senior Level",
    tag2: "Full Time",
    pay: "$95/hr",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://imgs.search.brave.com/H87_nkAlo48xMSdydoVwkKKMsbvQLr3BLcFScy516R0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/d2lrLmNvbS9jb250/ZW50L3VwbG9hZHMv/aW1hZ2VzL3Rfb3Bl/bmFpLW5ldzc4NjQu/bG9nb3dpay5jb20u/d2VicA",
    companyName: "OpenAI",
    postedDate: "6 days ago",
    post: "Machine Learning Engineer",
    tag1: "Senior Level",
    tag2: "Full Time",
    pay: "$110/hr",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://imgs.search.brave.com/JBZ3acPiMPx8u2kYN8HVt1KlVskDBh8GLw37-6eVJCU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2UxLzJh/LzY3L2UxMmE2NzIx/ZDUyZTA3OWM1ZTMz/NjMyZjY2ZGRiOGE5/LmpwZw",
    companyName: "Tesla",
    postedDate: "4 days ago",
    post: "Data Analyst",
    tag1: "Mid Level",
    tag2: "Part Time",
    pay: "$50/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://imgs.search.brave.com/YFUwfwZ7fRKDMg6SrhUJcXfHItowrxq5c3TwmZxTNWI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAzLzAwLzQxLzE3/LzM2MF9GXzMwMDQx/MTcxOF9BVnhhYUFG/T1JVbXlXU2ZHakVU/NW9TRTRjanRnejJB/ei5qcGc",
    companyName: "Adobe",
    postedDate: "2 days ago",
    post: "Full Stack Developer",
    tag1: "Junior Level",
    tag2: "Full Time",
    pay: "$62/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/P5hSweSTqMUJu5VRcCVqgKkF6F1LuP83bvcom963ztg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zMy5h/bWF6b25hd3MuY29t/L2Ntcy5pcHJlc3Ny/b29tLmNvbS8yMTkv/ZmlsZXMvMjAxNDkv/NTQ0YTYxMjBmNjA5/MWQ1ODhkMDAwMDQ4/X05WTG9nb18yRF9I/L05WTG9nb18yRF9I/X3RobWIuanBn^^^!~~~^",
    companyName: "NVIDIA",
    postedDate: "9 days ago",
    post: "DevOps Engineer",
    tag1: "Mid Level",
    tag2: "Full Time",
    pay: "$75/hr",
    location: "Santa Clara, USA"
  }
];

  return (
    <div className='parent'>
      {jobOpenings.map( function(e){

        return <Card logo={e.brandLogo} company={e.companyName} posted={e.postedDate} post={e.post} tag1={e.tag1} tag2={e.tag2} pay={e.pay}
          location={e.location}/>
})}
    </div>

      
      
  )
}

export default App