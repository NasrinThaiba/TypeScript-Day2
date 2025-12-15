
function createCardData() {
  return {
    value: 42,                
    title: "Default Card",     
    description: "This is a card", 
    border: true               
  };
}

type CardProps = ReturnType<typeof createCardData>;

export default function CardReturnType(props: CardProps) {
  return (
    <div
      style={{
        border: props.border ? "2px solid black" : "none",}}>
      <h2>Title: {props.title}</h2>
      <p>Description: {props.description}</p>
      <p>Value: {props.value}</p>
      <p>Border: {props.border ? "Yes" : "No"}</p>
    </div>
  );
}
