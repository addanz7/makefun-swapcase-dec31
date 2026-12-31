import{readFileSync}from"fs";
let s=readFileSync(process.argv[2],"utf8").replace(/[A-Za-z]/g,c=>String.fromCharCode(c.charCodeAt()^32));process.stdout.write(s.replace(/\n?$/,"\n"))
