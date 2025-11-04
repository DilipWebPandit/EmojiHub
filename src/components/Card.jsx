import DownloadBtn from "./DownloadBtn.jsx";

function Card({ selectedType, emojiDetails, svgUrl }) {
  return (
    <div className="card">
      {selectedType === "PNG Emojis" ? (
        <h1>{emojiDetails.emoji}</h1>
      ) : (
        <img src={svgUrl} alt={emojiDetails.description} />
      )}

      <p>
        <span>Category:</span> {emojiDetails.category}
      </p>
      <p>
        <span>Description:</span> {emojiDetails.description}
      </p>
      <p>
        <span>Name: </span>
        {emojiDetails.aliases.join(", ")}
      </p>
      <p className="tags">
        <span>Tags: </span>
        {emojiDetails.tags && emojiDetails.tags.length > 0 ? (
          emojiDetails.tags.map((tag, i) => (
            <span className="tag" key={tag}>
              {tag}
              {i !== emojiDetails.tags.length - 1 && ", "}
            </span>
          ))
        ) : (
          <span>No tags</span>
        )}
      </p>
      <div>
        <DownloadBtn
          svgUrl={svgUrl}
          emoji={emojiDetails.emoji}
          selectedType={selectedType}
        />
      </div>
    </div>
  );
}

export default Card;
