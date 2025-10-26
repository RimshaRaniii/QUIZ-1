
const simulateAPI = async () => {
  try {

    const result = await new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve("Data fetched successfully");
  ;
      }, 3000); 
    });

    console.log(result); 
  } catch (error) {
    console.error("Error:", error); 
  }
};


simulateAPI();
