import React from 'react';

function App() {
  return (
  <div>
    <header>
      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="blog">Blog</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
    <div id="home">
      <h1>Welcome to My Blog</h1>
      <p>This is a simple blog layout using React.</p>
    </div>
    <div id="about">
      <h2>About Me</h2>
      <p>This section contains information about the blog author.</p>
    </div>
    <div id="blog">
      <h2>Blog Posts</h2>
      <article>
        <h3>First Post</h3>
        <p>This is the content of the first blog post.</p>
      </article>
      <article>
        <h3>Second Post</h3>
        <p>This is the content of the second blog post.</p>
      </article>
    </div>
    <div id="contact">
      <h2>Contact Me</h2>
      <p>You can reach me at <a href="mailto:your-email@example.com">your-email@example.com</a>.</p>
    </div>
    <footer>
      <p>&copy; 2024 My Blog</p>
    </footer> 

  
    
   </div>
   
   
  )
}

export default App;
