# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
    - [Achievements](#achievements)
    - [Challenges](#challenges)
    - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Receive an error message when the form is submitted if:
  - Any input field is empty
  - The email address is not formatted correctly

### Screenshots

#### Mobile default
![Screenshot](./images/mobile-default.jpg)
#### Mobile thank you
![Screenshot](./images/mobile-thank-you.jpg)
#### Tablet default
![Screenshot](./images/tablet-default.jpg)
#### Tablet thank you
![Screenshot](./images/tablet-thank-you.jpg)

*Desktop has been left out due to the exact same layout design as the tablet display.

### Links

- Solution URL: [GitHub repo](https://github.com/Acemeistre/FEM_Interactive-rating-component/)
- Live Site URL: [Live site](https://acemeistre.github.io/FEM_Interactive-rating-component/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Grid
- JavaScript

### What I learned

#### Achievements
- Built my first interactive multi-state component by keeping both the rating card and thank-you card in the semantic HTML and toggling a .hidden utility class via JavaScript upon valid form submission.
- Paired a shared name="rating" radio input group with visible <label> elements, visually hiding the native radio dots `position: absolute; opacity: 0; pointer-events: none;` while preserving full keyboard navigation (Tab and arrow keys) and `:focus-visible` states.
- Discovered and applied `text-box: trim-both cap alphabetic;` to optically center the font inside the thank-you pill badge.

#### Challenges
- Getting the exact HTML order right—placing <input type="radio"> immediately before <label> so CSS sibling selectors (:checked + label and :focus-visible + label) work cleanly, and ensuring <button type="submit"> lived inside <form>.
- Initially ran into an issue where both cards appeared simultaneously because a later `display: flex` rule on `.thank-you-container` overrode `display: none`. Resolved this by placing `.hidden` cleanly in the cascade order.
- Font `"Overpass"` naturally sits slightly high inside its line box, making text inside circular labels and the pill badge look off-center vertically until adjusting line-height, padding, and text-box trimming.


#### Continued development
- While CSS layouts and responsive patterns now feel close to being second nature, JavaScript still feels very difficult, despite starting to see a pattern of:
  - Select: (Grab the elements needed).
  - Listen: (Wait for a user action, like .addEventListener).
  - React: Check a condition (like if / else) and toggle a class (.classList.add / .remove) so CSS handles the visual change. 

- In upcoming projects, I want to keep practicing the core DOM interaction loop—selecting elements, listening for events, and toggling state classes—until it becomes just as automatic as writing CSS.

- Return to freecodecamp.org to keep practicing JavaScript as it's now easily the thing I'm least confident in.

### Useful resources
- [W3Schools](https://www.w3schools.com/html/default.asp) - Quick syntax reference for Font Awesome icon integration and CSS pseudo-classes like :focus-visible.
- [CSS-Tricks](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - Helpful visual guides for aligning responsive layouts with Flexbox and CSS Grid.
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) - Go-to reference for semantic HTML form elements, aria-live accessibility attributes, and JavaScript regex validation.


### AI Collaboration

- Tools used - Google AI.
- Used for - debugging and brainstorming solutions.

## Author

- Website - [Glenn Niblett](https://acemeistre.github.io/Glenn-Portfolio/)
- Frontend Mentor - [@Acemeistre](https://www.frontendmentor.io/profile/Acemeistre)
- Twitter - [@Acemeistre](https://x.com/Acemeistre)