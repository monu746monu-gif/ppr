import { useState } from 'react'
import Hero from './Hero'
import Second from './Second'
import Third from './Third'
import SectionDivider from './Sectiondivider'
import Fourth from './Fourth'
import Six from './Six'
import Seven from './Seven'
import Ten from './Ten'
import Eight from './Eight'
import Nine from './Nine'
import './index.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Hero />
      <SectionDivider />
   <Second />
   <SectionDivider />
   <Third />
   <SectionDivider />
   <Fourth />
   <SectionDivider />
   <Six />
   <SectionDivider />
   <Ten/>
   <SectionDivider/>
   <Eight/>
   <SectionDivider/>
   <Nine/>
   <SectionDivider/>
   <Seven/>
   <SectionDivider/>
           
                  
    </>
  )
}

export default App
