import { useState } from 'react'
import './App.css'

function App() {
    const [title, setTitle] = useState(['남성 코트 추천', '강남 우동 맛집', '리액트 공부법']);
    // title 배열의 길이만큼 0으로 채워진 새 배열을 만듭니다.
    const [like, setLike] = useState(Array(title.length).fill(0));
    const [rwite, setRwite] = useState('');

  return (
    <>
      <div className="container">
          <header className="header">Blogggg</header>
          <ul className="blog-list">

              {
                  title.map((a, i) => (
                      <li className="blog-item" key={i}>
                          <div className="blog-cont">
                              <div className="cont-box">
                                  <p className="title">{ a }</p>
                                  <p className="date">2026.01.01</p>
                              </div>
                              <div className="good-box">
                                  <button
                                      className="icon-good"
                                      type="button"
                                      onClick={() => {
                                          let copy = [...like];
                                          copy[i] = copy[i] +1;
                                          setLike(copy);
                                      }}
                                  >👍🏻</button>
                                  <span className="count-good">{ like[i] }</span>
                              </div>
                          </div>
                          <div className="blog-btn">
                              <button
                                  className="btn-delete"
                                  type='button'
                                  onClick={() => {
                                      let titleCopy = title.filter((a, index) => {
                                          return index !== i;
                                      });
                                      setTitle(titleCopy);
                                  }}
                              >삭제</button>
                          </div>
                      </li>
                  ))
              }
          </ul>

          <div className="rwite">
              <input
                  type="text"
                  onChange={(e) => {
                      setRwite(e.target.value);
                  }}
              />
              <button
                  type='button'
                  onClick={() => {
                      let copy = [...title];
                      copy.unshift(rwite);
                      setTitle(copy);
                  }}
              >등록</button>
          </div>
      </div>
    </>
  )
}

export default App
