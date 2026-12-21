let{readdirSync:R,readFileSync:F,writeFileSync:W}=require('fs'),f=R('/input')[0],k=r=>r.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
W('/output/'+f.slice(0,-2)+'out',(F('/input/'+f)+'').split('\n').slice(0,-1).sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join('\n')+'\n')
