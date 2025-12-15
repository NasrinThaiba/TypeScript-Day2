type ApiProps<T> = {
    status : "success" | "failure";
    data : T
}

type User = {
    name : string;
    age : number;
}

export default function GenericValue({status, data} : ApiProps<User>){
    return(
        <div>
            <p>Status : {status}</p>
            <ul>API Data 
            <li>Name : {data.name}</li> 
            <li>Age : {data.age}</li> 
             </ul>
        </div>
    )
}