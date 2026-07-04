
let user = {
  name: "Indu",
  age: 16,
  skills: ["HTML", "CSS", "JavaScript"]
};
function displayUser(user) {
  console.log("Name: " + user.name);
  console.log("Age: " + user.age);
  console.log("Skills: " + user.skills.join(", "));
}
displayUser(user);