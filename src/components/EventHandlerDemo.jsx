import React from 'react'

const EventHandlerDemo = () => {

  const copyHandler=(text)=> {
    navigator.clipboard.writeText(text)
    alert("Copied to clipboard");
  }


  return (
    <div>
      <p onCopy={copyHandler}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium
        voluptatibus libero, eius odit modi doloremque quos magni tempora. Debitis
        laborum exercitationem perferendis. Veritatis fuga, quod quasi accusamus
        eveniet voluptates suscipit.
      </p>
      <button onClick={copyHandler}>
        Copy Text
      </button>
    </div>
  )
}

export default EventHandlerDemo