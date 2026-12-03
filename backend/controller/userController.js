import user from "../model/userModel.js"
import bcrypt from 'bcryptjs'

export const submitForm = async (req,res)=>{

    try{
        const {name,password,email} = req.body

        if(!name || !password || !email){
            return res.status(400).json({
                message:"Some fields are missing",
                success:false
            })
        }

        const u = await user.findOne({email})

        if(u){
            return res.status(400).json({
                message:"This User already registered",
                success:false
            })
        }

        const hashedPassword = await bcrypt.hash(password,10)

        u = await user.create({
            name,
            password:hashedPassword,
            email
        });

        

        return res.status(201).json({
            message:"Form successfully submitted",
            success:true,
            u
        });

    }catch(error){
        console.log(error);
        return res.status(500).json({
            message:"Backend server error",
            success: false
        });
    }

}