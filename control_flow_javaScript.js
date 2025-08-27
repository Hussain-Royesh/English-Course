let isloggedIn = true;
let message;
let userRole= "admin";
if(isloggedIn){
	if(userRole ==="admin"){
		message ="Welcome Admin, you have full access";
	}
	else if(userRole ==="User"){
		message ="Welcome User";
	
	}
	else{
		message ="Welcome Guest";
	}
}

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