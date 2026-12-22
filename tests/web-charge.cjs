// Run from any directory with: node tests/web-charge.cjs
// Exercise the real map and movement code from the standalone HTML without adding a public test hook.
const { readFileSync }=require('node:fs'), { join }=require('node:path');
const assert=require('node:assert/strict'), vm=require('node:vm');
const html=readFileSync(join(__dirname,'..','index.html'),'utf8');
function section(first,after){
 const i=html.indexOf(first),j=html.indexOf(after,i+first.length);
 assert(i>=0&&j>i,'Could not locate production code: '+first);
 return html.slice(i,j);
}
const code=[
 section('const groundMap=[','const upperMap='),
 'let map=groundMap,boar={},player={},landingGrace=0,rush=false,next=null,routing=0;',
 section('const blocked=(x,y)=>','function walk('),
 section("let charge='idle'",'const unlocked='),
 section('function chargedMovement(dt){','function step(dt){')
].join('\n');
vm.runInNewContext(code+`
 Object.assign(boar,{x:18.1691081,y:3.4032277});
 Object.assign(player,{x:16.2171615,y:3.9873190});
 assert(clear(boar.x,boar.y,BOAR_RADIUS)&&clear(player.x,player.y,BOAR_RADIUS));
 resetCharge(0);assert.equal(chargedMovement(.025),false);assert.equal(charge,'idle');
 const ax=16.8614003,ay=3.7945400,bx=16.7679926,by=3.8224909;
 assert(clear(ax,ay,BOAR_RADIUS)&&clear(bx,by,BOAR_RADIUS));
 assert(!clear((ax+bx)/2,(ay+by)/2,BOAR_RADIUS)); // enters tile (17,4) between endpoints.
 assert(!clearBoarPath(ax,ay,bx,by)&&!clearBoarPath(bx,by,ax,ay));
 Object.assign(boar,{x:ax,y:ay});const len=Math.hypot(bx-ax,by-ay);
 charge='dash';rush=true;chargeX=(bx-ax)/len;chargeY=(by-ay)/len;chargeLeft=.5;
 chargedMovement(len/3.9);
 assert.equal(charge,'rest');assert.equal(rush,false);assert.equal(boar.x,ax);assert.equal(boar.y,ay);
 assert(clearBoarPath(2.5,15.5,5.5,15.5)&&clearBoarPath(5.5,15.5,2.5,15.5));
 assert(clearBoarPath(1.5,1.5,1.5,3.5)&&!clearBoarPath(2.5,1.5,2.5,3.5));
 assert(clearBoarPath(1.5,1.5,1.5,1.5)&&!clearBoarPath(2.5,2.5,2.5,2.5));
 assert(!clearBoarPath(1.5,1.5,-1.5,1.5));
`,{assert},{filename:'web-charge-regression'});
console.log('PASS swept corner windup/dash, horizontal, vertical, stationary and map boundary');
