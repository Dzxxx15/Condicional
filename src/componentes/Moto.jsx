import Button from "./evento/Button"

function Moto(){
    function primeiraMoto(){
        console.log(`Tiger sport`)
    }
    return(
        <>
            <p>Clique para ver o nome da moto</p>
            <Button event ={primeiraMoto} text="Moto"/>
        </>
    )
}

export default Moto