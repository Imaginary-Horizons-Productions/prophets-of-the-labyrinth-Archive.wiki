const fs = require("fs");

const pathToCommands = "./../../dungeon-tamers/Data/Commands";
let commandsText = "This page lists the slash commands for dungeon tamers.";

fs.writeFile("./Commands.md", commandsText, "utf-8", error => console.error(error));
