//import { useState } from 'react'

import Header from './components/Header';
import SidebarNavigation from "./components/SidebarNavigation";
import MainContainer from "./components/MainContainer";

function App() {
  return (
   <div>
       <Header />
       <div className='d-flex' style={{height: '100vh'}}>
           <div style={{width: '250px'}}>
               <SidebarNavigation />
           </div>
           <div className='flex-grow-1'>
               <MainContainer text='React — це JavaScript-бібліотека для рендерингу інтерфейсів користувача (далі — UI). UI складається з невеликих елементів, як кнопки, текст і зображення. React дозволяє об’єднувати їх у повторно використовувані компоненти з можливістю вкладення. Від вебсайтів до застосунків для телефону — незалежно від платформи все на екрані можна розбити на компоненти.'/>
           </div>
       </div>
   </div>
  )
}

export default App
