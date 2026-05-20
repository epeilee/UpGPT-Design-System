// Answer.jsx — UpGPT answer block with references + images
const Answer = ({ q, onOpenDrawer }) => (
  <div style={ansStyles.wrap}>
    <div style={ansStyles.q}>{q}</div>

    <div style={ansStyles.refs} onClick={onOpenDrawer}>
      <span style={ansStyles.refsLabel}>
        <span className="material-icons-outlined" style={{fontSize:18,color:'#555'}}>format_quote</span>
        References
      </span>
      {[1,2,3,4].map(i=>(
        <div key={i} style={ansStyles.refChip}>
          <span style={ansStyles.refNum}>{i}</span>
          <span style={ansStyles.refTitle}>apple.com · iPhone 16 specs</span>
        </div>
      ))}
      <span style={ansStyles.more}>+3</span>
    </div>

    <h4 style={{fontSize:18,fontWeight:700,color:'#000',margin:'16px 0 8px',letterSpacing:'.5px'}}>Answer</h4>
    <p style={ansStyles.p}>
      The iPhone 16 lineup includes four models — iPhone 16, iPhone 16 Plus, iPhone 16 Pro and iPhone 16 Pro Max.
      All four models ship with Apple Intelligence enabled and a new Camera Control button on the right side.
    </p>
    <p style={ansStyles.p}>
      <b>Pricing (USD):</b>
    </p>
    <ul style={ansStyles.ul}>
      <li>iPhone 16 — from $799</li>
      <li>iPhone 16 Plus — from $899</li>
      <li>iPhone 16 Pro — from $999</li>
      <li>iPhone 16 Pro Max — from $1,199</li>
    </ul>

    <div style={ansStyles.imgsHeader}>
      <span>Related Images</span>
      <span style={{fontSize:12,color:'#04608B',cursor:'pointer'}}>Search images by image →</span>
    </div>
    <div style={ansStyles.imgs}>
      {imgs.map((src,i)=>(<div key={i} style={{...ansStyles.img, background:src}}></div>))}
    </div>

    <div style={ansStyles.actions}>
      <Act icon="thumb_up_off_alt"/>
      <Act icon="thumb_down_off_alt"/>
      <Act icon="content_copy"/>
      <Act icon="share"/>
      <Act icon="refresh"/>
    </div>
  </div>
);

const Act = ({icon})=>(
  <button style={{width:32,height:32,borderRadius:4,border:'none',background:'transparent',display:'grid',placeItems:'center',cursor:'pointer',color:'#666'}}>
    <span className="material-icons-outlined" style={{fontSize:18}}>{icon}</span>
  </button>
);

const imgs = [
  'linear-gradient(135deg,#E9F3F8,#14C6DE)',
  'linear-gradient(135deg,#F4F4F4,#888)',
  'linear-gradient(135deg,#FFF7DF,#D6B700)',
  'linear-gradient(135deg,#DEC5F6,#8933BB)',
  'linear-gradient(135deg,#D6F7FF,#04608B)'
];

const ansStyles = {
  wrap:{maxWidth:800,margin:'0 auto',padding:'32px 24px'},
  q:{fontSize:28,fontWeight:700,color:'#000',letterSpacing:'.5px',lineHeight:1.3,marginBottom:20},
  refs:{display:'flex',gap:8,alignItems:'center',padding:'12px',background:'#fff',border:'1px solid #E8E8E8',borderRadius:8,cursor:'pointer',flexWrap:'wrap'},
  refsLabel:{display:'flex',alignItems:'center',gap:4,fontSize:13,fontWeight:600,color:'#222',marginRight:8,letterSpacing:'.5px'},
  refChip:{display:'flex',alignItems:'center',gap:6,padding:'4px 8px',background:'#F4F4F4',borderRadius:36,fontSize:12,color:'#444',letterSpacing:'.5px'},
  refNum:{width:18,height:18,borderRadius:'50%',background:'#14C6DE',color:'#fff',fontSize:10,fontWeight:700,display:'grid',placeItems:'center',fontFamily:'Roboto'},
  refTitle:{maxWidth:140,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'},
  more:{fontSize:12,fontWeight:600,color:'#04608B',letterSpacing:'.5px'},
  p:{fontSize:16,color:'#222',lineHeight:1.6,letterSpacing:'.5px',margin:'0 0 12px'},
  ul:{margin:'0 0 16px',paddingLeft:24,fontSize:14,color:'#222',lineHeight:1.7,letterSpacing:'.3px'},
  imgsHeader:{display:'flex',justifyContent:'space-between',alignItems:'center',margin:'20px 0 10px',fontSize:14,fontWeight:600,color:'#222',letterSpacing:'.5px'},
  imgs:{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:8},
  img:{aspectRatio:'1/1',borderRadius:6,border:'1px solid #E8E8E8'},
  actions:{display:'flex',gap:4,marginTop:20,paddingTop:16,borderTop:'1px solid #E8E8E8'}
};

window.Answer = Answer;
