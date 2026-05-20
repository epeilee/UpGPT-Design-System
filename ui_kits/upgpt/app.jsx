// app.jsx — UpGPT clickable prototype
const { useState } = React;

const seedThreads = [
  { id:'t1', title:'iPhone 16 的規格及售價' },
  { id:'t2', title:'iPhone 16 的新功能有哪些' },
  { id:'t3', title:'Third thread title more content' },
  { id:'t4', title:'Fourth thread title more content' },
  { id:'t5', title:'Fifth thread title more content' }
];

const App = () => {
  const [threads, setThreads] = useState(seedThreads);
  const [activeId, setActiveId] = useState(null); // null = landing
  const [drawer, setDrawer] = useState(false);

  const active = threads.find(t => t.id === activeId);

  const handleSend = (text) => {
    const id = 't' + Date.now();
    setThreads([{ id, title: text.slice(0,40) }, ...threads]);
    setActiveId(id);
  };

  return (
    <div style={{display:'flex',height:'100vh',background:'#FCFBF7',overflow:'hidden'}}>
      <Sidebar
        threads={threads}
        activeId={activeId}
        onNew={()=>setActiveId(null)}
        onSelect={setActiveId}
      />
      <main style={{flex:1,display:'flex',flexDirection:'column',position:'relative',overflow:'hidden'}}>
        {activeId === null ? (
          <Landing onSend={handleSend}/>
        ) : (
          <Thread thread={active} onOpenDrawer={()=>setDrawer(true)} onSend={handleSend}/>
        )}
        <ReferencesDrawer open={drawer} onClose={()=>setDrawer(false)}/>
      </main>
    </div>
  );
};

const Landing = ({ onSend }) => (
  <div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',padding:'0 24px'}}>
    <div style={{width:'100%',maxWidth:800}}>
      <h1 style={{textAlign:'center',fontSize:28,fontWeight:700,color:'#04608B',letterSpacing:'.5px',marginBottom:24}}>What can I help you with?</h1>
      <Composer big onSend={onSend}/>
      <div style={{display:'flex',gap:10,marginTop:20,justifyContent:'center',flexWrap:'wrap'}}>
        {['Project SOP','How many days of annual leave do I have left?','How to request sick leave?'].map(s=>(
          <div key={s} style={{padding:'8px 14px',background:'#fff',border:'1px solid #E8E8E8',borderRadius:36,fontSize:13,color:'#444',cursor:'pointer',letterSpacing:'.3px'}}>{s}</div>
        ))}
      </div>
    </div>
  </div>
);

const Thread = ({ thread, onOpenDrawer, onSend }) => (
  <>
    <TopBar title={thread.title} onOpenDrawer={onOpenDrawer}/>
    <div style={{flex:1,overflowY:'auto'}}>
      <Answer q={thread.title} onOpenDrawer={onOpenDrawer}/>
    </div>
    <div style={{padding:'0 24px 20px',maxWidth:800,width:'100%',margin:'0 auto',boxSizing:'border-box'}}>
      <Composer onSend={onSend}/>
    </div>
  </>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
