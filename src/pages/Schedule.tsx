import {useAppStore} from '../store/useAppStore'
export default function Schedule(){
  const {history}=useAppStore()
  return <main className="mx-auto max-w-3xl space-y-5">
    <h2 className="text-3xl font-bold">Draft history</h2>
    <p className="text-white/75">Your last 50 saves on this device. Open Export to publish manually.</p>
    {!history.length && <p className="glass-card p-6">No revisions yet. Save a post in the editor to keep a copy here.</p>}
    {history.map((post,i)=><details key={i} className="glass-card p-5">
      <summary className="cursor-pointer break-words"><span className="mr-3 text-teal-200">{new Date(post.timestamp).toLocaleString()}</span>{post.title||'Draft'}</summary>
      <p className="mt-4 whitespace-pre-wrap break-words border-t border-white/10 pt-4">{post.content}</p>
    </details>)}
  </main>
}
