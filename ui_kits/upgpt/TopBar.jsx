// TopBar.jsx — thread title header
const TopBar = ({ title, onOpenDrawer }) => (
  <div style={tbStyles.root}>
    <div style={tbStyles.crumb}>
      <span className="material-icons-outlined" style={{fontSize:18,color:'#888'}}>menu_book</span>
      <span style={{color:'#666',fontSize:13,letterSpacing:'.5px'}}>Library</span>
      <span className="material-icons-outlined" style={{fontSize:16,color:'#999'}}>chevron_right</span>
      <span style={{color:'#222',fontSize:14,fontWeight:600,letterSpacing:'.5px'}}>{title}</span>
    </div>
    <div style={{display:'flex',gap:4}}>
      <button style={tbStyles.ibtn} onClick={onOpenDrawer} title="References"><span className="material-icons-outlined" style={{fontSize:20,color:'#555'}}>format_quote</span></button>
      <button style={tbStyles.ibtn} title="Share"><span className="material-icons-outlined" style={{fontSize:20,color:'#555'}}>share</span></button>
      <button style={tbStyles.ibtn} title="More"><span className="material-icons-outlined" style={{fontSize:20,color:'#555'}}>more_horiz</span></button>
    </div>
  </div>
);

const tbStyles = {
  root:{height:56,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 20px',borderBottom:'1px solid #E8E8E8',background:'#FCFBF7',flexShrink:0},
  crumb:{display:'flex',alignItems:'center',gap:8,minWidth:0},
  ibtn:{width:32,height:32,border:'none',background:'transparent',borderRadius:4,display:'grid',placeItems:'center',cursor:'pointer'}
};

window.TopBar = TopBar;
