import { GenericFunction } from "./GenericFunction";

export default function GenericFunc(){
    const GenericValue = GenericFunction("Nasrin", 24);

    return(
        <div>
            <p>
                Name : {GenericValue[0]};
                Age : {GenericValue[1]};
            </p>
        </div>
    )

}