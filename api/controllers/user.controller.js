import User from "../models/user.model.js";
import createError from "../utils/createError.js";


export const deleteUser = async (req, res, next) => {
    const userToDeleteId = req.params.id;
    try{
        const user = await User.findById(userToDeleteId)

        if (req.userId !== user._id.toString()) {
      return next(createError(403, "You can delete only your account!"));
    }
      await User.findByIdAndDelete(userToDeleteId);
      res.status(200).send("User has been deleted.");

    }catch(err){
        next(err);
    }
};

export const getUser = async (req, res, next) => {
    const userId = req.params.id;
    
    try{
        const user = await User.findById(userId);
        if (!user) return next(createError(404, "User not found!"));

        const { password, ...info } = user._doc;
        res.status(200).send(info);
    } catch (err) {
        next(err);
    }
};