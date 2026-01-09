import React from "react";

function Team() {
  return (
    <div className="container mt-5">
      <div className="row p-5 mb-5">
        <h1 className="text-center">People</h1>
      </div>

      <div className="row p-5 mt-5 border-top">
        <div className="col-6 p-5">
          <img
            src="media/images/pic.jpg"
            alt="My profile"
            style={{
              width: "400px",
              height: "480px",
              objectFit: "cover",
              borderRadius: "50%",
              border: "1px solid #000",
            }}
          />
          <br></br>

          <hr></hr>

          <h3 className="p-5 ml-2">Sujay M Mundaragi</h3>
        </div>
        <div className="col-6 p-5">
          <p>
            Sujay M Mundaragi is an MCA student and an aspiring software
            developer. He is interested in full-stack web development and modern
            technologies. He started learning by building small projects that
            solve real-life problems and improve user experience.
          </p>
          <p>
            He works with React, JavaScript, Java, and web technologies, and is
            always learning new skills. Sujay focuses on writing clean code,
            designing simple user interfaces, and improving his problem-solving
            ability through practice. Apart from studies and coding, Sujay
            believes in staying balanced and disciplined.{" "}
          </p>
          <p>
            He enjoys learning new technologies, improving his skills, and
            staying curious about new ideas.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
