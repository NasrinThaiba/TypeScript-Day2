import "../App.css"

type Animal = {
    name : string;
    food : string;
}

type Bear = Animal & {
    honey : boolean;
}

export default function AnimalFood({name, food, honey} : Bear){
    return(
        <div className="card animal-food">
            <h2>Animal Food</h2>
            <h3> 
                {name} eats {food} and drinks honey :
                <span className="highlight"> {honey.toString()} </span>
                 </h3>
        </div>
    )
}