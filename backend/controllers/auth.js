const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const dotenv = require("dotenv");

dotenv.config();


// Signup Controller for Registering USers
exports.signUp = async (req,res) => {
    try{
        // data fetch from request Body
        const {
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
        } = req.body;
        // validate the data
        if(!firstName || !lastName || !email || !password || !confirmPassword ){
            return res.status(403).json({
                success: false,
                message : "All fields are required",
            });
        }
        // match both the password
        if(password !== confirmPassword){
            return res.status(400).json({
                success : false,
                message : 'Password and ConfirmPassword Value does not match, Please try again.'
            });
        }
    
        // check user already exist or Not
        // findOne will return null or document related to email
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                success: false,
                message : 'User is already registered',
            });
        }

    
        // Hash Password
        const hashedPassword = await bcrypt.hash(password,10);


        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            image: `https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`,
        })
    
        // return res
        return res.status(200).json({
            success: true,
            message: 'User is registered successfully',
            user,
        });

    } catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message: 'User cannot be registered successfully. Please try again. ',
        })
    }

}


exports.login = async (req,res) => {
    try{
        // get data from req.body
        const {email,password} = req.body;

        // validation data
        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: 'Please Fill up All the Required Fields',
            });
        }
        // user check user exist or not
        const user = await User.findOne({email}).select("+password");;
        if(!user){
            return res.status(401).json({
                success : false,
                message : "User is not registered  , please signup first",
            })
        }

        // password match through compare function
        if(await bcrypt.compare(password,user.password)){

            // generate JWT token 
            const payload = {
                email : user.email,
                id : user._id,
            }
            const token = jwt.sign(payload, 
                                process.env.JWT_SECRET, 
                                {
                                expiresIn:"2h",
                                }
                            );

            user.token = token;
            user.password = undefined;

            // create cookie and send respone
            const options = {
                expiresIn : new Date(Date.now()+ 3*24*60*60*1000),
                httpOnly : true,
            }

            res.cookie("token",token,options).status(200).json({
                success : true,
                token,
                user,
                message : 'Logged in Successfully',
            })
            
        }else{
            return res.status(401).json({
                success : false,
                message : "Password is incorrect",
            });
        }
    }catch (error) {
        console.log(error);
        // Return 500 Internal Server Error status code with error message
        return res.status(500).json({
            success : false,
            message : 'Login Failed, Please try agian',
        })
    }
}


exports.getMe = async (req, res) => {
  try {
    console.log('first');
    const user = await User.findById(req.user.id);

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        preferences: user.preferences,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};