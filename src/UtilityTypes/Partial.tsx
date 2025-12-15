//partial makes every property as optional, if i am not give any values, they wont show any error

type CardOption = {
    title : string;
    description : string;
    border? : boolean;
}

type CardProps = Partial<CardOption>;

export default function Card(props : CardProps){
    return(
        <div style = {{ border : props.border ? "1px solid black" : "none"}}>
            <h2>Title : {props.title ?? "No Title"}</h2>
            <p>Description : {props.description ?? "No Description"}</p>
        </div>
    )

}