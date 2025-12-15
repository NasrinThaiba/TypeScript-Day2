
type CardExclude = string | number | boolean;

type WithoutString = Exclude<CardExclude, string>;

type CardProps = {
  value: WithoutString; 
  border?: boolean;
  title?: string;
  description?: WithoutString;
};

export default function Exclude(props: CardProps) {
  return (
    <div style={{ border: props.border ? "1px solid black" : "none", padding: "10px" }}>
      <h2>Title: {props.title ?? "No Title"}</h2>
      <p>Description: {props.description ?? "No Description"}</p>
      <p>Value: {props.value.toString()}</p>
    </div>
  );

}