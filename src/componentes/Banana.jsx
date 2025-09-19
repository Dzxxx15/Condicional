import Button from "./evento/Button"

function Banana(){
    function primeiraBanana(){
        console.log(`Bananinha safado`)
    }
    return(
        <>
            <p>Clique para ver a Banana</p>
            <Button event ={primeiraBanana} text="Banana"/>
        </>
    )
}

export default Banana