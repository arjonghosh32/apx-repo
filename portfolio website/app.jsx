import React, { useEffect, useState } from 'react'

// Arjon Dynamic Portfolio - single-file React component
// - Uses Tailwind CSS utility classes (ensure Tailwind is configured in your project)
// - Stores data in localStorage so it's persistent in the browser (no backend required)
// - Features: editable profile, add/edit/delete projects, photo upload preview, contact messages saved locally

export default function App(){
  const [profile, setProfile] = useState({name:'Arjon', title:'Student / veloper', bio:'Hello! I build things and lezarn everyday.', email:'arjon@example.com'})
  const [photo, setPhoto] = useState(null)
  const [projects, setProjects] = useState([])
  const [form, setForm] = useState({title:'',desc:'',link:''})
  const [editingIndex, setEditingIndex] = useState(-1)
  const [messages, setMessages] = useState([])
  const [theme, setTheme] = useState('light')

  // load from localStorage on mount
  useEffect(()=>{
    const raw = localStorage.getItem('arjon_profile')
    if(raw) setProfile(JSON.parse(raw))
    const p = localStorage.getItem('arjon_projects')
    if(p) setProjects(JSON.parse(p))
    const msg = localStorage.getItem('arjon_messages')
    if(msg) setMessages(JSON.parse(msg))
    const ph = localStorage.getItem('arjon_photo')
    if(ph) setPhoto(ph)
    const th = localStorage.getItem('arjon_theme')
    if(th) setTheme(th)
  },[])

  // persist whenever changes
  useEffect(()=>localStorage.setItem('arjon_profile', JSON.stringify(profile)),[profile])
  useEffect(()=>localStorage.setItem('arjon_projects', JSON.stringify(projects)),[projects])
  useEffect(()=>localStorage.setItem('arjon_messages', JSON.stringify(messages)),[messages])
  useEffect(()=>{ if(photo) localStorage.setItem('arjon_photo', photo)},[photo])
  useEffect(()=>localStorage.setItem('arjon_theme', theme),[theme])

  function handlePhotoChange(e){
    const file = e.target.files?.[0]
    if(!file) return
    const reader = new FileReader()
    reader.onload = () => setPhoto(reader.result)
    reader.readAsDataURL(file)
  }
 
  function addOrUpdateProject(e){
    e.preventDefault()
    const trimmedTitle = form.title.trim()
    if(!trimmedTitle) return alert('Give your project a title')
    if(editingIndex===-1){
      setProjects(prev=>[{...form,id:Date.now().toString()},...prev])
    } else {
      setProjects(prev => prev.map((p,i)=> i===editingIndex ? {...p,...form} : p))
      setEditingIndex(-1)
    }
    setForm({title:'',desc:'',link:''})
  }

  function editProject(i){
    setForm(projects[i])
    setEditingIndex(i)
    window.scrollTo({top:0,behavior:'smooth'})
  }
  function deleteProject(i){
    if(!confirm('Delete  projectthis?')) return
    setProjects(prev => prev.filter((_,idx)=>idx!==i))
  }

  function handleMessage(e){
    e.preventDefault()
    const name = e.target.name.value.trim()
    const email = e.target.email.value.trim()
    const text = e.target.message.value.trim()
    if(!name||!text) return alert('please fill name and message')
    setMessages(prev => [{id:Date.now().toString(),name,email,text,at:new Date().toISOString()},...prev])
    e.target.reset()
    alert('Message saved locally — thank you!')
  }

  return (
    <div className={theme==='dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left column - Profile */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                  {photo ? <img src={photo} alt="profile" className="w-full h-full object-cover"/> : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">No Photo</div>
                  )}
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold">{profile.name}</h2>
                  <div className="text-sm text-gray-500 dark:text-gray-300">{profile.title}</div>
                </div>
                <button onClick={()=>setTheme(t=> t==='light'?'dark':'light')} className="text-sm px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700">{theme==='light'?'Dark':'Light'}</button>
              </div>

              <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">{profile.bio}</p>

              <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                <div>{profile.email}</div>
                <label className="text-xs cursor-pointer">
                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
                  <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">Upload</span>
                </label>
              </div>

              <hr className="my-4 border-dashed" />

              <div className="space-y-2">
                <label className="block text-xs text-gray-400">Name</label>
                <input value={profile.name} onChange={e=>setProfile(p=>({...p,name:e.target.value}))} className="w-full rounded px-3 py-2 bg-gray-50 dark:bg-gray-900 text-sm" />
                <label className="block text-xs text-gray-400 mt-2">Title</label>
                <input value={profile.title} onChange={e=>setProfile(p=>({...p,title:e.target.value}))} className="w-full rounded px-3 py-2 bg-gray-50 dark:bg-gray-900 text-sm" />
                <label className="block text-xs text-gray-400 mt-2">Bio</label>
                <textarea value={profile.bio} onChange={e=>setProfile(p=>({...p,bio:e.target.value}))} className="w-full rounded px-3 py-2 bg-gray-50 dark:bg-gray-900 text-sm" rows={3} />
                <label className="block text-xs text-gray-400 mt-2">Email</label>
                <input value={profile.email} onChange={e=>setProfile(p=>({...p,email:e.target.value}))} className="w-full rounded px-3 py-2 bg-gray-50 dark:bg-gray-900 text-sm" />
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow space-y-3">
              <h3 className="font-bold">Contact Messages</h3>
              <div className="space-y-2 max-h-48 overflow-auto">
                {messages.length===0 && <div className="text-sm text-gray-400">No messages yet</div>}
                {messages.map(m=> (
                  <div key={m.id} className="text-sm bg-gray-50 dark:bg-gray-900 p-3 rounded">
                    <div className="font-semibold">{m.name} <span className="text-xs text-gray-400">{m.email}</span></div>
                    <div className="text-xs text-gray-300">{new Date(m.at).toLocaleString()}</div>
                    <div className="mt-1">{m.text}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Middle column - Projects and editor */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow">
              <h3 className="font-bold text-lg">Projects</h3>
              <form onSubmit={addOrUpdateProject} className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                <input placeholder="Title" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} className="col-span-1 md:col-span-1 rounded px-3 py-2 bg-gray-50 dark:bg-gray-900" />
                <input placeholder="Link (optional)" value={form.link} onChange={e=>setForm(f=>({...f,link:e.target.value}))} className="col-span-1 md:col-span-1 rounded px-3 py-2 bg-gray-50 dark:bg-gray-900" />
                <input placeholder="Short description" value={form.desc} onChange={e=>setForm(f=>({...f,desc:e.target.value}))} className="col-span-1 md:col-span-1 rounded px-3 py-2 bg-gray-50 dark:bg-gray-900" />
                <div className="md:col-span-3 flex gap-2 mt-2">
                  <button className="px-4 py-2 bg-teal-600 text-white rounded">{editingIndex===-1? 'Add Project' : 'Save'}</button>
                  {editingIndex!==-1 && <button type="button" onClick={()=>{setEditingIndex(-1); setForm({title:'',desc:'',link:''})}} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded">Cancel</button>}
                </div>
              </form>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.length===0 && <div className="text-sm text-gray-400">No projects yet — add one using the form above.</div>}
                {projects.map((p,i)=> (
                  <div key={p.id} className="p-4 rounded border border-dashed border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold">{p.title}</div>
                        <div className="text-sm text-gray-500 mt-1">{p.desc}</div>
                        {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-xs text-teal-600 dark:text-teal-300">Open link</a>}
                      </div>
                      <div className="flex flex-col gap-2">
                        <button onClick={()=>editProject(i)} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">Edit</button>
                        <button onClick={()=>deleteProject(i)} className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow">
              <h3 className="font-bold">Contact Form</h3>
              <form onSubmit={handleMessage} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                <input name="name" placeholder="Your name" className="rounded px-3 py-2 bg-gray-50 dark:bg-gray-900" />
                <input name="email" placeholder="Email (optional)" className="rounded px-3 py-2 bg-gray-50 dark:bg-gray-900" />
                <textarea name="message" placeholder="Message" className="md:col-span-2 rounded px-3 py-2 bg-gray-50 dark:bg-gray-900" rows={4}></textarea>
                <div className="md:col-span-2">
                  <button className="px-4 py-2 bg-teal-600 text-white rounded">Send Message</button>
                </div>
              </form>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow">
              <h3 className="font-bold">Preview — Public Page</h3>
              <div className="mt-4 border rounded p-4 bg-gray-50 dark:bg-gray-900">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded overflow-hidden bg-gray-200 dark:bg-gray-700">
                    {photo ? <img src={photo} alt="preview" className="w-full h-full object-cover"/> : <div className="flex items-center justify-center text-gray-400">No</div>}
                  </div>
                  <div>
                    <div className="font-semibold text-lg">{profile.name}</div>
                    <div className="text-sm text-gray-500">{profile.title}</div>
                  </div>
                </div>

                <p className="mt-3 text-sm text-gray-600">{profile.bio}</p>

                <div className="mt-4">
                  <div className="text-sm font-semibold">Projects</div>
                  <div className="mt-2 space-y-2">
                    {projects.length===0 && <div className="text-sm text-gray-400">No projects to show</div>}
                    {projects.map(p=> (
                      <div key={p.id} className="text-sm bg-white dark:bg-gray-800 p-2 rounded shadow-sm">{p.title} — <span className="text-xs text-gray-400">{p.desc}</span></div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 text-xs text-gray-500">Email: {profile.email}</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
