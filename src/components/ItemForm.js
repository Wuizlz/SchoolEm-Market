import { useState } from "react";

export default function ItemForm({ onAddItem }) {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("Books");

  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file) {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
      const newPreview = URL.createObjectURL(file);
      setImageFile(file);
      setImagePreview(newPreview);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newItem = {
      id: crypto.randomUUID(),
      title,
      description,
      price: parseFloat(price),
      imageUrl: imagePreview,
      category,
    };
    onAddItem(newItem);

    setTitle("");
    setDescription("");
    setPrice("");
    setImageFile(null);
    setImagePreview(null);
  }
  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h2>Post an Item</h2>
      <label>📦 Item</label>
      <input type="text" placeholder="Ex: TI-84 Calculator" value={title} onChange={(e) => setTitle(e.target.value)}></input>
      <label>📝 Description</label>
      <input type="text" placeholder="Short description..." value={description} onChange={(e) => setDescription(e.target.value)}></input>
      <label>💰 Price</label>
      <input type="text" placeholder="Ex: 25$" value={price} onChange={(e) => setPrice(e.target.value)}></input>
      <label> Category</label>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Books">Books</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothes">Clothes</option>
        <option value="Furniture">Furniture</option>
        <option value="Other">Other</option>
      </select>

      <label htmlFor="fileUpload" className="custom-upload-button">
        📤 Upload Image
      </label>
      {imageFile && <p>📄 {imageFile.name}</p>}
      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        id="fileUpload"
        style={{ display: "none" }}
      />
      {imagePreview ? (
        <img
          src={imagePreview}
          alt={title}
          style={{ width: "150px", marginTop: "10px", borderRadius: "8px" }}
        />
      ) : null}
      <button className="post-button">Submit</button>
    </form>
  );
}
