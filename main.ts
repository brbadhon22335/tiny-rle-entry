f=require('fs'),n=''+f.readdirSync(i='/input/'),s=f.readFileSync(i+n)+'',
s=s.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''),
f.writeFileSync('/output/'+n.slice(0,-2)+'out',s)
