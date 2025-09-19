import Button from "./evento/Button"

function Bike(){
    function primeiraBike(){
        console.log(`Gios`)
    }
    return(
        <>
            <p>Clique para ver o nome da Bike</p>
            <Button event ={primeiraBike} text="Bike"/>
        </>
    )
}

export default Bike 