function showCareer() {
  const career = document.getElementById("careerSelect").value;
  const info = document.getElementById("careerInfo");

  let content = "";

  if (career === "engineering") {
    content = `
      <h3>Engineering</h3>
      <p>Engineering focuses on problem-solving and innovation.</p>
      <p>Popular fields: Mechanical, Electrical, Computer Science.</p>
      <p>Skills: Programming, problem-solving, analytical thinking.</p>
    `;
  } else if (career === "it") {
    content = `
      <h3>Information Technology</h3>
      <p>IT careers involve software development and system management.</p>
      <p>Roles: Developer, Tester, DevOps Engineer.</p>
      <p>Skills: Coding, databases, cloud technologies.</p>
    `;
  } else if (career === "mba") {
    content = `
      <h3>MBA</h3>
      <p>MBA focuses on management and leadership.</p>
      <p>Specializations: HR, Finance, Marketing.</p>
      <p>Skills: Communication, decision-making, strategy.</p>
    `;
  } else if (career === "medical") {
    content = `
      <h3>Medical</h3>
      <p>Medical careers focus on healthcare and patient treatment.</p>
      <p>Roles: Doctor, Nurse, Pharmacist.</p>
      <p>Skills: Biology knowledge, empathy, dedication.</p>
    `;
  } else {
    content = "";
  }

  info.innerHTML = content;
}
