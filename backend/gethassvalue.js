import bcrypt from "bcryptjs";
let test = "owner123"

console.log(await bcrypt.hash(test, 10))