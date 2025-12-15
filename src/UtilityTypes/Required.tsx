//Required removes optional marks, must enter the values for given property

type CardRequired = {
    title : string;
    description : string;
    border? : boolean;
}

type CardProps = Required<CardRequired>;

export default function Required(props : CardProps){
    return(
        <div style = {{ border : props.border ? "1px solid black" : "none"}}>
            <h2>Title : {props.title ?? "No Title"}</h2>
            <p>Description : {props.description ?? "No Description"}</p>
        </div>
    )

}