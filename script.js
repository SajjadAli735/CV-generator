document.getElementById("cv-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;
  const education = document.getElementById("education").value;
  const experience = document.getElementById("experience").value;
  const skills = document.getElementById("skills").value;

  const cvContent = `
      <h2>${name}</h2>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Address:</strong> ${address}</p>
      <h3>Education</h3>
      <p>${education}</p>
      <h3>Work Experience</h3>
      <p>${experience}</p>
      <h3>Skills</h3>
      <p>${skills}</p>
    `;

  document.getElementById("cv-content").innerHTML = cvContent;
  document.getElementById("cv-output").style.display = "block";

  const downloadBtn = document.getElementById("download-btn");
  downloadBtn.style.display = "block";

  downloadBtn.addEventListener("click", function () {
    const cvData = document.getElementById("cv-content").innerHTML;
    const htmlContent = `
        <html>
          <head>
            <title>CV</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              h2 { text-align: center; }
              h3 { margin-top: 20px; }
            </style>
          </head>
          <body>
            ${cvData}
          </body>
        </html>
      `;

    const blob = new Blob([htmlContent], { type: "application/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "cv.html";
    link.click();
  });
});
