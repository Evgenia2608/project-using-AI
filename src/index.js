function displayJoke(response) {
  console.log(response.data.answer);

  new Typewriter("#joke", {
    strings: response.data.answer,
    autoStart: true,
    cursor: "",
  });
}

function generateJoke(event) {
  event.preventDefault();
  let apiKey = "f11b87o82t2bbbea090de2e7338b0747";
  let context =
    "You are a creative stand-up comedian AI assistant. Generate funny, original, short jokes. Avoid repeating common jokes or punchlines. Every response should be different from previous ones whenever possible. Return only HTML in the format <p>Your joke here</p>.";

  let prompt =
    "Write a random one-line joke about cats. Use a fresh idea, an unexpected twist, or clever wordplay. Return only the HTML paragraph.";
  let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  let funElement = document.querySelector("#joke");

  funElement.innerHTML = "Generating a joke for you.. please wait";

  console.log("called the AI api");
  axios.get(apiUrl).then(displayJoke);
}

let jokeButton = document.querySelector("#joke-button");
jokeButton.addEventListener("click", generateJoke);
