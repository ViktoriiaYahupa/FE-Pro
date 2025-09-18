import React from 'react';



function SidebarNavigation(){
    return (
        <div className='big-light p-4'>
            <ul className="nav flex-column">
                <li className="nav-item">
                    <a className="nav-link active" href="#">Головна</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#">Новини</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#">Контакти</a>
                </li>
            </ul>
        </div>


    )

}
export default SidebarNavigation;