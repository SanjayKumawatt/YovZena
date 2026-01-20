import React from 'react'
import Hero from '../Component/Hero'
import InfoSections from '../Component/InfoSections'
import Services from '../Component/Services'
import TechStack from '../Component/TechStack'
import WorkAndInsights from '../Component/WorkAndInsights'
import Pricing from '../Component/Pricing'
import Faq from '../Component/FAQ'

const Home = () => {
  return (
    <div>
        <Hero/>
        <InfoSections/>
        <Services/>
        <TechStack/>
        <WorkAndInsights/>
        <Pricing/>
        <Faq/>
    </div>
  )
}

export default Home