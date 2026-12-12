(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.GenLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function coil(turns,area,field){
  const N=num(turns,'عدد اللفات'),A=num(area,'مساحة الملف'),B=num(field,'كثافة الفيض');
  if(N<1||N!==Math.floor(N))throw Error('عدد اللفات يجب أن يكون عددًا صحيحًا أكبر من صفر.');
  if(A<=0)throw Error('مساحة الملف يجب أن تكون أكبر من صفر.');
  if(B<=0)throw Error('كثافة الفيض يجب أن تكون أكبر من صفر.');
  return {N,A,B,NAB:N*A*B};
}
function generator(turns,area,field,freq,deg){
  const c=coil(turns,area,field),F=num(freq,'التردد'),D=num(deg,'الزاوية');
  if(F<=0)throw Error('التردد يجب أن يكون أكبر من صفر.');
  if(D<0||D>360)throw Error('الزاوية تكون بين صفر و360 درجة.');
  const omega=2*Math.PI*F,peak=c.NAB*omega,rms=peak/Math.SQRT2,period=1/F,instant=peak*Math.sin(D*Math.PI/180);
  return {omega,peak,rms,period,instant,deg:D,nab:c.NAB};
}
function forRms(turns,area,field,targetRms){
  const c=coil(turns,area,field),R=num(targetRms,'القوة الدافعة المترية');
  if(R<=0)throw Error('القوة الدافعة المترية يجب أن تكون أكبر من صفر.');
  const peak=R*Math.SQRT2,freq=peak/(2*Math.PI*c.NAB);
  return {peak,freq,rpm:freq*60,period:1/freq};
}
function average(turns,area,field,freq){
  const c=coil(turns,area,field),F=num(freq,'التردد');
  if(F<=0)throw Error('التردد يجب أن يكون أكبر من صفر.');
  const omega=2*Math.PI*F,peak=c.NAB*omega,avg=4*c.NAB*F;
  return {avg,peak,rms:peak/Math.SQRT2,ratio:avg/peak};
}
return {generator,forRms,average,fmt};
}));
