let usertype ="Userfs";
let userCategory;

switch(usertype){
	case "subscriber":
	userCategory ="General Subscriber";
	break;
	case "Admin":
	userCategory ="Administrator";
	break;
	case "User":
	userCategory="General User";
	break;
	default:
	userCategory ="Unkown Users";
}
console.log(userCategory)

// let isLoggedIn = false;
// let userRole ="admin";
// let userMessage;


// if (isLoggedIn) {

//     if (userRole === "admin") {
//         userMessage = "Welcome, Admin!";
//     } else {
//         userMessage = "Welcome, User!";
//     }
// } else {
//     userMessage = "Please log in to access the system.";
// }
// console.log(userMessage)
// let isloggedIn = false;
// let message;
// let userRole= "admin";
// if(isloggedIn){
// 	if(userRole ==="admin"){
// 		message ="Welcome Admin, you have full access";
// 	}
// 	else (userRole ==="User"){
// 		message ="Welcome User";
	
// 	}
// 	else{
// 		message ="Welcome Guest";
// 	}
// }

// let UserRole = "Admin";	
// let AccessLevel;
// if(UserRole === "Admin"){
// 	AccessLevel ="you are Granded FULLAccess!!!"
// }
// else if (UserRole ===' User'){
// 	AccessLevel =" lIMITED ACCESS WERE GIVEN"
// }
// else{
// 	AccessLevel="you are not Granded access"
// }

// console.log("Access Level", AccessLevel)