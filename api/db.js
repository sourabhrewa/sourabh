const mongoose= require('mongoose')

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.URI);
    console.log('mongo db connected\n'+conn.connection.host);
      console.log("Connected DB:", conn.connection.name);
  } catch (error) {
    console.log(error.message);
  
  }
};

module.exports = connectDB;


// WL6tjgVP2V1vFHSy

// mongodb+srv://sourabhsinghgsc_db_user:WL6tjgVP2V1vFHSy@cluster0.mzgptwa.mongodb.net/?appName=Cluster0