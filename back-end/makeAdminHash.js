// makeAdminHash.js
import bcrypt from "bcryptjs";

const password = "lekHaz@123";

const run = async () => {
  const hash = await bcrypt.hash(password, 10);
  console.log("Hash for lekHaz@123:\n", hash);
};

run();
