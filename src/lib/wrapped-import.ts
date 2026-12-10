export function parseWrappedImport(input:string):Record<string,unknown>{
 if(input.length>100000)throw Error('Paste just the recap JSON; this response is too long.');
 const candidates:Record<string,unknown>[]=[];
 for(let start=0;start<input.length;start++){
  if(input[start]!=='{')continue;let depth=0,quoted=false,escaped=false;
  for(let end=start;end<input.length;end++){
   const ch=input[end];if(quoted){if(escaped)escaped=false;else if(ch==='\\')escaped=true;else if(ch==='"')quoted=false;continue;}
   if(ch==='"')quoted=true;else if(ch==='{')depth++;else if(ch==='}'&&--depth===0){
    try{const parsed=JSON.parse(input.slice(start,end+1));const recap=parsed.recap??parsed;if(recap&&typeof recap==='object'&&!Array.isArray(recap)&&typeof recap.name==='string'&&typeof recap.agent==='string')candidates.push(recap);}catch{}
    start=end;break;
   }
  }
 }
 if(candidates.length>1)throw Error('I found more than one recap. Paste only the recap you want to use.');
 if(!candidates.length)throw Error('I couldn’t find complete recap JSON. Copy the full response from your agent; introductory text and code fences are fine.');
 return candidates[0];
}
