// infer type
// let userName = "ajmal";
// userName = 23

// defining type
// let userName: string = "Mohammed Ajmal";
// let subsribers: number = 30000;
// let isActive: boolean = true;
// let skills: string[] = ["JS", "CSS", "TS"];
// let count: number[] = [1, 2, 3];
// let emptyArray: [] = [];
// let userDetails: { name: string; age: number,  weight: number} = {
//     name: "Mohammed Ajmal",
//     age: 20,
//     weight: 65,
// }

// interface
// interface Details {
//     name: string;
//     age: number;
//     weight: number;
//     getName: () => void;
// }

// let userDetails: Details = {
//     name: "Mohammed Ajmal",
//     age: 20,
//     weight: 65,
//     getName() {
//         console.log(this.name);
//     },
// };

// Type
// type Details = {
//     name: string;
//     age: number;
//     weight: number;
//     getName: () => void;
// }

// let userDetails: Details = {
//     name: "Mohammed Ajmal",
//     age: 20,
//     weight: 65,
//     getName() {
//         console.log(this.name);
//     },
// };

// Union / Optional 

// let skills: (string|number|boolean)[] = ["JS", "CSS", "TS", 20, 19, true, false];

// type Details = {
//     name: string;
//     age: number;
//     weight: number;
//     getName?: () => void;
// }

// let userDetails: Details = {
//     name: "Mohammed Ajmal",
//     age: 20,
//     weight: 65,
// };

// function getUserName(userDetail:Details): string {
//     return userDetail.name;
// }

// const newValue = getUserName(userDetails);
// newValue.length;

// function getName({ name, age }: {name: string, age: number}) {
//     return name;
// }
// getName({ name: "Mohammed Ajmal", age: 20})

// function returnNothing (userDetail: Details): void {
//     console.log(userDetail.name); // just log the name and doesn't return nothing
// }
// returnNothing(userDetails);

// Named Types
type StatusType = "pendign" | "completed" | "failed"; // we can use both object and string when using types
type ToggleSwitch = "on" | "off";

interface Status1 {
    
}

let currentStatus: StatusType = "completed";
let toggleSwitch: ToggleSwitch = "off"