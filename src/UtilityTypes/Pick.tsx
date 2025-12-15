//Pick take only which we mentioned that should includes optionals

type CardPick = {
    title : string;
    description : string;
    border? : boolean; //optional
}

type CardProps = Pick<CardPick, "description" | "border">;

export default function Pick(props : CardProps){
    return(
        <div>
        <div style = {{ border : props.border ? "1px solid black" : "none"}}>
            {/* <h2>Title : {props.title ?? "No Title"}</h2> */}
            <p>Description : {props.description ?? "No Description"}</p>
        </div>
        </div>
    )

}