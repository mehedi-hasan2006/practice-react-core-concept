export default function ShowQuotes({ ms }) {
  const { quote, author } = ms;

  return (
    <div className="device">
      <p> Quotes: {quote} </p>
      <p> Author: {author} </p>
    </div>
  );
}
