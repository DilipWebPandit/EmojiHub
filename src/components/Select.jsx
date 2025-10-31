function SelectCategory({ selectedCategory, setSelectedCategory }) {
  return (
    <div style={{ display: "inline" }}>
      <label htmlFor="">Category: </label>
      <select
        name="category"
        id=""
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="Smileys & Emotion">Smileys & Emotion</option>
        <option value="People & Body">People & Body</option>
        <option value="Animals & Nature">Animals & Nature</option>
        <option value="Food & Drink">Food & Drink</option>
        <option value="Travel & Places">Travel & Places</option>
        <option value="Activities">Activities</option>
        <option value="Objects">Objects</option>
        <option value="Symbols">Symbols</option>
        <option value="Flags">Flags</option>
      </select>
    </div>
  );
}

function SelectType({ selectedType, setSelectedType }) {
  return (
    <div className="pngAndSvg">
      <label className="types" htmlFor="">
        Type:{" "}
      </label>
      <select
        name="types"
        id=""
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
      >
        <option value="PNG Emojis">PNG Emojis</option>
        <option value="SVG Emojis">SVG Emojis</option>
      </select>
    </div>
  );
}

export { SelectCategory, SelectType };
