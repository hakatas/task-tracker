const rl_sync = require("readline-sync");
const task = require("./task");

function main () {

    let value_list = [];
    let match;

    var input = rl_sync.question(">> Please write command with task-tracker.\n For example: task-cli add \"Buy groceries\"\n");

    const regex = /"([^"]+)"|(\S+)/g;

    while ((match = regex.exec(input)) !== null) {
        value_list.push(match[1] ?? match[2]);
    }
    
    let desc = value_list[2];
    let command = value_list[1];

    switch (command){
        case "add":
            
            const new_task = new task(Date.now(),desc); 
            console.log("Success!!");

    } 

}

main();

