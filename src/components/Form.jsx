import React from "react";
import "./Form.css";

function Form() {
  return (
    <div className="form">
      <form action="">
        <label>Your MonkeyName</label>
        <input type="text" placeholder="Enter your MonkeyName" />
        <label>Monkey Email</label>
        <input type="email" placeholder="Enter your Monkey-email" />
        <label>Message</label>
        <textarea
          rows="6"
          placeholder="Enter your message and one monkey should read it, in no time."
        ></textarea>
        <button className="btn">Send Banana</button>
      </form>
    </div>
  );
}

export default Form;
