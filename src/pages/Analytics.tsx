import { useAppStore } from '../store/useAppStore'
export default function Analytics(){
  const { ideas, drafts, history } = useAppStore()
  const saved=ideas.filter(idea=>drafts[idea.id]?.trim())
  const count=Object.values(drafts).filter(draft=>draft.trim()).length
  return <main className="mx-auto max-w-4xl space-y-6">
    <h2 className="text-3xl font-bold tracking-tight">Writing activity</h2>
    <p className="text-white/75">Based on this browser’s saved work. Audience and reach data are unavailable.</p>
    <section className="grid gap-4 sm:grid-cols-3">
      {[[ideas.length,'Current ideas'],[count,'Saved drafts'],[history.length,'Recent saves']].map(([value,label])=>
        <article className="glass-card p-6" key={label}><p className="text-4xl font-semibold tabular-nums text-teal-200">{value}</p><p className="mt-3 text-white/75">{label}</p></article>)}
    </section>
    <section className="glass-card space-y-5 p-6">
      <h3 className="text-xl font-semibold">From idea to draft</h3>
      <progress className="h-3 w-full accent-teal-300" aria-label="Ideas saved as drafts" max={ideas.length||1} value={saved.length}/>
      <p>{ideas.length ? saved.length+' of '+ideas.length+' current ideas have a saved draft.' : 'Save a draft from the feed to track your progress.'}</p>
    </section>
  </main>
}
