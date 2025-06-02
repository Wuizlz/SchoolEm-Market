import ItemCard from "./ItemCard";

export default function ItemList({items})
{
    return(
        <div className="item-list">
            {items.map((item) => (
                <ItemCard key = {item.id} item = {item} />
            ))}
        </div>
    )
}