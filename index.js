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
