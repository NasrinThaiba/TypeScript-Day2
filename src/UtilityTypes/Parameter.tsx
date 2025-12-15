
function renderCard(data: {
  value: number;
  title: string;
  description: string;
  border: boolean;
}) {
  console.log("Rendering card:", data);
}

type CardProps = Parameters<typeof renderCard>[0];

export default function CardParameters(props: CardProps) {
  return (
    <div
      style={{
        border: props.border ? "2px solid black" : "none"}}>
      <h2>Title: {props.title}</h2>
      <p>Description: {props.description}</p>
      <p>Value: {props.value}</p>
      <p>Border: {props.border ? "Yes" : "No"}</p>
    </div>
  );
}
