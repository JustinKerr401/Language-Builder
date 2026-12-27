
import React, { useContext } from 'react'
import { BodyContext } from '../App'

function Dashboard(){

    return (
        <>
        <h1>This is the {useContext(BodyContext)}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati laudantium officia doloribus totam dolores, porro nostrum nisi expedita minima a, dolore neque vero corrupti voluptates mollitia, perspiciatis veniam exercitationem. Culpa reprehenderit voluptatem repudiandae odit officiis sapiente quod omnis harum amet deserunt. Voluptas enim exercitationem, blanditiis facere quo maiores veritatis natus? Accusamus, aperiam quas magni architecto blanditiis nobis rem. Aspernatur ducimus in at doloremque fugit hic repellendus nobis quasi, quia alias saepe ipsum id ut voluptatibus ea culpa minus voluptas enim. Id quisquam magnam quaerat ex hic blanditiis in! Dolore nobis dolorem est veniam officia consequuntur molestiae labore, architecto at officiis.</p>
        </>
    )
    
}

export default Dashboard