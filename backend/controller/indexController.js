function verifyUserController(req, res){

    const user = req.user;

    if (user){
        res.status(200).json({
            message:"user verified successfully",
            user: { id: user.id, role: user.role },  // Added user data for consistency
        });

    }else {
        res.status(401).json({
            message: "user is not authenticated",
        });
    }

}
module.exports ={
    verifyUserController,
};