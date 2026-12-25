'use strict'
const $=id=>document.getElementById(id),matching=!!$('b')
let result=[]
function parse(s){
 if(s.length>2e6)throw Error('Use a CSV under 2 MB.')
 const rows=[];let row=[],v='',quoted=false,end=false
 s=s.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')+'\n'
 for(let i=0;i<s.length;i++){
  let c=s[i]
  if(quoted){if(c!=='"')v+=c;else if(s[i+1]==='"'){v+='"';i++}else{quoted=false;end=true}}
  else if(c===','||c==='\n'){
   row.push(v);end=false;v=''
   if(row.length>100)throw Error('Use at most 100 columns.')
   if(c==='\n'){if(row.length>1||row[0].trim())rows.push(row);row=[]}
   if(rows.length>10001)throw Error('Use at most 10,000 records.')
  }else if(c==='"'&&!v&&!end)quoted=true
  else if(end||c==='"')throw Error('Check double quotes near row '+(rows.length+1))
  else v+=c
 }
 if(quoted||rows.length<2)throw Error('Provide a header and data. Check for an unclosed quote.')
 let bad=rows.findIndex(r=>r.length!==rows[0].length)
 if(bad>=0)throw Error('Column count differs at row '+(bad+1))
 return rows
}
function clean(){
 const rows=parse($('a').value),seen=new Set()
 let changed=0,duplicates=0,blanks=0
 const output=rows.map(row=>row.map(v=>{if($('trim').checked&&v!==v.trim()){changed++;return v.trim()}return v})).filter((r,i)=>{
  if(!i)return true
  const key=JSON.stringify(r)
  if(seen.has(key)){duplicates++;if($('dedup').checked)return false}
  seen.add(key);blanks+=r.filter(v=>!v.trim()).length;return true
 })
 return [output,(output.length-1)+' rows kept · '+changed+' cells trimmed · '+duplicates+' duplicates '+($('dedup').checked?'removed':'found')+' · '+blanks+' blank cells']
}
function money(p){return (p<0n?'-':'')+String((p<0n?-p:p)/100n)+'.'+String((p<0n?-p:p)%100n).padStart(2,'0')}
function match(){
 const ledger=new Map()
 for(const [side,key] of ['a','b'].entries()){
  let rows=parse($(key).value),name=side?'Payments':'Invoices'
  if(rows.shift().map(v=>v.trim().toLowerCase()).join(',')!=='invoice,amount')throw Error(name+' must start with Invoice,Amount')
  rows.forEach(([id,amt],i)=>{
   id=id.trim();amt=amt.trim()
   if(!id||!/^\d{1,12}(\.\d{1,2})?$/.test(amt))throw Error(name+' row '+(i+2)+' needs an ID and a nonnegative amount with up to two decimals.')
   let [whole,frac='']=amt.split('.'),p=BigInt(whole)*100n+BigInt(frac.padEnd(2,'0'))
   let pair=ledger.get(id)||[null,null];pair[side]=(pair[side]??0n)+p;ledger.set(id,pair)
  })
 }
 let output=[['Invoice','Billed (₹)','Paid (₹)','Balance (₹)','Status']],matched=0,due=0n
 for(let [id,[a,b]] of ledger){
  let d=(a??0n)-(b??0n)
  let status=a===null?'No invoice':b===null?'No payment':d===0n?'Matched':d>0n?'Short':'Overpaid'
  if(status==='Matched')matched++
  if(d>0n)due+=d
  output.push([id,a===null?'':money(a),b===null?'':money(b),money(d),status])
 }
 return [output,matched+' matched · '+(ledger.size-matched)+' to review · ₹'+money(due)+' outstanding before credits']
}
function clearResult(){
 result=[];$('export').disabled=true;$('output').hidden=true;$('error').textContent=''
 document.querySelector('table').replaceChildren()
}
function run(){
 clearResult()
 try{
  let [rows,stats]=matching?match():clean()
  let table=document.querySelector('table')
  rows.slice(0,101).forEach((row,i)=>{let tr=table.insertRow();row.forEach(v=>{let cell=document.createElement(i?'td':'th');cell.textContent=v;tr.append(cell)})})
  result=rows;$('stats').textContent=stats;$('output').hidden=false;$('export').disabled=false
 }catch(e){$('error').textContent=e.message}
}
for(let key of matching?['a','b']:['a']){
 $(key).oninput=clearResult
 $(key+'File').onchange=async e=>{
  let file=e.target.files[0];if(!file)return
  clearResult()
  if(file.size>2e6){$('error').textContent='Use a CSV under 2 MB.';$(key).value='';return}
  try{$(key).value=await file.text();clearResult()}catch{$('error').textContent='Could not read that file.'}
 }
}
if(!matching)$('trim').onchange=$('dedup').onchange=clearResult
$('sample').onclick=()=>{
 document.querySelectorAll('input[type=file]').forEach(f=>f.value='')
 if(matching){
  $('a').value='Invoice,Amount\nG101,1200\nG102,850\nG103,430\nG104,250'
  $('b').value='Invoice,Amount\nG101,700\nG101,500\nG102,700\nG104,300\nG105,90'
 }else{
  $('trim').checked=$('dedup').checked=true
  $('a').value='Product,City,Qty\n Shirt ,Delhi,3\nShirt,Delhi,3\nDenim, Lucknow ,5\nKurta,,4\n"Top, blue",Kanpur,2'
 }
 run()
}
function safe(value){
 if(/^[\s\u0000-\u001f]*[=+@\-＝＋－＠]/u.test(value)&&!/^-[0-9]+(\.\d+)?$/.test(value))value="'"+value
 return '"'+value.replaceAll('"','""')+'"'
}
$('export').onclick=()=>{
 if(!result.length)return
 const text=result.map(row=>row.map(safe).join(',')).join('\r\n')
 const a=document.createElement('a');a.download=matching?'paircheck.csv':'rowfix.csv'
 a.href=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/csv;charset=utf-8'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500)
}
$('run').onclick=run
$('sample').click()
