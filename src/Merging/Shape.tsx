import "../App.css"

interface Rectangle {
    height : number;
    breadth : number;
}

interface Color extends Rectangle {
    color : string;
}

export default function Shape({height, breadth, color} : Color) {
   return (
    <div className="card shape-box">
         <h2>Rectangle Details</h2>
        <div>
            Area of Rectangle =<span className="highlight">{ height * breadth }</span> 
        </div>
        <p> Color of rectangle =<span className="highlight">{color}</span></p>
    </div>
   )
}