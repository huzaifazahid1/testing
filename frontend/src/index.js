console.log("frontend entry"); // missing module bundler, intentional

// small app component with some code quality issues
function App() {
    var unusedVar = 123; // unused variable
    const message = "Hello from frontend"
    return `<div><h1>${message}</h1></div>` // JSX expected but using template string
}

module.exports = { App }
