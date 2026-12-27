
import './Sidebar.css'

function Sidebar(props){

    function chooseBody(event){
        const p = event.currentTarget.querySelector("p")
        props.setBody(prevBody => p.textContent)
    }

    return (
        <aside>
            <h1 className='sidebar-header'>Language Builder</h1>
            <img src='../public/Language Builder Logo no text.png'></img>
            
            <div>
                <div className='sidebar-option' onClick={(event) => chooseBody(event)}>
                    <i className="fa-solid fa-house"></i>
                    <p>Dashboard</p>
                </div>
                <div className='sidebar-option' onClick={(event) => chooseBody(event)}>
                    <i className="fa-solid fa-wave-square"></i>
                    <p>Phoneme Library</p>
                </div>
                <div className='sidebar-option' onClick={(event) => chooseBody(event)}>
                    <i className="fa-solid fa-pen-nib"></i>
                    <p>Language Library</p>
                </div>
                <div className='sidebar-option' onClick={(event) => chooseBody(event)}>
                    <i className="fa-solid fa-lightbulb"></i>
                    <p>Word Generator</p>
                </div>
                <div className='sidebar-option' onClick={(event) => chooseBody(event)}>
                    <i className="fa-solid fa-book"></i>
                    <p>Dictionary</p>
                </div>
            </div>
            
        </aside>
    )

}


export default Sidebar