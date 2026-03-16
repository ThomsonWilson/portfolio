const data = {

bio:{
name:"THOMSON WILSON",
role:"WordPress & Web Developer",

summary:"Strong experience in WordPress website management and academic documentation. Familiar with Python, Django, HTML, CSS and PHP for web development projects. Skilled in MS Word, PowerPoint, Excel and Canva for creating and managing digital content. Good working knowledge of English and Malayalam and able to support academic administrative systems.",

contact:[
"thomsonwilson09@gmail.com",
"+91 9495589850",
"Thamaravayalil (H), Santhigram",
"Idukki, Kerala",
"DOB: 2000-03-09"
],

imgs:["thomson.jpg","thomson2.jpg"]

},

exp:[

{
date:"05/2025 – Present",
title:"Website Coordinator & Academic Associate",
org:"XLRI Delhi",
bullets:[
"Manage and update the institution WordPress website",
"Create and modify web pages",
"Coordinate with departments for official content",
"Organize institutional information clearly",
"Support SEO and website optimization"
]
},

{
date:"11/2024 – 04/2025",
title:"WordPress Developer Intern",
org:"IQAC Marian College (Autonomous)",
bullets:[
"Maintained college and IQAC websites",
"Supported OBE documentation",
"Customized WordPress themes and pages",
"Handled digital academic records"
]
}

],

projects:[

{
title:"E-commerce Website",
desc:"Built with Django integrated with HTML/CSS for front-end functionality."
},

{
title:"AI Travel Planning System",
desc:"Web app using Gemini API for AI trip planning and booking."
},

{
title:"WordPress Website Work",
desc:"Created responsive pages and optimized SEO for multiple websites."
}

],

education:[

{y:"2023 – 2025",d:"MCA",s:"Marian College Kuttikkanam"},
{y:"2019 – 2022",d:"BCA",s:"MES College Nedumkandam"},
{y:"2018 – 2019",d:"XII Science",s:"ST.THOMAS HSS"},
{y:"2016 – 2017",d:"SSLC",s:"OSSANAM EMHSS"}

],

skills:[

"WordPress Theme & Plugin Development",
"Elementor and Elementor Pro",
"Python Django AI/ML concepts",
"HTML5 CSS3 JavaScript",
"SEO and Website Performance Optimization",
"Basic PHP and Server-Side Operations"

],

training:[

"Data Science & AI Certification – Avodha",
"Machine Learning with Python – IBM",
"Data Science Methodology – IBM"

],

languages:[
"English – Advanced",
"Malayalam – Native"
],

achievement:"Organized a 1-day Generative AI workshop for B.Sc Computer Science students at IHRD College Kattappana."

}



/* inject data */

document.getElementById("name").innerText=data.bio.name
document.getElementById("role").innerText=data.bio.role
document.getElementById("summary").innerText=data.bio.summary

document.getElementById("contact-list").innerHTML=
data.bio.contact.map(c=>`<div>${c}</div>`).join("")



/* image slider */

const slider=document.getElementById("slider")

slider.innerHTML=data.bio.imgs.map((img,i)=>
`<img src="${img}" class="slide ${i==0?"active":""}">`
).join("")

let slides=document.querySelectorAll(".slide")

let index=0

setInterval(()=>{

slides[index].classList.remove("active")

index=(index+1)%slides.length

slides[index].classList.add("active")

},4000)



/* experience */

document.getElementById("exp-container").innerHTML=

data.exp.map(e=>`

<div class="glass p-8 rounded-2xl">

<p class="text-roseGold text-xs mb-2">${e.date}</p>

<h3 class="text-lg font-bold text-white">${e.title}</h3>

<p class="text-sm text-zinc-400 mb-3">${e.org}</p>

<ul class="text-sm text-zinc-400 list-disc ml-5">

${e.bullets.map(b=>`<li>${b}</li>`).join("")}

</ul>

</div>

`).join("")



/* projects */

document.getElementById("proj-grid").innerHTML=

data.projects.map(p=>`

<div class="min-w-[260px] glass p-8 rounded-2xl">

<h4 class="text-lg font-bold text-white">${p.title}</h4>

<p class="text-sm text-zinc-400 mt-3">${p.desc}</p>

</div>

`).join("")



/* education */

document.getElementById("edu-list").innerHTML=

data.education.map(e=>`

<div>

<p class="text-roseGold text-xs">${e.y}</p>

<p class="font-bold">${e.d}</p>

<p class="text-sm text-zinc-400">${e.s}</p>

</div>

`).join("")



/* skills vertical carousel */

document.getElementById("skill-cloud").innerHTML=

[...data.skills,...data.skills].map(s=>`<p>• ${s}</p>`).join("")



/* training vertical carousel */

document.getElementById("train-list").innerHTML=

[...data.training,...data.training].map(t=>`<p>• ${t}</p>`).join("")



document.getElementById("lang-list").innerHTML=

data.languages.map(l=>`<p>${l}</p>`).join("")


document.getElementById("achieve-box").innerText=data.achievement



/* scroll animation */

const observer=new IntersectionObserver(entries=>{

entries.forEach(e=>{
if(e.isIntersecting){
e.target.classList.add("active")
}
})

})

document.querySelectorAll("[class*='reveal']").forEach(el=>{
observer.observe(el)
})