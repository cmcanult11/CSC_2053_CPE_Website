// GET curriculum data from the local json-server.
export const API_URL = "http://localhost:3001";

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