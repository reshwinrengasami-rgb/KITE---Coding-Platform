import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <body>
      <script href="kite.jsx"></script>
      <div class="top-bar">
          <a href="/" class="anchor">
              <img src="/src/assets/logo.svg" alt="Kite Logo" class="title-img" />
          </a>
          <a href="/create.html" class="anchor">
            <button class="create-btn">
              Create
            </button>
          </a>
          <button class="ideas-btn">
              Ideas
          </button>

           {/* <i class="fa-regular fa-envelope"></i> */}
          {/* <i class="fa-regular fa-folder"></i> */}
          <i class="fa-solid fa-download"></i>
          
          <div class="user-profile">
              {/* <i class="fa-regular fa-user"></i> */}
              <button class="login-btn" id="login-btn">Login</button>
              <button class="signup-btn" id="signup-btn">Sign Up</button>
          </div>
      </div>
      <div id="start-ad" class="start-ad">
          <h1 >The New Textbased Coding Website</h1>
      </div>
    </body>
  )
}

export default App
