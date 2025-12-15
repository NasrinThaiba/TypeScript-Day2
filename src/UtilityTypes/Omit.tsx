//Omit removes the property which we mention to remove

type CardOmit = {
    title : string;
    description : string;
    border? : boolean; //optional
}

type CardProps = Omit<CardOmit, "description">;

export default function Omit(props : CardProps){
    return(
        <div style = {{ border : props.border ? "1px solid black" : "none"}}>
            <h2>Title : {props.title ?? "No Title"}</h2>
            {/* <p>Description : {props.description ?? "No Description"}</p> */}
        </div>
    )

}