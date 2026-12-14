import { useState } from 'react'
import { ArrowUpRight, Copy, Download } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

function variant(raw:string, channel:string):string {
  try {
    const data = JSON.parse(raw)
    if(data?.platformVariants) {
      const text = data.platformVariants[channel]?.content
      return typeof text==='string' ? text : ''
    }
  } catch { /* Hand-written drafts are plain text. */ }
  return raw
}

export default function Accounts(){
  const { drafts, ideas }=useAppStore()
  const [channel,choose]=useState('linkedin')
  const [selection,select]=useState('')
  const [status,announce]=useState('')
  const options=Object.entries(drafts).map(([id,value])=>({
    id,title:ideas.find(idea=>idea.id===id)?.title||variant(value,channel).slice(0,44),body:variant(value,channel)
  })).filter(item=>item.body.trim())
  const post=options.find(item=>item.id===selection)??options[0]
  return <main className="mx-auto max-w-3xl space-y-6">
    <div className="text-xs uppercase tracking-[.2em] text-teal-300">Local drafts · Manual publishing</div>
    <h2 className="text-4xl font-bold tracking-tight">Take your draft with you.</h2>
    <p className="text-white/75">No social accounts are linked. Review the text here, then paste it into your own account.</p>
    <section className="glass-card space-y-5 p-5 sm:p-8">
      <div className="flex gap-2">{[['linkedin','LinkedIn'],['twitter','X']].map(([key,name])=>
        <button key={key} aria-pressed={channel===key} className="rounded-full bg-white/10 px-6 py-3 font-semibold aria-pressed:bg-teal-200 aria-pressed:text-black" onClick={()=>{choose(key);announce('')}}>{name}</button>)}</div>
      {post ? <>
        <select aria-label="Saved draft" className="w-full rounded-xl border border-white/20 bg-zinc-900 p-3" value={post.id} onChange={e=>{select(e.target.value);announce('')}}>
          {options.map(item=><option key={item.id} value={item.id}>{item.title}</option>)}
        </select>
        <article key={post.id+channel} className="whitespace-pre-wrap break-words rounded-2xl bg-black/30 p-5 leading-7">{post.body}</article>
        <p className="text-sm text-white/70">{Array.from(post.body).length} characters</p>
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 rounded-full bg-white px-5 py-3 font-medium text-black" onClick={async()=>{
            try{await navigator.clipboard.writeText(post.body);announce('Copied. Paste into your own post.')}
            catch{announce('Select the draft above to copy it, or download the text file.')}
          }}><Copy size={16}/>Copy draft</button>
          <a className="flex items-center gap-2 px-3 py-3" download={channel+'-draft.txt'} href={'data:text/plain;charset=utf-8,'+encodeURIComponent(post.body)}><Download size={16}/>Download</a>
          <a className="flex items-center gap-2 px-3 py-3 text-teal-200" target="_blank" rel="noreferrer" href={channel==='linkedin'?'https://www.linkedin.com/feed/':'https://x.com/compose/post'}>Open {channel==='linkedin'?'LinkedIn':'X'} <ArrowUpRight size={16}/></a>
        </div>
        <p role="status">{status}</p>
      </> : <p className="rounded-2xl border border-dashed border-white/20 p-6 text-white/80">No saved drafts for this channel. Open an idea in the feed and save your first draft.</p>}
    </section>
  </main>
}
