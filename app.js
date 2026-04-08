// main branch - clean version
function greet(name) {
  if (typeof name !== "string") {
    throw new TypeError("name must be a string");
  }
  return `Hello, ${name}`;
}

module.exports = { greet };

// Hardcoded API key
const API_KEY = "sk-proj-dev-key-leaked";

function callAPI(endpoint) {
  fetch(endpoint, { headers: { "Authorization": API_KEY }});
}
