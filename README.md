# Fresh_D_Bot

## Overview

Fresh_D_Bot is a fun, quote-based comment bot for **German-speaking Coldmirror fan communities**. When someone writes a trigger word in a comment (for example "Dumbledore", "Hörgerät", "Oma" or "Kids"), the bot replies with a random quote from the matching category. The quotes come from **Fresh Dumbledore**, a parody version of Albus Dumbledore from the _Harry Potter_ franchise who is presented as a wannabe gangster rapper, as known from Coldmirror's German Harry Potter dubs.

**Who is it for?** Moderators of **r/coldmirror** and other communities that enjoy this kind of humor and want a lighthearted bot for their members.

**Critical operational notes — please read before installing**

- **The quotes are in German and are deliberately crude.** The character is a parody. Many quotes contain swearing, sexual innuendo and insults ("du bist dumm", etc.). The bot cannot mark its comments as mature content. Only install it in a community whose members expect and enjoy this humor.
- **The bot replies automatically to regular members' comments** if they contain a trigger word. It does not ask for permission first. If your community does not want this, do not install it, or uninstall it at any time (see below).
- **The bot only replies, it never moderates.** It does not remove, report, lock or change anything.
- **The bot does not store any data.** It does not keep comment text, usernames or any other personal information. It reads the text of a new comment only to check it for trigger words and then forgets it.
- **The bot never replies to itself,** to its own quotes, or to a small list of blocked bot accounts (`GoodBot_BadBot`, `B0tRank`).
- This is an unofficial fan project. It is not affiliated with, endorsed by or connected to Coldmirror, the rights holders of the _Harry Potter_ franchise, or Reddit.

## How it works

1. A new comment is posted in your community.
2. The bot checks the text for trigger words (case-insensitive). Several triggers can match in one comment.
3. If at least one category matches, the bot picks one random quote from the matching categories and replies to the comment from its app account.
4. If nothing matches, the bot does nothing.

### Trigger words and categories

| Category        | Example trigger words                        |
| --------------- | -------------------------------------------- |
| Kids            | kids, kidz, Kinder                           |
| Mail / thanks   | Post, bitte, gern geschehen, danke           |
| Hearing aid     | Hörgerät                                     |
| Ugly            | hässlich                                     |
| Food            | essen, Hunger, Pizza, Fischstäbchen, Pommes  |
| Age             | alt, altern, Alter, vergänglich              |
| Grandma         | Oma, Großmutter                              |
| Shopping        | kaufen, gekauft, einkaufen                   |
| Ducks           | Ente, Entchen                                |
| Bad luck        | Pech, schade                                 |
| Snape           | Snape                                        |
| Nervousness     | aufgeregt, Aufregung, nervös, Stress         |
| Voldemort       | MCV, Voldi, Voldemort, Riddle                |
| Stupid          | dumm, doof, blöd                             |
| Love            | Liebe                                        |
| Fresh D himself | Fresh D, Fresh Dumbledore, Dumbledore, Albus |

The complete lists are in `assets/triggers.json` (trigger words) and `assets/quotes.json` (quotes).

## Setup

1. Install the app in your community from the app's page on Reddit's Developer Platform. You need **full ("Everything") moderator permissions** in the community to install it.
2. That is all. The app has no settings and no menu items. It starts working right away.
3. The bot's replies appear under the app's own account, `u/fresh-dumble-bot`.

## How to use it (for community members)

Just write a normal comment that contains one of the trigger words. The bot answers with a quote. You do not need to do anything else.

## Stopping the bot

Moderators can uninstall the app at any time from the community's app settings on Reddit. The bot then stops replying immediately.

## Support and reporting problems

If the bot misbehaves, replies too often, or posts something that breaks your community's rules, remove its comment as usual and uninstall the app if needed. You can also report problems or give feedback by messaging **u/Fresh_D_Bot** on Reddit.

## For developers

```
npm install
npm test            # types, lint, unit tests, build
npm run playtest    # install in the dev subreddit and stream logs
npx devvit logs r/<subreddit> --show-timestamps
npm run publish     # submit the app for review
```

Layout: `src/server/bot.ts` (matching, quote selection, block list), `src/server/server.ts` (handler for the `onCommentCreate` trigger), `devvit.json` (app configuration).

## License and credits

Licensed under the MIT License, see [LICENSE](LICENSE).
Based on the bobby-b-bot by Felipe Zanettini (2019), used with the creator's permission. Modified by Tim Steinbeck, 2026.
