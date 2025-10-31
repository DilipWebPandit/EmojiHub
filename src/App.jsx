import "./styles.css";
import React, { useState, useEffect } from "react";
import TopVideo from "./components/Video";
import HomePageNameAndDescriptions from "./components/HomePageNameAndDescriptions";
import Card from "./components/Card";
import { SelectCategory, SelectType } from "./components/Select";
// import DownloadBtn from "./components/DownloadBtn";

export default function App() {
  const [emojiData, setEmojiData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Smileys & Emotion");
  const [selectedType, setSelectedType] = useState("PNG Emojis");

  const urlPng =
    "https://raw.githubusercontent.com/github/gemoji/master/db/emoji.json";
  useEffect(() => {
    const fetchEmoji = async () => {
      try {
        const res = await fetch(
          selectedType === "PNG Emojis" ? urlPng : urlSvg
        );
        const data = await res.json();
        console.log(data);
        setEmojiData(data);
      } catch (error) {
        console.log("Error: ", error);
      }
    };
    fetchEmoji();
  }, []);

  return (
    <div>
      <div className="app-container">
        <div className="container">
          <TopVideo />
          <HomePageNameAndDescriptions />
        </div>
        <div className="options">
          <SelectCategory
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
          <SelectType
            selectedType={selectedType}
            setSelectedType={setSelectedType}
          />
        </div>
      </div>
      <div className="appScroll">
        <div className="App">
          {emojiData
            .filter(
              (emojiDetails) => emojiDetails.category === selectedCategory
            )
            .map((emojiDetails, index) => {
              // Build SVG URL for each emoji
              const svgUrl = `https://www.emoji.family/api/emojis/${encodeURIComponent(
                emojiDetails.emoji
              )}/fluent/svg`;
              return (
                <Card
                  key={emojiDetails.emoji || index}
                  selectedType={selectedType}
                  emojiDetails={emojiDetails}
                  svgUrl={svgUrl}
                  index={index}
                />
              );
            })}
        </div>
      </div>
    </div>
  );
}
