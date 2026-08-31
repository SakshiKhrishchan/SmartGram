const router=require('express').Router();const Receipt=require('../models/Receipt');const {protect}=require('../middleware/authMiddleware');
router.get('/my',protect,async(req,res,next)=>{try{res.json({success:true,data:{receipts:await Receipt.find({userId:req.user._id}).populate({path:'paymentId',populate:'propertyId'}).sort('-createdAt')}})}catch(e){next(e)}}); module.exports=router;
