//Imports format function from date-fns
import { format } from 'date-fns'

//Imports useState from react
import { useState } from 'react'

function App() {

  //Sets current time to newDate function
  const [currentTime, getTime] = useState(new Date())

  //setTimeout calls getTime every second and gets new time from useState
  setTimeout(() => {
    getTime(new Date())
  }, 1000)

  return (
    //creates <div> element with <p> children with formatted time
    <div>
      <p>{format(currentTime, 'MMMM dd, yyyy ')}
      <p>{format(currentTime, 'hh:mm:ss a')}</p></p>
    </div>
  )
}

export default App