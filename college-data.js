// Fictional catalogue; replace with verified API data in production.
const collegeStreams=[
 {name:'Engineering',branches:['Computer Science','Mechanical','Civil','Electronics (ECE)','Electrical','AI & Data Science']},
 {name:'Medical',branches:['MBBS','BDS','Nursing','BAMS','BHMS','BPT']},
 {name:'Management',branches:['BBA','MBA','PGDM','Finance','Marketing','Human Resources']},
 {name:'Law',branches:['LLB','BA LLB','BBA LLB','LLM']},
 {name:'Computer Science',branches:['BCA','MCA','B.Sc Computer Science']},
 {name:'Design',branches:['Visual Design','Product Design','B.Des','M.Des','Fashion Design']}
];
// [name, city, state, type, sample annual fee in lakh, image, example admissions, programs by stream]
const collegeRows=[
 ['Cedar Valley Institute','Bengaluru','Karnataka','Private',2.4,0,['JEE Main','College entrance','Merit-based'],{Engineering:['Computer Science','Mechanical','Civil','Electronics (ECE)'],Management:['BBA','MBA'],'Computer Science':['BCA','MCA'],Design:['Visual Design','Product Design']}],
 ['Whitefield University','Chennai','Tamil Nadu','Private',5.8,1,['NEET UG','CLAT','College entrance'],{Medical:['MBBS','BDS','Nursing'],Law:['BA LLB','BBA LLB'],Management:['BBA','MBA']}],
 ['Greenview College','Pune','Maharashtra','Private',1.9,2,['JEE Main','College entrance','Merit-based'],{Engineering:['Computer Science','Mechanical','Civil','AI & Data Science'],'Computer Science':['BCA','MCA'],Design:['Visual Design','Product Design']}],
 ['Eastbridge University','Kolkata','West Bengal','Government',0.8,3,['NEET UG','CLAT','Merit-based'],{Medical:['MBBS','BDS','Nursing'],Law:['BA LLB','BBA LLB'],'Computer Science':['BCA','MCA']}],
 ['Lakecrest Institute','Hyderabad','Telangana','Private',2.8,4,['JEE Main','CAT','College entrance'],{Engineering:['Computer Science','Mechanical','Civil','Electrical'],Management:['BBA','MBA'],Design:['Visual Design','Product Design']}],
 ['Aravalli College','Jaipur','Rajasthan','Private',3.2,5,['NEET UG','CLAT','College entrance'],{Medical:['MBBS','BDS','Nursing'],Management:['BBA','MBA'],Law:['BA LLB','BBA LLB']}],
 ['Northhaven Technical College','Delhi','Delhi','Government',0.95,4,['JEE Main','Merit-based'],{Engineering:['Computer Science','Electronics (ECE)','Electrical','AI & Data Science','Civil'],'Computer Science':['BCA','B.Sc Computer Science']}],
 ['Rivermere Health Institute','Lucknow','Uttar Pradesh','Government',0.65,3,['NEET UG','Merit-based'],{Medical:['MBBS','Nursing','BPT','BAMS']}],
 ['Silverbrook Business School','Mumbai','Maharashtra','Private',4.5,2,['CAT','College entrance'],{Management:['MBA','PGDM','Finance','Marketing','Human Resources']}],
 ['Oakridge School of Law','Bengaluru','Karnataka','Private',1.7,0,['CLAT','College entrance'],{Law:['LLB','BA LLB','BBA LLB','LLM']}],
 ['Maplecrest Computing Institute','Noida','Uttar Pradesh','Private',1.4,5,['College entrance','Merit-based'],{'Computer Science':['BCA','MCA','B.Sc Computer Science'],Engineering:['Computer Science','AI & Data Science']}],
 ['Sundale Design Academy','Pune','Maharashtra','Private',2.1,1,['College entrance','Merit-based'],{Design:['B.Des','M.Des','Fashion Design','Product Design']}]
];
const collegeCatalogue=collegeRows.map(([name,city,state,type,fee,image,exams,programs],id)=>({id,name,city,state,type,fee,image,exams,programs}));
