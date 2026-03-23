document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let date = document.getElementById("date").value;

  fetch("book.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: `name=${name}&email=${email}&date=${date}`
  })
  .then(res => res.text())
  .then(data => {
    document.getElementById("msg").innerText = data;
  });

  this.reset();
});