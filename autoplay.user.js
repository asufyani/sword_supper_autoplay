// ==UserScript==
// @name         Supper Autoplay
// @namespace    http://tampermonkey.net/
// @version      0.0.2
// @description  try to take over the world!
// @author       u/Thats_a_movie (github.com/asufyani)
// @match        https://*.devvit.net/index.html*
// @require https://code.jquery.com/jquery-3.6.0.min.js
// @icon         https://www.google.com/s2/favicons?sz=64&domain=reddit.com
// @require https://git.io/waitForKeyElements.js
// @grant unsafeWindow
// @grant        GM_addStyle
// @downloadURL  https://github.com/asufyani/sword_supper_autoplay/raw/refs/heads/main/autoplay.user.js
// @updateURL    https://github.com/asufyani/sword_supper_autoplay/raw/refs/heads/main/autoplay.user.js
// ==/UserScript==

(function () {
  const sleep = (milliseconds) =>
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, milliseconds);

  ("use strict");

  function clickInventory() {
    $(".navi-bar").find(".image-icon").last().click();
    setTimeout(goToMapTab, 500);
  }

  function goToMapTab() {
    $(".nav").find(".nav-item")[2].click();
    setTimeout(clickFirstMap, 500);
  }

  function clickFirstMap() {
    $(".equipment-bag").find(".equipment-slot").first().click();
    setTimeout(useMap, 500);
  }

  function useMap() {
    $(".item-modal-actions")
      .find(".actions-button-row")
      .find("button")
      .last()
      .click();
    setTimeout(autoCompleteMap, 500);
  }

  function autoCompleteMap() {
    $(".autocomplete-button").click();
    setTimeout(clickSubmit, 500);
  }

  function clickSubmit() {
    $(".mission-create-submit-button").click();
    setTimeout(pickFood, 500);
  }

  function pickFood() {
    $(".food-choice").first().click();
    setTimeout(nameFood, 500);
  }

  function nameFood() {
    $(".autocomplete-button").click();
    setTimeout(clickSubmitAgain, 500);
  }

  function clickSubmitAgain() {
    $(".mission-create-submit-button").click();
    setTimeout(nameMission, 500);
  }

  function nameMission() {
    const spans = $(".mission-create-summary").eq(1).find("span");
    let stars = 0;
    spans.each((idx, span) => {
      if (
        $(span).text() === "★" &&
        $(span).css("color") == "rgb(255, 215, 0)"
      ) {
        stars++;
      }
    });
    const levelString = $(".mission-create-summary")
      .eq(2)
      .find(".summary-text")
      .text();
    const levels = levelString.replace("Rec. Level: ", "").replace(" ~ ", "-");
    const input = $("input").first();
    const difficulty = stars ? stars + "★" : "BOSS RUSH";
    const newTitle = `${input.val()}: ${levels} ${difficulty}`;
    input.trigger("focus");
    input.val(newTitle);

    const textToType = newTitle;
    const inputElement = input;
    // Loop through each character and simulate typing
    for (let i = 0; i < textToType.length; i++) {
      const char = textToType[i];

      // Create a keydown event
      const keydownEvent = new KeyboardEvent("keydown", {
        key: char,
        keyCode: char.charCodeAt(0), // ASCII value of the character
        bubbles: true, // Event bubbles up the DOM tree
      });

      // Dispatch the keydown event
      inputElement.dispatchEvent(keydownEvent);

      // Optionally, you can also simulate keypress and keyup events for more realism
      const keypressEvent = new KeyboardEvent("keypress", {
        key: char,
        keyCode: char.charCodeAt(0),
        bubbles: true,
      });
      inputElement.dispatchEvent(keypressEvent);

      const keyupEvent = new KeyboardEvent("keyup", {
        key: char,
        keyCode: char.charCodeAt(0),
        bubbles: true,
      });
      inputElement.dispatchEvent(keyupEvent);

      // Update the input element's value (as dispatching events alone might not update it)
      inputElement.value += char;
    }
    $(".mission-create-submit-button").click();
  }

  function myLoopFunction() {
    // Your code to be executed in each iteration of the loop
    //const root_wrap = $('devvit-blocks-web-view')[0];
    //const shadow_root = root_wrap.shadowRoot();

    const myCustomEvent = new CustomEvent("missionComplete", {
      detail: { data: "some value" },
    });

    const end = $(".overlay-screen.mission-end-screen");
    if (end.length) {
      clearInterval(intervalId);
      $(".continue-button").click();
      $(".dismiss-button").click();
      setTimeout(clickInventory, 500);

      //$('.navi-bar').lastChild.click();
      // $('.nav').find('.nav-item')[2].click();

      // setTimeout(function () {$('.end-mission-button').last().click()}, 1000);
      //setTimeout(function () {$('.mission-link').first().click()}, 3000);
    }
    const skill_button = $(".skill-button");
    if (skill_button.length) {
      skill_button.click();
    }

    const skip_button = $(".skip-button");
    if (skip_button.length) {
      skip_button.click();
    }

    const button_wrapper = $(".advance-button-wrapper");
    if (button_wrapper) {
      const button = $(".advance-button");
      button.click();
    }

    //console.log(root_wrap);
    // Example: Click a button, modify content, etc.
    // document.querySelector('#someButton').click();
  }

  const intervalId = setInterval(myLoopFunction, 1000);
  // Your code here...
})();
