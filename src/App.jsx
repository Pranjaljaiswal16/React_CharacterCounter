import { useState } from "react";
import "./WordCounter.css";

const App = () => {
  const [text, setText] = useState("");
  const [CharacterCount, setCharacterCount] = useState(0);
  const [SentenceCount, setSentenceCount] = useState(0);

  const handleTextArea = (e) => {
    const InputText = e.target.value;
    setText(InputText);

    // Calculate Character:-

    const Characters = InputText.replace(/\s+/g, "");
    setCharacterCount(Characters.length);

    // Calculate Sentences:-

    const Sentences = InputText.trim()
      .split(/[.!?](\s|$)/)
      .filter((sentence) => sentence.trim().length > 0);

    setSentenceCount(Sentences.length);
  };

  const ResetCounter = () => {
    setText("");
    setCharacterCount(0);
    setSentenceCount(0);
  };

  return (
    <>
      <div className="Container">
        <div className="Container_middle">
          {/* Right Side */}
          <div className="right">
            <textarea
              className="text-input"
              placeholder="type or Paste Your Text area..."
              value={text}
              rows={6}
              onChange={handleTextArea}
            ></textarea>

            <div className="button_div">
              <button className="button-65" onClick={ResetCounter}>
                Delete
              </button>
            </div>
          </div>
          {/* Left Side */}
          <div className="left">
            <div className="Container_middle_para">
              <h1>Results</h1>
            </div>

            <div className="flex-container">
              <div className="flex-container ">
                {/* Character Count */}
                <div>
                  <p>
                    <strong>Charaters:</strong>
                    <br />
                    {CharacterCount}
                  </p>
                </div>

                {/* Sentence Count */}
                <div>
                  <p>
                    <strong>Sentence:</strong>
                    <br />
                    {SentenceCount}
                  </p>
                </div>
              </div>
            </div>

            {/* br */}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
