Welcome prospective developers! We're so glad you've interested in helping out.

## Local Setup Instructions
1. Clone the repo
2. Setup your discord bot
3. Copy `/Blueprints/Config` into root
4. Populate `/Config/auth.json` and `/Config/versionData.json`
5. Make sure you're in root and run the following:
   1. Run `npm install`
   2. Run `npm start`

## Coding Style
- This project uses tabs for indentation to reduce file size and keypresses during code navigation
- Bot feedback messages should be written in 3rd-person passive tense and make requests in polite language
    - Example: "Your bounty could not be posted. Please remove phrases disallowed by the server from the title and try again."
- Use the unicode emoji (👑) instead of the colon-surrounded string (`:crown:`), as the colon-surrounded strings are less standardized between platforms (ie GitHub and Discord)

## Game Design
### Predicts
Predicts are the information each player can access during battle that is unique to them. Predicts have a number of important attributes:
- Untrackable: though having some reminders can be helpful, at least some of the provided information should not be observable so the predicts is necessary
- Individual: getting to distill the information in a predict for the party is part of gameplay