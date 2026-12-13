const DIGITS='零一二三四五六七八九';
const SMALL=['','十','百','千'];
const BIG=['','萬','億','兆'];
/** Convert a non-negative integer (< 10^16) to Traditional Chinese numerals. */
export function toChinese(n){
  if(!Number.isSafeInteger(n)||n<0) throw new RangeError('expected a non-negative safe integer');
  if(n===0) return '零';
  let out='',group=0,lower=null;
  while(n>0){
    let part=n%10000,partStr='',zero=false;
    for(let i=0;i<4;i++){
      const d=part%10; part=Math.floor(part/10);
      if(d===0){ if(partStr) zero=true; continue; }
      partStr=DIGITS[d]+SMALL[i]+(zero?'零':'')+partStr; zero=false;
    }
    if(partStr) out=partStr+BIG[group]+((lower!==null&&lower<1000&&out)?'零':'')+out;
    else if(out&&!out.startsWith('零')) out='零'+out;
    lower=n%10000; n=Math.floor(n/10000); group++;
  }
  return out.replace(/^一十/,'十').replace(/零+$/,'');
}
const VAL={零:0,一:1,二:2,兩:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9};
const UNIT={十:10,百:100,千:1000,萬:10000,億:100000000,兆:1000000000000};
/** Parse Traditional Chinese numerals (e.g. 一萬二千三百四十五) to a number. */
export function fromChinese(s){
  if(typeof s!=='string'||!s) throw new TypeError('expected a non-empty string');
  let total=0,section=0,digit=null;
  for(const ch of s){
    if(ch in VAL){digit=VAL[ch];continue;}
    const u=UNIT[ch]; if(!u) throw new SyntaxError('unknown character: '+ch);
    if(u>=10000){section=(section+(digit??0))*u;total+=section;section=0;}
    else section+=(digit??1)*u;
    digit=null;
  }
  return total+section+(digit??0);
}
