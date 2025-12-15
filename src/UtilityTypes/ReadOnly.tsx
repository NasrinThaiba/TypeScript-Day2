type Person = {
    title : string;
    description : string;
}

export const personData :  Readonly<Person> = {
    title : "sample",
    description : "readOnly",
};

type CardProps = Readonly<Person> & {
  border?: boolean;
};

export default function CardReadonly(props: CardProps) {
  return (
    <div
      style={{
        border: props.border ? "2px solid black" : "none" }}>
      <h2>{props.title}</h2>
      <p>{props.description}</p>
      <p>Border: {props.border ? "Yes" : "No"}</p>
    </div>
  );
}
