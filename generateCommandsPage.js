const fs = require("fs");

const pathToCommands = "./../dungeon-tamers/Data/Commands";

fs.writeFile("./Commands.md", "#Commands\nThis page lists the slash commands for dungeon tamers.", "utf-8", error => console.error(error));
