
// Styling
import './index.css'

function Body( {body: BodyComponent, width: width } ){

    return (
        <main style={{ height: '210px', left: width }}>
            {BodyComponent && <BodyComponent />}
        </main>
    )

}


export default Body