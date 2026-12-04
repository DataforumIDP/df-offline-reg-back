module.exports = {
  apps: [{
    name: "back.ofline-registration",
    cwd: "/opt/server/rega/back",
    script: "./app/dist/#src/index.js",
    node_args: "--no-warnings"
  }]
}
