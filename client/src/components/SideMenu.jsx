
import './SideMenu.css'
import SideMenuLink from './SideMenuLink'

function SideMenu(){

    return (
        <aside className='sidemenu'>
            <img alt='Language Builder Logo' src='../public/Language Builder Logo.png'></img>

            <div className='sideMenuLinks'>
                <SideMenuLink icon={1} text="Dashboard"/>
                <SideMenuLink icon={2} text="Phoneme Library"/>
                <SideMenuLink icon={3} text="Language Library"/>
                <SideMenuLink icon={4} text="Word Generator"/>
                <SideMenuLink icon={5} text="Dictionary"/>
            </div>
        </aside>
    )
}

export default SideMenu