const logos:Record<string,string>={instinct:'/logos/instinct.png',muse:'/logos/muse.png',dots:'/logos/dots.png',dot:'/logos/dots.png',grokbot:'/logos/grok-bot.png',miso:'/logos/miso.png',soar:'/logos/soar.png',claudeduet:'/logos/timeline/claude-duet.png',duet:'/logos/timeline/claude-duet.png'};
export function agentLogo(name:string){return logos[name.toLowerCase().replace(/[^a-z0-9]/g,'')];}
