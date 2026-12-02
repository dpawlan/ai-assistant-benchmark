export const metricLabels = {
 messagesSent:'Messages you sent', agentReplies:'Agent messages', distinctTasks:'Tasks requested', taskTypes:'Types of tasks',
 waitingMinutes:'Minutes waiting', activeMinutes:'Active minutes', busiestDayMessages:'Messages on your busiest day',
 longestThreadMessages:'Messages in your longest thread', averageWords:'Words per message', longestMessageWords:'Words in your longest message',
 revisionRounds:'Revision rounds on one task', thanks:'Thank-yous', please:'Polite requests', apologies:'Apologies to your agent', complaints:'Explicit complaints', verifications:'Requests to double-check'
} as const;
export type MetricKey=keyof typeof metricLabels;
export type WrappedMetric={key:MetricKey;value:number;basis:'counted'|'estimated';evidence:string;context:string};
export type WrappedMoment={kind:'obsession'|'sideQuest'|'sharpest'|'nicest'|'range'|'contradiction'|'repeated';headline:string;detail:string;quotes:string[];evidence:string};
export type TaskBreakdown={name:string;count:number;detail:string};
export type WrappedStats={metrics:WrappedMetric[];moments:WrappedMoment[];taskBreakdown:TaskBreakdown[];taskBasis:'counted'|'estimated'|'unavailable';taskMethod:string};
export function validateStats(raw:Record<string,unknown>):WrappedStats {
 const text=(v:unknown,max:number)=>{if(typeof v!=='string'||v.length>max)throw Error(`Evidence and labels must be text under ${max} characters.`);return v.trim();};
 const list=(v:unknown,max:number):Record<string,unknown>[]=>{if(v===undefined)return [];if(!Array.isArray(v)||v.length>max||v.some(x=>!x||typeof x!=='object'||Array.isArray(x)))throw Error('Invalid stats list.');return v;};
 const metrics=list(raw.metrics,17).map(m=>{if(!Object.prototype.hasOwnProperty.call(metricLabels,String(m.key))||!['counted','estimated'].includes(String(m.basis))||typeof m.value!=='number'||!Number.isFinite(m.value)||m.value<0||m.value>1e8)throw Error('Invalid metric.');const key=m.key as MetricKey;if(!['waitingMinutes','activeMinutes','averageWords'].includes(key)&&!Number.isInteger(m.value))throw Error('Counts must be whole numbers.');if(key==='activeMinutes'&&m.basis!=='estimated')throw Error('Active minutes must be labeled estimated.');const evidence=text(m.evidence,700);if(!evidence)throw Error('Metrics need evidence and a method.');return {key,value:m.value,basis:m.basis as WrappedMetric['basis'],evidence,context:text(m.context??'',200)};});
 if(new Set(metrics.map(m=>m.key)).size!==metrics.length)throw Error('Duplicate metrics.');
 const moments=list(raw.moments,7).map(m=>{if(!['obsession','sideQuest','sharpest','nicest','range','contradiction','repeated'].includes(String(m.kind)))throw Error('Invalid moment category.');if(!Array.isArray(m.quotes)||m.quotes.length>2)throw Error('Use up to two exact quotes.');const evidence=text(m.evidence,700);if(!evidence)throw Error('Moments need evidence.');if(['sharpest','nicest','repeated'].includes(String(m.kind))&&!m.quotes.some(q=>typeof q==='string'&&q.trim()))throw Error('Quote-based moments need an exact quote.');return {kind:m.kind as WrappedMoment['kind'],headline:text(m.headline,120),detail:text(m.detail,400),quotes:m.quotes.map(q=>text(q,250)),evidence};});
 if(new Set(moments.map(m=>m.kind)).size!==moments.length)throw Error('Duplicate moment categories.');
 const taskBreakdown=list(raw.taskBreakdown,10).map(t=>{if(typeof t.count!=='number'||!Number.isInteger(t.count)||t.count<1||t.count>1e6)throw Error('Task counts must be positive whole numbers.');return {name:text(t.name,70),count:t.count,detail:text(t.detail,400)};});
 const taskBasis=raw.taskBasis??'unavailable';if(!['counted','estimated','unavailable'].includes(String(taskBasis)))throw Error('Invalid task basis.');
 const taskMethod=text(raw.taskMethod??'',700);if(taskBreakdown.length&&(taskBasis==='unavailable'||!taskMethod))throw Error('Task breakdown needs a counting method.');
 const tasks=metrics.find(m=>m.key==='distinctTasks');if(tasks&&taskBreakdown.length&&tasks.value!==taskBreakdown.reduce((n,t)=>n+t.count,0))throw Error('Task breakdown must sum to distinct tasks.');
 return {metrics,moments,taskBreakdown,taskBasis:taskBasis as WrappedStats['taskBasis'],taskMethod};
}
