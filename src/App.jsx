import { useState } from "react";
import { reviews } from "./data";

function App(){
  const [currentItemIndex, setCurrentItemIndex] = useState(0);

  const currentReview = reviews[currentItemIndex]

  const previousReview = () => {
    let currentIndex = currentItemIndex - 1;
    if (currentIndex < 0){
      currentIndex = reviews.length - 1;  // loop to the last review
    }
    setCurrentItemIndex(currentIndex)
  }

  const nextReview = () => {
    let currentIndex = currentItemIndex + 1;
    if (currentIndex >= reviews.length){
      currentIndex = 0;
    }
    setCurrentItemIndex(currentIndex)
  }

  const randomReview = () => {
    const idx = Math.floor(Math.random() * reviews.length);
    setCurrentItemIndex(idx);
  }




  return(
    <div className="app">

      <main>

        <section className="container">

          <div className="title">
            <h2>Our Reviews</h2>
            <div className="underline"></div>
          </div>

          <article className="review">

            <div className="img-container">
              <img src={currentReview.image} alt={currentReview.name} id="person-img" />
            </div>

            <h4 id="author">{currentReview.name}</h4>
            <p id="job">{currentReview.job}</p>
            <p id="info">{currentReview.text}</p>

            <div className="button-container">
              <button className="prev-btn" onClick={previousReview}>&#x2039;</button>
              <button className="next-btn" onClick={nextReview}>&#x203A;</button>
            </div>

            <button className="random-btn" onClick={randomReview}>Surprise Me</button>
            
          </article>

        </section>
      </main>
      
    </div>
  )
}
export default App;