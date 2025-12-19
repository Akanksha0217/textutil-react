import React from 'react'

function Alter(props) {
  return (
    
     props.alter && <div className={`alert alert-${props.alter.type} alert-dismissible fade show `} role="alert">
       <strong>{props.alter.type}</strong>:{props.alter.meg}
 
   </div>
  )
}

export default Alter
