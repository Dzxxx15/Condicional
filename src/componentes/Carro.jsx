import Button from "./evento/Button"

function Carro(){
    function primeiroCarro(){
        console.log(`I30`)
    }
    return(
        <>
            <p>Clique para ver o nome do Carro</p>
            <Button event ={primeiroCarro} text="Carro"/>
        </>
    )
}

export default Carro