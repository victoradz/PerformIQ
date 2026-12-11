(function(root, factory){
 const api=factory(); if(typeof module==='object'&&module.exports) module.exports=api; else root.PerformIQ=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const finite=v=>typeof v==='number'&&Number.isFinite(v);
 function measure(rule,input){
  if(!input||input.validated!==true) return {status:'pending',actual:null};
  const a=input.numerator,b=input.denominator;
  if(!finite(a)||a<0) return {status:'invalid',actual:null};
  let actual=a;
  if(rule.method==='ratio'||rule.method==='percent'){
   if(!finite(b)||b<=0||(rule.method==='percent'&&a>b))return {status:'invalid',actual:null};
   actual=a/b*(rule.method==='percent'?100:1);
  }else if(rule.method!=='direct')return {status:'invalid',actual:null};
  if(!finite(actual))return {status:'invalid',actual:null};
  return {status:'measured',actual};
 }
 function evaluate(rule,input){
  const m=measure(rule,input); if(m.status!=='measured')return {...m,achieved:null};
  if(rule.approved!==true||!finite(rule.target)||!['high','low','equal'].includes(rule.direction))return {...m,status:'pending-rule',achieved:null};
  return {...m,achieved:rule.direction==='high'?m.actual>=rule.target:rule.direction==='low'?m.actual<=rule.target:m.actual===rule.target};
 }
 function weightedScore(rules,assessments){
  if(!Array.isArray(rules)||!rules.length||new Set(rules.map(x=>x.id)).size!==rules.length||rules.some(x=>!finite(x.weight)||x.weight<=0)||Math.abs(rules.reduce((s,x)=>s+x.weight,0)-100)>1e-8)throw Error('Invalid weights or duplicate KPI');
  if(!Array.isArray(assessments)||new Set(assessments.map(x=>x.kpiId)).size!==assessments.length)throw Error('Duplicate assessment');
  const valid=rules.map(r=>{const a=assessments.find(x=>x.kpiId===r.id);return a&&a.validated===true&&a.ruleVersion===r.version&&Number.isInteger(a.rating)&&a.rating>=1&&a.rating<=5?a:null;});
  return {validated:valid.filter(Boolean).length,total:rules.length,score:valid.every(Boolean)?Math.round(rules.reduce((s,r,i)=>s+r.weight*valid[i].rating/100,0)*100)/100:null};
 }
 const transitions={
  'draft:initiate':['hr','employee-draft'], 'employee-draft:submit':['employee','manager-draft'], 'manager-draft:submit':['manager','hr-review'],
  'hr-review:return-employee':['hr','employee-correction'],'hr-review:return-manager':['hr','manager-correction'], 'employee-correction:submit':['employee','manager-draft'],'manager-correction:submit':['manager','hr-review'],
  'hr-review:release':['hr','discussion'],'discussion:confirm':['manager','acknowledgment'],'acknowledgment:acknowledge':['employee','hr-finalization'],'hr-finalization:finalize':['hr','finalized'],'finalized:record-decision':['executive','management-reviewed']};
 function authorized(actor,review,role){
  if(!actor||!review||!actor.id||!Array.isArray(actor.roles)||!actor.roles.includes(role)||!Array.isArray(actor.companies)||!actor.companies.includes(review.company))return false;
  if(role==='employee')return actor.id===review.employeeId;
  if(role==='manager')return actor.id===review.managerId&&actor.id!==review.employeeId;
  if(role==='hr')return actor.id!==review.employeeId;
  if(role==='executive')return actor.id!==review.employeeId;
  return false;
 }
 function transition(review,actor,action,expectedVersion,checks={}){
  const spec=transitions[review.stage+':'+action];
  if(!spec||!authorized(actor,review,spec[0]))throw Error('Not authorized');
  if(review.version!==expectedVersion)throw Error('Stale version');
  if(checks.complete!==true)throw Error('Required checks not complete');
  return {...review,stage:spec[1],version:review.version+1};
 }
 function canRead(actor,review,kind){
  if(authorized(actor,review,'hr'))return true;
  if(kind==='contribution')return authorized(actor,review,'employee')||authorized(actor,review,'manager')&&review.stage!=='employee-draft';
  if(kind==='manager-draft')return authorized(actor,review,'manager');
  if(kind==='released')return ['discussion','acknowledgment','hr-finalization','finalized','management-reviewed'].includes(review.stage)&&(authorized(actor,review,'employee')||authorized(actor,review,'manager'));
  if(kind==='finalized')return ['finalized','management-reviewed'].includes(review.stage)&&(authorized(actor,review,'employee')||authorized(actor,review,'manager')||authorized(actor,review,'executive'));
  return false;
 }
 function report(rules,rows,period){
  return rules.map(rule=>{const matches=rows.filter(r=>r.kpiId===rule.id&&r.period===period);if(matches.length!==1)return {id:rule.id,label:rule.label,status:matches.length?'duplicate':'pending',actual:null,achieved:null};return {id:rule.id,label:rule.label,...evaluate(rule,matches[0])};});
 }
 return {measure,evaluate,weightedScore,transition,canRead,report};
});
