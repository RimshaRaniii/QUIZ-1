
const fetchUserData = async () => {

  const user = await new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: "John", age: 22 });
    }, 2000); 
  });

 
  console.log(`User Loaded: ${user.name}, Age ${user.age}`);
};


fetchUserData();
