// Sidebar.jsx — UpGPT left navigation (240px)
const Sidebar = ({ threads, activeId, onNew, onSelect }) => (
  <aside style={sbStyles.root}>
    <div style={sbStyles.header}>
      <span className="material-icons-outlined" style={{color:'#888',fontSize:28,cursor:'pointer'}}>menu</span>
      <img src="../../assets/upgpt-logo.svg" alt="UpGPT" style={{height:22}}/>
    </div>
    <div style={sbStyles.body}>
      <button onClick={onNew} style={sbStyles.newBtn}>
        <span className="material-icons-outlined" style={{fontSize:20,color:'#14C6DE'}}>add</span>
        New Thread
      </button>
      <div style={sbStyles.listHeader}>
        <span className="material-icons-outlined" style={{fontSize:18,color:'#555'}}>menu_book</span>
        <span>Library</span>
      </div>
      <div style={sbStyles.list}>
        {threads.map(t => (
          <div key={t.id} onClick={() => onSelect(t.id)}
            style={{...sbStyles.thread, ...(t.id===activeId ? sbStyles.threadActive : {})}}>
            <span style={sbStyles.threadDot(t.id===activeId)}></span>
            <span style={sbStyles.threadTitle}>{t.title}</span>
          </div>
        ))}
      </div>
    </div>
    <div style={sbStyles.profile}>
      <div style={sbStyles.avatar}>JL</div>
      <div>
        <div style={{fontSize:13,fontWeight:600,color:'#222',letterSpacing:'.5px'}}>Jane Lin</div>
        <div style={{fontSize:11,color:'#666',letterSpacing:'.5px'}}>jane@upgpt.co</div>
      </div>
    </div>
  </aside>
);

const sbStyles = {
  root:{width:240,height:'100vh',background:'#F3F3EE',display:'flex',flexDirection:'column',borderRight:'1px solid #E8E8E8',flexShrink:0},
  header:{height:60,display:'flex',alignItems:'center',gap:16,padding:'0 12px',flexShrink:0},
  body:{flex:1,padding:'24px 16px',display:'flex',flexDirection:'column',gap:24,overflow:'hidden'},
  newBtn:{height:40,border:'1px solid #14C6DE',background:'#fff',color:'#14C6DE',borderRadius:4,fontWeight:700,fontSize:16,letterSpacing:'.5px',display:'flex',alignItems:'center',gap:8,justifyContent:'center',cursor:'pointer',padding:'8px 16px'},
  listHeader:{display:'flex',alignItems:'center',gap:6,fontSize:14,fontWeight:600,color:'#555',padding:'0 8px',letterSpacing:'.5px'},
  list:{display:'flex',flexDirection:'column',gap:2,overflowY:'auto',flex:1},
  thread:{padding:'8px 12px',borderRadius:4,display:'flex',alignItems:'center',gap:8,cursor:'pointer',minHeight:36},
  threadActive:{background:'#D6F7FF'},
  threadTitle:{fontSize:14,color:'#222',letterSpacing:'.5px',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',flex:1},
  threadDot:(a)=>({width:6,height:6,borderRadius:'50%',background:a?'#14C6DE':'transparent',flexShrink:0}),
  profile:{height:60,padding:'0 16px',display:'flex',alignItems:'center',gap:10,borderTop:'1px solid #E8E8E8',flexShrink:0},
  avatar:{width:32,height:32,borderRadius:'50%',background:'#14C6DE',color:'#fff',display:'grid',placeItems:'center',fontSize:12,fontWeight:700}
};

window.Sidebar = Sidebar;
