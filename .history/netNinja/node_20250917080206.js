//to run files do it in the terminal by
//node <filename>  eg

const name = "Mario";
console.log(name);

//for functions
const greet = (name1) => {
    console.log(`Hey ${name1}! So good to see you.`);
}

greet('Claire');
greet('Marianna');
greet("Gabby");

//Global Object- it's given freely to us
//In the browser it's window
//In node it's global
//It has so many functions, the way to get it is by running 'global' in the terminal
//to get the directory and file name
console.log(__dirname);
console.log(__filename);

//Modules and require
//Basically used to import data from one file to another
//To import, go to the file that is importing and write this:
//syntax
//const var = require("/filename");

//But that won't work fully(because you can't access the variables in each other file) without exporting hence
//to the file all where all is being gotten
//syntax
//module.exports = var;


//server
//creating
const http = require('http');
const server = http.createServer(req, res) => {
    console.log('request made');  //this represents the request hence it can be req(this is the request object)
}

//make the server listen to requests
server.listen(3000, 'localhost', () => {
    console.log('listening for requests on port 3000');
})

