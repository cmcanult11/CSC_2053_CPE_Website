// Shown when the app can't reach json-server
function ApiError() {
  return (
    <div className="alert alert-danger mt-4" role="alert">
      <strong>Can't reach the database.</strong> Open a second terminal in the project folder and run{" "}
      <code>npm run server</code>, then refresh this page.
    </div>
  );
}

export default ApiError;
