//Record create a object with key value pair

type CardProps = Record<string, string>;

export default function Record(props : CardProps){
    return(
        <div>
            <h2>Object using Record</h2>
            {Object.entries(props).map(([key, value]) => (
            <p key={key}>
             {key}: {value}
            </p>
      ))}
        </div>
    )

}