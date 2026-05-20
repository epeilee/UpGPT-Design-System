// Composer.jsx — UpGPT composer card
const Composer = ({ big, onSend }) => {
  const [v, setV] = React.useState('');
  const [agent, setAgent] = React.useState('RFP Agent');
  const [kb, setKb] = React.useState('Company Info');
  const submit = () => { if(v.trim()){ onSend(v.trim()); setV(''); } };
  return (
    <div style={{...cmpStyles.card, padding: big?20:16}}>
      <textarea
        value={v}
        onChange={e=>setV(e.target.value)}
        onKeyDown={e=>{ if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); submit(); } }}
        placeholder="Ask UpGPT anything..."
        style={{...cmpStyles.ta, minHeight: big?72:40}}/>
      <div style={cmpStyles.bar}>
        <div style={cmpStyles.pickers}>
          <Picker icon="auto_awesome" label={agent} options={['RFP Agent','JIRA Agent','GPT 4o','GPT 4o mini']} onChange={setAgent}/>
          <Picker icon="menu_book" label={kb} options={['Company Info','Dynamics 365','Mobile','Policy']} onChange={setKb}/>
        </div>
        <div style={{display:'flex',gap:6,alignItems:'center'}}>
          <button style={cmpStyles.iconBtn} title="Attach"><span className="material-icons-outlined" style={{fontSize:20,color:'#666'}}>attach_file</span></button>
          <button onClick={submit} style={cmpStyles.send} title="Send">
            <span className="material-icons-outlined" style={{fontSize:20,color:'#fff'}}>arrow_upward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const Picker = ({icon,label,options,onChange}) => {
  const [open,setOpen] = React.useState(false);
  return (
    <div style={{position:'relative'}}>
      <button onClick={()=>setOpen(o=>!o)} style={cmpStyles.pickerBtn}>
        <span className="material-icons-outlined" style={{fontSize:16,color:'#14C6DE'}}>{icon}</span>
        <span>{label}</span>
        <span className="material-icons-outlined" style={{fontSize:14,color:'#666'}}>expand_more</span>
      </button>
      {open && (
        <div style={cmpStyles.dropdown}>
          {options.map(o=>(
            <div key={o} onClick={()=>{onChange(o);setOpen(false);}} style={cmpStyles.dropdownItem}>
              <span style={cmpStyles.dropdownDot}>{o[0]}</span>{o}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const cmpStyles = {
  card:{background:'#fff',border:'1px solid #E8E8E8',borderRadius:12,boxShadow:'0 2px 8px 0 rgba(0,0,0,0.06)'},
  ta:{width:'100%',border:'none',outline:'none',resize:'none',fontSize:16,color:'#222',background:'transparent',letterSpacing:'.5px',lineHeight:1.6},
  bar:{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:10},
  pickers:{display:'flex',gap:8},
  pickerBtn:{height:32,padding:'0 10px',borderRadius:36,background:'#F4F4F4',border:'1px solid #E8E8E8',display:'flex',alignItems:'center',gap:6,fontSize:14,color:'#444',cursor:'pointer',letterSpacing:'.5px'},
  dropdown:{position:'absolute',top:36,left:0,minWidth:215,background:'#fff',border:'1px solid #E8E8E8',borderRadius:8,boxShadow:'0 4px 10px 0 rgba(0,0,0,0.18)',zIndex:10,padding:4},
  dropdownItem:{display:'flex',alignItems:'center',gap:8,padding:'8px 10px',borderRadius:4,cursor:'pointer',fontSize:14,color:'#222',letterSpacing:'.3px'},
  dropdownDot:{width:24,height:24,borderRadius:'50%',background:'#E9F3F8',color:'#14C6DE',display:'grid',placeItems:'center',fontWeight:700,fontSize:12},
  iconBtn:{width:32,height:32,borderRadius:'50%',border:'none',background:'transparent',display:'grid',placeItems:'center',cursor:'pointer'},
  send:{width:36,height:36,borderRadius:'50%',border:'none',background:'#14C6DE',display:'grid',placeItems:'center',cursor:'pointer'}
};

window.Composer = Composer;
