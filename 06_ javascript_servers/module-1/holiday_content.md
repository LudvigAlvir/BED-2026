# Module 1: JavaScript outside the browser — Node.js

> Work through the steps in order, at your own pace. If you get stuck (installation problems, errors, questions), send a message to a classmate or teacher for assistance.

## What you will learn

By the end of this lesson you should be able to:

- Install Node.js and run a JavaScript program from the terminal.
- Explain the difference between running JavaScript **in the browser** and running it **with Node.js**.
- Explain _why_ some code only works in one of them (runtimes, security, history).
- Read, write and create files on your computer using Node's `fs` module.

## How this lesson works

You will **try things first and read the theory afterwards**. When a task asks you to guess what will happen, make a guess before you run the code.

If you get stuck on any task, check the example solutions in the [`solutions/`](./solutions/) folder. Try on your own first.

| Step | Topic                         |
| ---- | ----------------------------- |
| 1    | Install Node.js               |
| 2    | Your first Node program       |
| 3    | Old tasks, new tool           |
| 4    | Browser vs Node               |
| 5    | Theory: what is a runtime?    |
| 6    | Theory: a short history of JS |
| 7    | Working with files            |
| 8    | Task: sum and average         |

---

## Step 1: Install Node.js

Node.js is a program that runs JavaScript **outside the browser**, directly on your computer.

Go to <https://nodejs.org> and follow the instructions there to install it.

---

## Step 2: Your first Node program

First, check that Node is installed. Open a terminal and run:

```bash
node -v
```

You should see a version number, for example `v24.13.0`. If you get an error instead, go back to Step 1.

Next, a sanity check: if this small program runs, your installation works.

1. Create a folder for this module and open it in VS Code.
2. Create a file called `hello.js`:

```js
console.log("Hello from Node.js!");
```

3. In the terminal, in the same folder, run:

```bash
node hello.js
```

You should see the output **in the terminal**, not in a browser console. There is no HTML file and no browser. Node is running your JavaScript directly.

> **Tip:** In the terminal, press the **↑ arrow** to get your last command back. You will run `node something.js` a lot.

---

## Step 3: Old tasks, new tool

You have already used JavaScript in the browser. Now you will use it in a new place. Make one file for each task (`task-1.js`, `task-2.js`, `task-3.js`) and run it with `node task-1.js` and so on.

**Task 1**
Create two variables with a number in each. Log out the two numbers added together.

**Task 2**
Create an array with a few values. Loop over the array and log out every value.

**Task 3**
Create an array of numbers. Add all the numbers together and log out the sum.

---

## Step 4: Browser vs Node

In this step you will run the same code in the browser and in Node, and compare the results. Before you run each task, think about whether you expect it to work.

Make a new folder for this step.

**Task 1**
Create `index.html` with an `<h1>` and a script tag that loads `task-1.js`. In `task-1.js`, use `document.querySelector` to change the text of the `<h1>`.

1. Open `index.html` with Live Server. Does it work?
2. Run `node task-1.js` in the terminal. Does it work? What does the error say?

**Task 2**
Create a file `secret.txt` with a sentence in it. Create `task-2.js` that reads the file and logs out the content:

```js
const fs = require("node:fs");

const text = fs.readFileSync("secret.txt", "utf8");
console.log(text);
```

How the code works:

- `require("node:fs")` loads `fs` (short for _file system_). It comes built into Node, so there is nothing to install.
- `fs.readFileSync` reads a file and gives you the content. It takes two parameters:
  1. **The file to read:** `"secret.txt"`. This is a path, and Node looks for it starting from the folder your terminal is in.
  2. **The encoding:** `"utf8"`. A file is stored on your computer as bytes (numbers), not as text. The encoding tells Node how to turn those bytes into text. UTF-8 is the standard encoding for text files, and it supports letters like æ, ø and å. Without an encoding, Node gives you the raw bytes, called a `Buffer`, instead of a string.

Now test it:

1. Run `node task-2.js`. Does it work?
2. Change the script tag in `index.html` to load `task-2.js` and open it in the browser. Does it work? What does the error say?
3. Remove `"utf8"` from `readFileSync` and run `node task-2.js` again. What is different?

---

## Step 5: Theory — what is a runtime?

In Step 4 you saw that **the language is the same**, but **what you have access to is different**.

### Engine and runtime

The **JavaScript engine** runs the language itself: variables, loops, functions, arrays and so on. Chrome and Node.js use the same engine, called **V8**.

A **runtime** is the engine **plus** extra tools that the environment gives you. The browser and Node are two different runtimes:

- The **browser** has a web page, so it gives you `document` to work with the page.
- **Node** runs on your computer, so it gives you `fs` (short for _file system_) to read and write files.

That's why `document` didn't work in Node (there is no web page) and `fs` didn't work in the browser. The language was the same in both. The tools were different.

### Why can't the browser read files? Security.

Imagine if any website you visit could read the files on your computer. The browser runs code from strangers on the internet, so it keeps JavaScript in a **sandbox** with no access to your files.

Node runs code **you chose to run**, like any other program on your computer, so it has access to your files.

### Why run JavaScript outside the browser?

- **Servers:** a server needs to read files, talk to databases and handle requests. This is what this course is about.
- **Tools:** many developer tools, like Vite and Prettier, are JavaScript programs that run on Node.
- **Scripts:** automating tasks like renaming files or processing data.

---

## Step 6: Theory — a short history of JavaScript

| Year   | What happened                                                                          |
| ------ | -------------------------------------------------------------------------------------- |
| 1995   | JavaScript is created at Netscape to make web pages interactive.                       |
| 1997   | The language is standardised as **ECMAScript**, so all browsers run the same language. |
| 2008   | Google Chrome is released with the **V8** engine, which makes JavaScript much faster.  |
| 2009   | **Node.js** is created, using V8 to run JavaScript outside the browser.                |
| 2015   | **ES6** adds `let`/`const`, arrow functions, classes and `import`/`export`.            |
| 2016 → | A new version of JavaScript every year.                                                |

### Why does this matter?

You will work with code written at different times. Older code often uses `var` instead of `let`/`const`, and `require` instead of `import`:

```js
// You will see both examples in this course

// Older Node code
const fs = require("fs");

// Modern Node code
import fs from "node:fs";
```

Node also has different versions. Code that works on your computer might not work on a server with an older version, so projects need to keep track of which version they use.

---

## Step 7: Working with files

In Step 4 you read a file with `fs.readFileSync`. Now you will also create files. The Node documentation for `fs` is here: <https://nodejs.org/api/fs.html>.

Make a new folder for this step, and copy [`notes.txt`](./notes.txt) into it.

**Task 1**
Read `notes.txt` and log out the content.

**Task 2**
Use `fs.writeFileSync` to create a file called `output.txt` with some text in it. Run the program, then check that the file was created.

`fs.writeFileSync` works much like `readFileSync`. The first parameter is the file to write to, and the second is the text to write into it. If the file doesn't exist, Node creates it.

**Task 3**
Read `notes.txt`, change all the text to uppercase, and save it to a new file called `notes-upper.txt`.

> **Getting `ENOENT: no such file or directory`?** Node looks for files in the folder your terminal is in. Check that you're in the same folder as the file.

---

## Step 8: Task — sum and average

Do this task on your own first.

Copy [`numbers.txt`](./numbers.txt) into a new folder. It contains a list of numbers, separated by commas:

```
14,22,8,31,5,19,27,10,26,18
```

Write a program `numbers.js` that reads `numbers.txt`, finds the **sum** and the **average** of the numbers, and writes them to a new file called `result.txt`.

### Expected output

Use this to check your own solution. `result.txt` should contain:

```
Sum: 180
Average: 18
```

### Peer discussion

When you're done, share your solution with a classmate. What did they do differently from you?

---

## Summary

- JavaScript is the same language everywhere, but **the runtime** decides what you have access to.
- The **browser** gives you the web page (`document`), but can't access your files.
- **Node.js** gives you access to your computer (`fs`). That's what we need to build servers.
- `fs.readFileSync` reads files and `fs.writeFileSync` creates files.
