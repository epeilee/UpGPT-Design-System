// ReferencesDrawer.jsx — right 400px slide-in drawer
const ReferencesDrawer = ({ open, onClose }) => {
  const [tab,setTab] = React.useState('refs');
  if(!open) return null;
  return (
    <div style={drwStyles.root}>
      <div style={drwStyles.header}>
        <span className="material-icons-outlined" style={{fontSize:20,color:'#555',cursor:'pointer'}} onClick={onClose}>chevron_right</span>
        <span style={drwStyles.title}>7 references</span>
        <span className="material-icons-outlined" style={{fontSize:20,color:'#555',cursor:'pointer',marginLeft:'auto'}} onClick={onClose}>close</span>
      </div>
      <div style={drwStyles.tabs}>
        {[['refs','References'],['imgs','Images'],['related','Related']].map(([k,label])=>(
          <div key={k} onClick={()=>setTab(k)}
            style={{...drwStyles.tab, ...(tab===k?drwStyles.tabActive:{})}}>{label}</div>
        ))}
      </div>
      <div style={drwStyles.body}>
        {tab==='refs' && refList.map((r,i)=>(
          <div key={i} style={drwStyles.ref}>
            <div style={drwStyles.refNum}>{i+1}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={drwStyles.refTitle}>{r.title}</div>
              <div style={drwStyles.refMeta}>{r.source} · {r.date}</div>
            </div>
          </div>
        ))}
        {tab==='imgs' && (
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
            {['#14C6DE','#888','#D6B700','#8933BB','#04608B','#ED4242'].map((c,i)=>(
              <div key={i} style={{aspectRatio:'1/1',background:`linear-gradient(135deg, #fff, ${c})`,borderRadius:6,border:'1px solid #E8E8E8'}}></div>
            ))}
          </div>
        )}
        {tab==='related' && (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {['How to compare iPhone 16 vs 15 Pro','Apple Intelligence release notes','Camera Control button — first impressions'].map((t,i)=>(
              <div key={i} style={drwStyles.related}>{t}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const refList = [
  {title:'iPhone 16 — Full Specifications', source:'apple.com', date:'Sep 2024'},
  {title:'iPhone 16 Plus Review', source:'theverge.com', date:'Sep 2024'},
  {title:'Apple Intelligence — What\'s supported', source:'support.apple.com', date:'Oct 2024'},
  {title:'Camera Control: How it works', source:'wired.com', date:'Sep 2024'},
  {title:'iPhone 16 Pro pricing worldwide', source:'macrumors.com', date:'Sep 2024'},
  {title:'A18 chip deep-dive', source:'anandtech.com', date:'Sep 2024'},
  {title:'Trade-in values Q4', source:'apple.com', date:'Oct 2024'},
];

const drwStyles = {
  root:{position:'absolute',top:0,right:0,width:400,height:'100%',background:'#fff',borderLeft:'1px solid #E8E8E8',boxShadow:'-4px 0 10px 0 rgba(0,0,0,0.08)',display:'flex',flexDirection:'column',zIndex:5},
  header:{height:56,display:'flex',alignItems:'center',gap:8,padding:'0 16px',borderBottom:'1px solid #E8E8E8',flexShrink:0},
  title:{fontSize:14,fontWeight:600,color:'#222',letterSpacing:'.5px'},
  tabs:{display:'flex',borderBottom:'1px solid #E8E8E8',flexShrink:0},
  tab:{flex:1,padding:'10px 12px',fontSize:13,fontWeight:500,color:'#666',textAlign:'center',cursor:'pointer',letterSpacing:'.5px',borderBottom:'2px solid transparent'},
  tabActive:{color:'#14C6DE',borderBottomColor:'#14C6DE',fontWeight:600},
  body:{flex:1,overflowY:'auto',padding:16,display:'flex',flexDirection:'column',gap:8},
  ref:{display:'flex',gap:10,padding:10,border:'1px solid #E8E8E8',borderRadius:6,cursor:'pointer',background:'#fff'},
  refNum:{width:22,height:22,borderRadius:'50%',background:'#14C6DE',color:'#fff',fontSize:11,fontWeight:700,display:'grid',placeItems:'center',fontFamily:'Roboto',flexShrink:0},
  refTitle:{fontSize:13,fontWeight:600,color:'#222',letterSpacing:'.5px',lineHeight:1.4,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},
  refMeta:{fontSize:11,color:'#666',letterSpacing:'.5px',marginTop:2},
  related:{padding:10,background:'#F4F4F4',borderRadius:6,fontSize:13,color:'#222',letterSpacing:'.3px',cursor:'pointer'}
};

window.ReferencesDrawer = ReferencesDrawer;
