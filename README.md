# Make-Your-Game
This project entails making a single-player game using JavaScript. The game implemented here is Brick Breaker/Arkanoid.

## Objectives
Here are some of the features you want to implement in your game:

*    Game runs at at least 60 FPS at all times

*    No frame drops!

*    Proper use of RequestAnimationFrame

*    It is very hard to predict performances in JS. So measure performances to see if your code is fast. This will be tested!

*    Pause menu, that includes:

       - Continue

       - Restart

*    A score board that displays the following metrics:

       - Countdown clock or Timer that will indicate the amount of time the player has until the game ends or the time that the game has been running

       - Score that will display the current score (XP or points)

       - Lives that shows the number of lives that the player has left

*    The use of layers must be minimal but not zero in order to optimize the rendering performance.

You must not use frameworks or canvas, the game must be implemented using plain JS/DOM and HTML only.

## Instructions
Animation must have consistent motion, so in order to have a smooth animation (without interruptions or so-called jank animation) you must achieve the special number, 60 FPS. You can see more about performance here

In order to play the game the player must only use the keyboard. The controls must be smooth, in other words you should not need to spam a key to take actions in the game. Instead, for example, if a key is kept pressed, the player must continue to do the relevant action. If the key is released the player should stop doing the action.

Basically, motions triggered by a key must not jank or stutter.

For the pause menu you must be able to pause, restart, and continue the game whenever you want to do so. The frames should not drop if paused.

## Dev Tools
We strongly advise you to use Developer Tools available in every browser (can be accessed using hot keys that depend on the browser or from the browser's Tools menu option).

Developer tools that will help the most with developing this project:

*    Page Inspector: You can view and edit page content and layout.

*    Web Console: You can see your console.logs and interact with the page using JavaScript.

*    Performance Tool: You can analyze your site's general responsiveness, performance, Javascript and layout performance.

The tool that will help you the most is the Performance Tool. There you can record a sample of your actions on the site and analyze the FPS, check for frame drops, how much time your functions take to execute, and other useful metrics monitoring.

In the developer tools you can also find a Paint Flashing option that will highlight every paint that happens in your page as actions are performed on it.

This project will help you learn about:

*    requestAnimationFrame

*    Event loop

*    FPS

*    DOM

*    Jank/stutter animation


*    Transform/ opacity

*    Tasks

    -    JavaScript

    -    Styles

    -    Layout

    -    Painting

    -    Compositing

*    Developer Tools

    -    Firefox

    -    Chrome

## How to run the game

1. Clone the repo:
```bash
git clone https://learn.zone01kisumu.ke/git/fnamayi/make-your-game.git
```
2. Double-click on index.html file to open the game on your browser.
3. Click any key on the keyboard to start the game.
4. Controls:
- Use left arrow key to move paddle to the left.
- use right arrow key to move paddle to the right
- Use Esc key to pause the game. From the menu displayed you can choose to continue or restart the game.

## Contributors

- [Franklyne Namayi](https://learn.zone01kisumu.ke/git/fnamayi)

- [Rabin Otieno](https://learn.zone01kisumu.ke/git/rotieno)

- [Kevin Wasonga](https://learn.zone01kisumu.ke/git/kevwasonga)

