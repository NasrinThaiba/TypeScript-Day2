import "../App.css"

interface Animal {
    name : string;
}

interface Animal {
    age : number;
    food : string;
}

export default function AnimalInterface({name, age, food} : Animal){
    return (
       <div className="card animal-info">
        <h2>Animal Information</h2>
            <p>Animal Name: <span className="highlight">{name}</span></p>
            <p>Animal Age: <span className="highlight">{age}</span></p>
            <p>Animal Food: <span className="highlight">{food}</span></p>
        </div>
    )
}