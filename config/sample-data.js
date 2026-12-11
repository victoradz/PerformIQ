window.sampleData={
 periods:['2027-01','2027-02','2027-03'],
 rules:[{id:'ATT',label:'Attendance reliability',method:'percent',direction:'high',target:95,weight:25,version:'sample-v1',approved:true,unit:'%'},{id:'LMS',label:'Assigned learning completion',method:'percent',direction:'high',target:90,weight:25,version:'sample-v1',approved:true,unit:'%'},{id:'TASK',label:'On-time task completion',method:'percent',direction:'high',target:90,weight:30,version:'sample-v1',approved:true,unit:'%'},{id:'RESP',label:'Service response time',method:'ratio',direction:'low',target:8,weight:20,version:'sample-v1',approved:true,unit:'h'}],
 reviews:[{id:'R-001',employeeId:'E-001',managerId:'M-001',company:'Sample North',stage:'finalized',version:8,label:'Sample employee A'},{id:'R-002',employeeId:'E-002',managerId:'M-002',company:'Sample South',stage:'manager-draft',version:2,label:'Sample employee B'}],
 observations:[['2027-01',19,20,4,5,17,20,90,10],['2027-02',20,20,9,10,18,20,70,10],['2027-03',20,20,10,10,19,20,60,10]].flatMap(([period,...v])=>['ATT','LMS','TASK','RESP'].map((kpiId,i)=>({period,kpiId,numerator:v[i*2],denominator:v[i*2+1],validated:true})))
};
