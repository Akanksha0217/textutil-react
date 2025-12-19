import React from "react";

const About = () => {
  return (
    <div className="container my-5">
      <h1 className="mb-4">About TextUtil</h1>

      <p>
        <strong>TextUtil</strong> is a simple and powerful text utility web
        application built using React. It helps users analyze and transform
        text efficiently.
      </p>

      <h4 className="mt-4">✨ Features</h4>
      <ul>
        <li>Convert text to Uppercase and Lowercase</li>
        <li>Convert text to Title Case</li>
        <li>Clear text instantly</li>
        <li>Word and character counter</li>
        <li>Reading time estimation</li>
        <li>Text preview feature</li>
        <li>Plagiarism check (demo feature)</li>
      </ul>

      <h4 className="mt-4">🛠 Technologies Used</h4>
      <ul>
        <li>React JS</li>
        <li>JavaScript (ES6)</li>
        <li>HTML5 & CSS3</li>
        <li>Bootstrap</li>
      </ul>

      <h4 className="mt-4">🎯 Purpose</h4>
      <p>
        This project is created for learning React fundamentals such as
        components, props, state management, and event handling.
      </p>

      <h4 className="mt-4">👩‍💻 Developer</h4>
      <p>
        Developed by <strong>Akanksha Baykar</strong> as a practice and portfolio
        project.
      </p>
    </div>
  );
};

export default About;
