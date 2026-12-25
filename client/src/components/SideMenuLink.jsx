
import './SideMenuLink.css'

function SideMenuLink(props){

    let i

    switch (props.icon){
        case 1:
            i = <i class="fa-solid fa-house"></i>
            break
        case 2:
            i = <i class="fa-solid fa-wave-square"></i>
            break
        case 3:
            i = <i class="fa-solid fa-pen-nib"></i>
            break
        case 4:
            i = <i class="fa-solid fa-lightbulb"></i>
            break
        case 5:
            i = <i class="fa-solid fa-book"></i>
            break
    }

    return(
        <>
            <a href={"/" + props.text}>
                {i}
                <p>{props.text}</p>
            </a>
        </>
    )
}


export default SideMenuLink