const fs = require("fs");
const path = require("path");

const configPath = path.resolve(__dirname, "config.json");
const outputPath = path.resolve(__dirname, "scss/_config.scss");

function generateScss() {
  const config = JSON.parse(fs.readFileSync(configPath, "utf8"));

  let scss = "";

  for (const group in config) {
    for (const key in config[group]) {
      let value = config[group][key];

      if (typeof value === "string" && group === "font") {
        value = `"${value}"`;
      }

      scss += `$${group}-${key}: ${value};\n`;
    }
  }

  fs.writeFileSync(outputPath, scss);
  console.log("config.json → scss/_config.scss updated");
}

generateScss();

fs.watch(configPath, { persistent: true }, (eventType) => {
  if (eventType === "change") {
    generateScss();
  }
});
