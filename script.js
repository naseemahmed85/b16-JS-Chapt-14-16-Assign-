// 1. Declare an empty array using JS literal notation to store student names in future.
// 2. Declare an empty array using JS object notation to store student names in future.
// 3. Declare and initialize a strings array.
// 4.  Declare and initialize a numbers array.
// 5.  Declare and initialize a boolean array.
// 6. Declare and initialize a mixed array.
// 7. Declare and Initialize an array and store available education qualifications in Pakistan (e.g. SSC, HSC, BCS, BS, BCOM, MS, M. Phil., PhD). Show the listed qualifications in your browser like:


// 1. Empty array using literal notation
    const studentNamesLiteral = [];

    // 2. Empty array using object notation (Array constructor)
    const studentNamesObject = new Array();

    // 3. Declare and initialize a strings array
    const stringArray = ["apple", "banana", "cherry"];

    // 4. Declare and initialize a numbers array
    const numberArray = [10, 20, 30, 40];

    // 5. Declare and initialize a boolean array
    const booleanArray = [true, false, true];

    // 6. Declare and initialize a mixed array
    const mixedArray = ["Naseem", 42, true, { role: "designer" }, [1, 2]];

    // 7. Qualifications array and display in browser
    const qualifications = [
      "SSC",
      "HSC",
      "BCS",
      "BS",
      "BCOM",
      "MS",
      "M. Phil.",
      "PhD"
    ];

    const ul = document.getElementById("qualifications-list");
    qualifications.forEach(q => {
      const li = document.createElement("li");
      li.textContent = q;
      ul.appendChild(li);
    });

    // (Optional) Log all arrays to console for verification
    console.log("studentNamesLiteral:", studentNamesLiteral);
    console.log("studentNamesObject:", studentNamesObject);
    console.log("stringArray:", stringArray);
    console.log("numberArray:", numberArray);
    console.log("booleanArray:", booleanArray);
    console.log("mixedArray:", mixedArray);
    console.log("qualifications:", qualifications);




    // Q8.    Write a program to store 3 student names in an array.Take another array to store score of these three students. Assume that total marks are 500 for each student, display the scores & percentages of students like:


        // Student names array
    const students = ["Michael", "Sarah", "Ali"];

    // Corresponding scores out of 500
    const scores = [450, 390, 475];

    const totalMarks = 500;
    const outputDiv = document.getElementById("output");

    students.forEach((name, idx) => {
      const score = scores[idx];
      const percentage = ((score / totalMarks) * 100).toFixed(2); // two decimals

      const p = document.createElement("p");
      p.textContent = `Score of ${name} is ${score}. Percentage: ${percentage}%`;
      outputDiv.appendChild(p);
    });


//     Q9. Initialize an array with color names. Display the array elements in your browser.
// a. Ask the user what color he/she wants to add to the beginning & add that color to the beginning of the array. Display the updated array in your browser.
// b. Ask the user what color he/she wants to add to the end & add that color to the end of the array. Display the updated array in your browser.
// c. Add two more color to the beginning of the array. Display the updated array in your browser.
// d. Delete the first color in the array. Display the updated array in your browser.
// e. Delete the last color in the array. Display the updated array in your browser.
// f. Ask the user at which index he/she wants to add a color & color name. Then add the color to desired 
// position/index. . Display the updated array in your browser.
// g. Ask the user at which index he/she wants to delete color(s) & how many colors he/she wants to delete. Then
// Page 2 of 6Arrays | JAVASCRIPT
// remove the same number of color(s) from user-defined position/index. . Display the updated array in your browser.

const logDiv = document.getElementById("log");

    function logTitle(title) {
      const d = document.createElement("div");
      d.className = "step";
      d.innerHTML = `<h3>${title}</h3>`;
      logDiv.appendChild(d);
      return d;
    }

    function logArray(parent, label, arr) {
      const p = document.createElement("div");
      p.className = "array-box";
      p.textContent = `${label}: [ ${arr.join(", ")} ]`;
      parent.appendChild(p);
    }

    function safePrompt(message, defaultVal = "") {
      const res = prompt(message, defaultVal);
      if (res === null) return null; // user cancelled
      return res.trim();
    }

    function start() {
      logDiv.innerHTML = ""; // clear
      // Initialize
      let colors = ["Red", "Green", "Blue", "Yellow"];
      const step0 = logTitle("Initial array");
      logArray(step0, "Colors", colors);

      // (a) add to beginning
      const stepA = logTitle("a. Add color to beginning");
      const colA = safePrompt("Which color do you want to add to the beginning?");
      if (colA !== null && colA !== "") {
        colors.unshift(colA);
        logArray(stepA, "After unshift", colors);
      } else {
        stepA.appendChild(document.createTextNode("Skipped (no input)."));
        logArray(stepA, "Current array", colors);
      }

      // (b) add to end
      const stepB = logTitle("b. Add color to end");
      const colB = safePrompt("Which color do you want to add to the end?");
      if (colB !== null && colB !== "") {
        colors.push(colB);
        logArray(stepB, "After push", colors);
      } else {
        stepB.appendChild(document.createTextNode("Skipped (no input)."));
        logArray(stepB, "Current array", colors);
      }

      // (c) add two more to beginning
      const stepC = logTitle("c. Add two more colors to the beginning");
      const colC1 = safePrompt("Enter first color to add at beginning:");
      const colC2 = safePrompt("Enter second color to add at beginning:");
      const added = [];
      if (colC1 !== null && colC1 !== "") {
        colors.unshift(colC1);
        added.push(colC1);
      }
      if (colC2 !== null && colC2 !== "") {
        colors.unshift(colC2);
        added.push(colC2);
      }
      if (added.length > 0) {
        logArray(stepC, `Added [${added.join(", ")}] to beginning`, colors);
      } else {
        stepC.appendChild(document.createTextNode("No new colors added.")); 
        logArray(stepC, "Current array", colors);
      }

      // (d) delete first color
      const stepD = logTitle("d. Delete first color");
      if (colors.length > 0) {
        const removedFirst = colors.shift();
        stepD.appendChild(document.createTextNode(`Removed first color: ${removedFirst}`));
        logArray(stepD, "After shift", colors);
      } else {
        stepD.appendChild(document.createTextNode("Array is empty; nothing to remove."));
      }

      // (e) delete last color
      const stepE = logTitle("e. Delete last color");
      if (colors.length > 0) {
        const removedLast = colors.pop();
        stepE.appendChild(document.createTextNode(`Removed last color: ${removedLast}`));
        logArray(stepE, "After pop", colors);
      } else {
        stepE.appendChild(document.createTextNode("Array is empty; nothing to remove."));
      }

      // (f) insert at user-defined index
      const stepF = logTitle("f. Insert color at specified index");
      const idxFraw = safePrompt(`At which index (0 to ${colors.length}) do you want to add a color?`);
      const colorF = safePrompt("What color do you want to add at that index?");
      if (idxFraw !== null && colorF !== null && colorF !== "") {
        const idxF = parseInt(idxFraw, 10);
        if (!isNaN(idxF) && idxF >= 0 && idxF <= colors.length) {
          colors.splice(idxF, 0, colorF);
          logArray(stepF, `After inserting "${colorF}" at index ${idxF}`, colors);
        } else {
          stepF.appendChild(document.createTextNode("Invalid index provided; no change made."));
          logArray(stepF, "Current array", colors);
        }
      } else {
        stepF.appendChild(document.createTextNode("Skipped (missing input)."));
        logArray(stepF, "Current array", colors);
      }

      // (g) delete N colors from specified index
      const stepG = logTitle("g. Delete color(s) from specified index");
      const idxGraw = safePrompt(`At which index (0 to ${Math.max(0, colors.length - 1)}) do you want to start deleting?`);
      const countGraw = safePrompt("How many color(s) do you want to delete from that index?");
      if (idxGraw !== null && countGraw !== null) {
        const idxG = parseInt(idxGraw, 10);
        const countG = parseInt(countGraw, 10);
        if (
          !isNaN(idxG) && !isNaN(countG) &&
          idxG >= 0 && idxG < colors.length &&
          countG > 0
        ) {
          const deleted = colors.splice(idxG, countG);
          stepG.appendChild(document.createTextNode(`Deleted [${deleted.join(", ")}] starting at index ${idxG}.`));
          logArray(stepG, "After deletion", colors);
        } else {
          stepG.appendChild(document.createTextNode("Invalid index or count; no change made."));
          logArray(stepG, "Current array", colors);
        }
      } else {
        stepG.appendChild(document.createTextNode("Skipped (missing input)."));
        logArray(stepG, "Current array", colors);
      }

      // Final summary
      const summary = logTitle("Final array state");
      logArray(summary, "Final colors", colors);
    }

    document.getElementById("startBtn").addEventListener("click", start);

    // Q10.   Write a program to store student scores in an array & sort the array in ascending order using Array’s sort method.


    const scores1 = [320, 450, 210, 500, 405];

    // Display before sorting
    document.getElementById("before").textContent =
      "Before sorting: " + scores1.join(", ");

    // Numeric ascending sort (important: default sort is lexicographic)
    scores1.sort((a, b) => a - b);

    // Display after sorting
    document.getElementById("after").textContent =
      "After sorting (ascending): " + scores1.join(", ");


    // Q11.    Write a program to initialize an array with city names. Copy 3 array elements from cities array to selectedCities array.


    const cities = ["Karachi", "Lahore", "Islamabad", "Peshawar", "Quetta"];
    // copy first three
    const selectedCities = cities.slice(0, 3);
    document.getElementById("out").textContent =
      "Selected Cities: " + selectedCities.join(", ");
    console.log("cities:", cities);
    console.log("selectedCities:", selectedCities);


//     Q12.    Write a program to create a single string from the below mentioned array:
// var arr = [“This ”, “ is ”, “ my ”, “ cat”]; (Use array’s join method)

var arr = ["This ", " is ", " my ", " cat"];
    var str = arr.join("");
    var cleaned = arr.map(s => s.trim()).join(" ");

    document.getElementById("raw").textContent = 'Using join(""): ' + str;
    document.getElementById("cleaned").textContent = 'Trimmed and joined: ' + cleaned;


    // Q13.  Create a new array. Store values one by one in such a way that you can access the values in the order in which they were stored. (FIFO-First In First Out)


    // Create empty queue
    const queue = [];

    // Enqueue items (store values one by one)
    queue.push("first");
    queue.push("second");
    queue.push("third");

    // Display current queue
    document.getElementById("log").innerHTML +=
      "<p>Queue after enqueuing: [" + queue.join(", ") + "]</p>";

    // Dequeue items in FIFO order
    const firstOut = queue.shift(); // "first"
    document.getElementById("log").innerHTML +=
      "<p>Dequeued: " + firstOut + "</p>";

    const secondOut = queue.shift(); // "second"
    document.getElementById("log").innerHTML +=
      "<p>Dequeued: " + secondOut + "</p>";

    document.getElementById("log").innerHTML +=
      "<p>Remaining queue: [" + queue.join(", ") + "]</p>";


    // Q14.  Create a new array. Store values one by one in such a way that you can access the values in reverse order. (Last In- First Out)



    // Create empty stack
    const stack = [];

    // Push items (store values one by one)
    stack.push("first");
    stack.push("second");
    stack.push("third");

    // Display current stack
    document.getElementById("log").innerHTML +=
      "<p>Stack after pushing: [" + stack.join(", ") + "]</p>";

    // Pop items in LIFO order
    const top1 = stack.pop(); // "third"
    document.getElementById("log").innerHTML +=
      "<p>Popped: " + top1 + "</p>";

    const top2 = stack.pop(); // "second"
    document.getElementById("log").innerHTML +=
      "<p>Popped: " + top2 + "</p>";

    document.getElementById("log").innerHTML +=
      "<p>Remaining stack: [" + stack.join(", ") + "]</p>";



    // Q15.  Write a program to store phone manufacturers (Apple, Samsung, Motorola, Nokia, Sony & Haier) in an array. Display the following dropdown/select menu in your browser using document.write() method:


    const manufacturers = [
      "Apple",
      "Samsung",
      "Motorola",
      "Nokia",
      "Sony",
      "Haier"
    ];

    // Build <select> markup
    let selectHTML = '<label for="phones">Choose a phone manufacturer: </label>';
    selectHTML += '<select id="phones" name="phones">';
    selectHTML += '<option value="" disabled selected>-- Select --</option>';
    manufacturers.forEach(m => {
      selectHTML += `<option value="${m.toLowerCase()}">${m}</option>`;
    });
    selectHTML += '</select>';

    // Output using document.write()
    document.write('<h2>Phone Manufacturers</h2>');
    document.write(selectHTML);

    