// GET curriculum data from the local json-server.
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export function getData(path, callback, onError) {
  const request = new XMLHttpRequest();
  request.open("GET", API_URL + path);

  request.onload = function () {
    if (this.status >= 200 && this.status < 300) {
      callback(JSON.parse(this.response));
    } else if (onError) {
      onError();
    }
  };

  request.onerror = function () {
    console.log("Could not reach the API at " + API_URL);
    if (onError) onError();
  };

  request.send();
}

// Send data to the API. method is "POST", "PATCH" or "DELETE".
// body is a normal JavaScript object - JSON.stringify turns it into a JSON string.
export function sendData(method, path, body, callback, onError) {
  var request = new XMLHttpRequest();
  request.open(method, API_URL + path);
  request.setRequestHeader("Content-Type", "application/json");

  request.onload = function () {
    if (this.status >= 200 && this.status < 300) {
      var data = JSON.parse(this.response);
      if (callback) callback(data);
    } else if (onError) {
      onError();
    }
  };

  request.onerror = function () {
    console.log("Could not reach the API at " + API_URL + ". Is json-server running? (npm run server)");
    if (onError) onError();
  };

  request.send(JSON.stringify(body));
}
