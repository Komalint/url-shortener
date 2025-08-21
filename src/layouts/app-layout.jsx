import Footer from '@/components/Footer';
import Header from '@/components/Header';
import React from 'react'
import { Outlet } from 'react-router-dom';

const AppLayout = () => {
  return (
    <div>
      <main className=' min-h-screen container px-4 md:ml-4'>
       
        <Header/>
        
        <Outlet/>
      </main>
      <div className=" p-10 text-center  mt-10">
        <Footer/>  
      </div>

      
    </div>
  )
}

export default AppLayout;
