import { useState } from "react";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";

export default function App() {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);

  function handleAddItem(item) {
    setItems((prevItems) => {
      const updatedItems = [item, ...prevItems];
      console.log(updatedItems);
      return updatedItems;
    });
    setShowForm(false);
  }
  return (
    <div className="app">
      <div className="post-button-wrapper">
        <button
          className="post-button"
          onClick={() => {
            showForm === true ? setShowForm(false) : setShowForm(true);
          }}
        >
          Post Item
        </button>
      </div>

      <h1>🎓SchoolEm Mini Marketplace</h1>
      {showForm && (
        <ItemForm
          onAddItem={handleAddItem}
          onClose={() => setShowForm(false)}
        />
      )}
      <div className="item-list-wrapper">
        <ItemList items={items}></ItemList>
      </div>
    </div>
  );
}
