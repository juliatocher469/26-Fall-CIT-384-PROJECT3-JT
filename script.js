$(function() { // Makes sure that your function is called once all the DOM elements of the page are ready to be used.

    // Called function to update the name, happiness, and weight of our pet in our HTML
    checkAndUpdatePetInfoInHtml();

    // Console demo: console.info() runs once when the page loads
    logPageLoaded();

    // When each button is clicked, it will "call" function for that button (functions are below)
    $('.treat-button').click(clickedTreatButton);
    $('.play-button').click(clickedPlayButton);
    $('.exercise-button').click(clickedExerciseButton);
    $('.groom-button').click(clickedGroomButton);

  })

    // Add a variable "pet_info" equal to a object with the name (string), weight (number), and happiness (number) of your pet
    var pet_info = {name:"GiGi", weight: 5, happiness: 15, cleanliness: 10};

    // Beginning of buttons
    function clickedTreatButton() {
      pet_info.happiness += 5;
      pet_info.weight += 3;
      // Visual notification from the pet
      $('.pet-comment').text("Thank you! Yum!");
      checkAndUpdatePetInfoInHtml();
      logPetStatus("Treat");
    }

    function clickedPlayButton() {
      pet_info.happiness += 5;
      pet_info.weight -= 1;
      // Visual notification from the pet
      $('.pet-comment').text("Yay! This is fun!");
      checkAndUpdatePetInfoInHtml();
      logPetStatus("Play");
    }

    function clickedExerciseButton() {
      pet_info.happiness -= 5;
      pet_info.weight -= 1;
      // New behavior that correlates with new button.
      pet_info.cleanliness -= 2;
      // Visual notification from the pet
      $('.pet-comment').text("Phew! I'm tired!");
      checkAndUpdatePetInfoInHtml();
      logPetStatus("Exercise");
    }
    // New action button
    function clickedGroomButton() {
    // New behavior that correlates with new button.
      pet_info.cleanliness += 2;
      pet_info.happiness += 5;
      $('.pet-comment').text("Squeaky Clean!");
      checkAndUpdatePetInfoInHtml();
      logPetStatus("Groom");
    }
    // End of buttons

    function checkAndUpdatePetInfoInHtml() {
      checkWeightAndHappinessBeforeUpdating();
      updatePetInfoInHtml();
      updatePetImage();
      updateButtonStates();
    }

    // Values can’t go below zero
    function checkWeightAndHappinessBeforeUpdating() {
      // Console demo: checks for bad data before the values are fixed (uses console.error)
      validatePetInfo();

      if (pet_info.weight < 0) {
        pet_info.weight = 0;
      }
      if (pet_info.weight > 20) {
        pet_info.weight = 20;
      }
      if (pet_info.happiness < 0) {
        pet_info.happiness = 0;
      }
      if (pet_info.happiness > 30) {
      pet_info.happiness = 30;
      }
      if (pet_info.cleanliness < 0) {
        pet_info.cleanliness = 0;
      }
      if (pet_info.cleanliness > 20) {
        pet_info.cleanliness = 20;
      }
    }

    // Updates your HTML with the current values in your pet_info object
    function updatePetInfoInHtml() {
      $('.name').text(pet_info['name']);
      $('.weight').text(pet_info['weight']);
      $('.happiness').text(pet_info['happiness']);
      $('.cleanliness').text(pet_info['cleanliness']);
    }

    function updatePetImage() {
      // Unique jQuery method: .attr()
      // // .attr('src', value) sets an HTML attribute on an element. The first argument is the attribute name ('src', the image file path) and the second is the new value. I use it to swap between sadPet, angryPet, and happyPet depending on the pet's stats.

      // The pet is angry if happiness is low OR cleanliness is low, the pet is only happy when both stats are above the minimum amounts.
      if (pet_info.weight >= 20) {
        $('.pet-image').attr('src', 'images/sadPet.png');
      } else if (pet_info.happiness < 2 || pet_info.cleanliness == 0 || pet_info.weight == 0) {
        $('.pet-image').attr('src', 'images/angryPet.png');
      } else if (pet_info.happiness >= 20) {
        $('.pet-image').attr('src', 'images/happyPet.png');
      } else {
        $('.pet-image').attr('src', 'images/calmPet.png');
      }
    }

    function updateButtonStates() {
      // .prop('disabled', true/false) sets a property on an element. The first argument is the property name and the second is a boolean. When true the button is turned off. I use it to disable Exercise at 0 weight and Groom at max cleanliness.
      $('.exercise-button').prop('disabled', pet_info.weight <= 0);
      $('.groom-button').prop('disabled', pet_info.cleanliness >= 20);
    }

    // ===================== Console methods =====================

    // Log Info + Log Custom: console.info() prints an informational message.
    // The %c in the text tells the console to apply the CSS string in the next argument
    // to the text after it, so this message prints in big pink bold letters.
    function logPageLoaded() {
      console.info(
        '%cGiGi Giga Pet loaded!',
        'color: #b57b8f; background: #ffaec9; font-size: 16px; font-weight: bold; padding: 4px 10px; border-radius: 6px;'
      );
      // Log Info: console.log() does the same job as console.info() for plain messages.
      console.log('Starting pet info:', pet_info);
    }

    // Log Group + Log Table: console.group() starts a collapsible group in the console,
    // everything logged after it is indented inside the group, and console.groupEnd() closes it.
    // Each button click gets its own group so the log stays organized.
    function logPetStatus(actionName) {
      console.group('Action: ' + actionName);

      // Log Custom: a second %c example, with two styles in one message
      console.log(
        '%c' + actionName + '%c button clicked. ' + pet_info.name + ' says: "' + $('.pet-comment').text() + '"',
        'color: white; background: #d490a7; font-weight: bold; padding: 2px 8px; border-radius: 4px;',
        'color: #b57b8f;'
      );

      // Log Table: console.table() shows an array of objects as a table,
      // one row per stat (here each row is the stat's name, current value, and allowed range).
      console.table([
        { stat: 'weight',      value: pet_info.weight,      min: 0, max: 20 },
        { stat: 'happiness',   value: pet_info.happiness,   min: 0, max: 30 },
        { stat: 'cleanliness', value: pet_info.cleanliness, min: 0, max: 20 }
      ]);

      logPetWarnings();

      console.groupEnd();
    }

    // Log Warning: console.warn() prints a yellow warning. It is used here when a stat
    // reaches a limit, since nothing is broken but the player should pay attention.
    function logPetWarnings() {
      if (pet_info.weight >= 20) {
        console.warn(pet_info.name + ' is too full! Weight is at the max (20).');
      }
      if (pet_info.weight <= 0) {
        console.warn(pet_info.name + ' has no weight left. Exercise is disabled.');
      }
      if (pet_info.happiness < 2) {
        console.warn(pet_info.name + ' is almost out of happiness.');
      }
      if (pet_info.cleanliness <= 0) {
        console.warn(pet_info.name + ' is dirty! Time to groom.');
      }
    }

    // Log Error: console.error() prints a red error message. It is used here when a stat
    // is not a real number, which would break the math and show "NaN" on the page.
    function validatePetInfo() {
      var stats = ['weight', 'happiness', 'cleanliness'];
      for (var i = 0; i < stats.length; i++) {
        var value = pet_info[stats[i]];
        if (typeof value !== 'number' || isNaN(value)) {
          console.error('Invalid value for pet_info.' + stats[i] + ':', value);
        }
      }
    }
    function demo404() {
      var img = new Image();
      img.src = 'images/missingPet.png';
      }

    function demoTypeError() {
      var missingPet = undefined;
      console.log(missingPet.name);
    }

    function demoViolation() {
  setTimeout(function() {
    var start = Date.now();
    while (Date.now() - start < 300) {
      // keep the page busy on purpose
        }
      }, 0);
    }
