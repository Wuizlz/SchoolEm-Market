export default function ItemCard({ item }) {
  return (
    <div className="item-card">
      <div className="image-wrapper">
        <img src={item.imageUrl} alt={item.title}></img>
      </div>

      <p className="price">${item.price} </p>
      <h3 className="title">{item.title}</h3>
    </div>
  );
}
