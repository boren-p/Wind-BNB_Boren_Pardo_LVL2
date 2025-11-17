import React, { useState } from 'react';
import Header from './comps/Header';
import Grid from './comps/Grid';
import Modal from './comps/Modal';
import {OpenCloseModal} from './context/OpenCloseModal';
import { FilterProvider } from './context/Filters';





const App = () => {
  let [modal, setModal] = useState()


  return (
    <FilterProvider>
    <OpenCloseModal.Provider value={{modal, setModal}}>
    <div className='flex flex-col items-center justify-center'>
    <Modal/>
    <div className='relative w-115 h-screen md:w-190 lg:w-300'>
      <Header/>
      <Grid/>
    </div>
    </div>
    </OpenCloseModal.Provider>
    </FilterProvider>
  );
}

export default App;
