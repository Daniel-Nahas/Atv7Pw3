// src/components/eventos/Button.jsx
Button.jsx 
function Button(props) { 

  return ( 

    <button 

      style={{ 

        background: "linear-gradient(135deg, #ff0000, #cc0000)", 

        color: "white", 

        padding: "12px 25px", 

        borderRadius: "8px", 

        margin: "10px", 

        cursor: "pointer", 

        fontWeight: "bold", 

        fontSize: "16px", 

        border: "2px solid #ffcc00", 

        boxShadow: "0 4px 8px rgba(0,0,0,0.6)", 

        transition: "all 0.3s ease", 

      }} 

      onMouseOver={(e) => (e.target.style.background = "#ff3333")} 

      onMouseOut={(e) => (e.target.style.background = "linear-gradient(135deg, #ff0000, #cc0000)")} 

      onClick={props.event} 

    > 

      🎬 {props.text} 

    </button> 

  ); 

} 

export default Button; 
  