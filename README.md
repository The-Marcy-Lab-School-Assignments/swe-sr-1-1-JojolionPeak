# swe-sr-1-1

Welcome to your first short response assignment! If the code that you write is what gets your foot in the door for a job interview, how you communicate is what will get you the job. So, treat these assignments seriously! Write your responses as if you were planning on publishing them in a blog for the world to see (and, if you're confident, actually publish them!).

## Setup

For guidance on setting up and submitting this assignment, refer to the Marcy lab School Docs How-To guide for [Working with Short Response and Coding Assignments](https://marcylabschool.gitbook.io/marcy-lab-school-docs/how-tos/working-with-assignments#how-to-work-on-assignments).

Here are some useful commands to remember.

```sh
npm i                   # install dependencies
git checkout -b draft   # switch to the draft branch before starting

git add -A              # add a changed file to the staging area
git commit -m 'message' # create a commit with the changes
git push                # push the new commit to the remote repo
```

## Prompt

Imagine you are teaching a brand new programmer a brief lesson about functions and function calls. Your lesson should have the following components:

* A technical definition ("According to MDN, a function is...").
* An explanation of the concept with an analogy ("You can think of a function a ...")
* An example of the syntax for an arrow function using a JavaScript code block (triple backticks)
* An explanation of the syntax using the terms **arrow function**, **parameter**, **code block**, **return statement**, and **call/invoke**.

Below, we've provided an outline for your response but feel free to modify it as you see fit.

### Response

## Technical Definition

A Function is a subprogram that can be called by code within a program. According to MDN, functions have two main parts:


  >- Parameters that you pass values into when you call the function.
  >- Block of code where you give your computer instructions for what to do while the function is running.

Together, these two components of a function can be used to **return** a value or set of values.

  ## Analogy

Functions are similar to **To-Do lists** because, just like a To-Do list, the function will execute the body of code inside of it, and allow you to just **call** the function and give your computer that list so that you don't have to keep typing out the same code and being repetitive.


 ## Arrow function example:

```js
const personMaker = (name, age, location, hobby) => {
// func takes in name, age, location, and hobby as input
    const person = {
// creates a person object to recieve these values
        name: name,
        age: age,
        location: location,
        hobby: hobby
// adds  key: value pairs to the objects
    };
    console.log(`Howdy ${person["name"]}, how are you doing?`);
    return;
// logs a message then returns out of the function
};

personMaker("Jojo", 21, 'NYC', 'One Piece');
// func call with inputs

```

 ## Line by Line Explanation

- On **Line 1**, the programmer declared the function using **arrow syntax** and gave it parameters. Enter the code block of the function.
    - **Arrow syntax** looks like this `const funcName = (param) => {}`
    - What's inside the **curly braces** is called a **code block**
- On **Line 3**, the programmer created their person object. Enter the code block of the **object**.
- On **Lines 5-9**, the programmer created **keys** that have the same names and values as the **parameters**. Exits object code block.
- On **Lines 10-11**, the programmer logged a message using a key: value pair in the person object and string interpolation, and used a return statement to back out of the function. Exits the function code block.
- On **Line 16**, the programmer called the **arrow function**: `createPerson` and gave the function values for all it's **parameters** to test their function.
