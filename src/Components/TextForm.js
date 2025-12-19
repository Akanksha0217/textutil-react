import React ,{useState} from 'react'
import './TextForm.css'

const TextForm = (props) => {
   
  const handleUpclick=()=>{
    let newText=text.toUpperCase()
    setText(newText)
   
    props.showAlter("Convert to Upper Case","success")
  }

  const handleLowerclick=()=>{
    let newText=text.toLowerCase()
    setText(newText)
     props.showAlter("Convert to Lowwer Case","success")
  }

   const handleCapitakclick = () => {
  let newText = text
    .toLowerCase()
    .replace(/[.]/g, "")     // remove dots
    .split(" ")
    .map(word => {
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");

  setText(newText);
  props.showAlter("Camel case is done","success")
}

//copy text
 const handleCopy =()=>{
  var text=document.getElementById("myBox")
  text.select();
  navigator.clipboard.writeText(text.value)
  props.showAlter("Copy to clipboard ","success")
 }

 //extra space
 const handleExtraSpace =()=>{
  let newText=text.split(/[ ]+/)
  setText(newText.join(" "))
   props.showAlter("Remove all extra space","success")
 }
 
 //remove number
 const handleRemoveNumbers = () => {
  let newText = text.replace(/[0-9]/g, "");
  setText(newText);
  props.showAlter("Remove all number","success")
};

//remove special charter
const handleRemoveSpecial = () => {
  let newText = text.replace(/[^a-zA-Z0-9 ]/g, "");
  setText(newText);
  props.showAlter("Remove all special character","success")
};
// speck
const handleSpeak = () => {
  let speech = new SpeechSynthesisUtterance(text);
  window.speechSynthesis.speak(speech);
  props.showAlter("listen carefully","success")
};

 //clear
   const handlclear=()=>{
    let newText=('')
    setText(newText)
    props.showAlter("Clear text","success")
  }
  //vowel
  const handleCountVowels = () => {
  let count = text.match(/[aeiou]/gi);
  return(` ${count ? count.length : 0}`);
};

//Count Consonants
const handleCountConsonants = () => {
  let count = text.match(/[bcdfghjklmnpqrstvwxyz]/gi);
  return(` ${count ? count.length : 0}`);
};

//
const handleReverseText = () => {
  let newText = text.split("").reverse().join("");
  setText(newText);
  props.showAlter("Reverse text","success")
  
};

  const handleOnChange=(event)=>{   
    setText(event.target.value)
  }
// count number
const countNumber=()=>{
   let count = text.match(/[0-9]/g);
  return(` ${count ? count.length : 0}`);
}

// count Special Cha
const countSpecialChar=()=>{
  let count=text.match(/[!@#$%^&*><]/g)
  return(` ${count ? count.length : 0}`);
}



    const[text,setText]=useState("Enter the text")
  return (
    <>
    
  <div className="container TextEnter mb-3">
    <label htmlFor="myBox" className="form-label "><h1>Enter The Text To Analyze</h1></label>
    <textarea className="form-control" id="myBox" value={text} onChange={handleOnChange} rows="8"></textarea>
    <div>
    <button className="btn btn-success p-2 m-2" onClick={handleUpclick}>Upper Case</button>
    <button className="btn btn-success p-2 m-2" onClick={handleLowerclick}>Lower Case</button>
    <button className="btn btn-success p-2 m-2" onClick={handleCapitakclick}>Capitalized Case</button>
    <button className="btn btn-success p-2 m-2" onClick={handleCopy}>Copy Case</button>
    <button className="btn btn-success p-2 m-2" onClick={handleSpeak}>Speak Text 🔊</button>
    <button className="btn btn-success p-2 m-2" onClick={handleExtraSpace}>Remove Extra Space</button>
    <button className="btn btn-success p-2 m-2" onClick={handleRemoveNumbers}>Remove Number</button>
    <button className="btn btn-success p-2 m-2" onClick={handleRemoveSpecial}>Remove Special Characters </button>
    <button className="btn btn-success p-2 m-2" onClick={handleReverseText}>Reverse Text </button>
    <button className="btn btn-danger  p-2 m-2" onClick={handlclear}>Clear Text</button>
    </div>
  </div>


  <div className="container">
  <h1><strong>Text Summary:</strong></h1>
  <p>{text.split(" ").filter(word => word.length !== 0).length} words and {text.length} characters</p>
  <p>Minutes to read text: {0.008 * text.split(" ").length}</p>
  <p>Number of Vowels :{handleCountVowels()}</p>
  <p>Number of Consonants :{handleCountConsonants()}</p>
  <p>How many numbers ? :{countNumber()}</p>
  <p>Count Special Characters :{countSpecialChar()}</p>
  <p>Preview:</p>
  <p>{text}</p>
  
</div>

  
    
    </>
  )
}

export default TextForm
