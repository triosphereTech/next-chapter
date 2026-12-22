import FAQ from '@/components/common/FAQ'
import Cta from '@/components/home/cta'
import Hero from '@/components/home/hero'
import Hero2 from '@/components/home/Hero2'
import Intro from '@/components/home/intro'
import Services from '@/components/home/services'
import StripeSection from '@/components/home/stripe'
import Testimonial from '@/components/home/Testimonial'
import WhyChooseUs from '@/components/home/whychooseus'
import React from 'react'
import { BluginFaq } from "@blugin/next"; // or "@blugin/react"
import { BluginLatestPosts } from "@blugin/embed/next";
import BluginWidget2 from '@/components/home/BluginWidget2'

const page = () => {
  return (
    <>
    <div className='pt-10'>
    <Hero/>
    <Intro/>
    <Services/>
    <StripeSection/>
    <WhyChooseUs/>
    <Testimonial/>
    <Cta/>
    <BluginWidget2 />
    {/* <FAQ/> */}
    <BluginFaq slug="home-page" />
    <BluginLatestPosts limit={3} title="From our blog" viewAllLabel="View all posts" />
    </div>
    </>
  )
}

export default page
