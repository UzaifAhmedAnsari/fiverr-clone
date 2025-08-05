import Gig from "../models/gig.model.js";
import createError from "../utils/createError.js";

export const createGig = async (req, res, next) => {
  if (!req.isSeller)
    return next(createError(403, "Only sellers can create a gig!"));

  const newGig = new Gig({ userId: req.userId, ...req.body });

  try {
    const savedGig = await newGig.save();
    res.status(201).json(savedGig);
  } catch (err) {
    console.error("Error creating gig:", err);
    if (err.name === "ValidationError") {
      console.error("Mongoose Validation Errors details:", err.errors);
    }
    next(err);
  }
};

export const deleteGig = async (req, res, next) => {
  const gigIdToDelete = req.params.id;

  try {
    const gig = await Gig.findById(gigIdToDelete);

    if (gig.userId !== req.userId)
      return next(createError(403, "You can delete only your gig!"));

    await Gig.findByIdAndDelete(gigIdToDelete);
    res.status(200).send("Gig has been deleted!");
  } catch (err) {
    next(err);
  }
};

export const getGig = async (req, res, next) => {
  const gigId = req.params.id;
  try {
    const gig = await Gig.findById(gigId);
    if (!gig) return next(createError(404, "Gig not found!"));
    res.status(200).send(gig);
  } catch (err) {
    next(err);
  }
};

export const getGigs = async (req, res, next) => {
  const q = req.query;

  console.log("Incoming getGigs query:", q);

  const filters = {
    ...(q.userId && { userId: q.userId }),
    ...(q.cat && { cat: q.cat }),
    ...((q.min || q.max) && {
      price: { ...(q.min && { $gt: q.min }), ...(q.max && { $lt: q.max }) },
    }),
    ...(q.search && { title: { $regex: q.search, $options: "i" } }),
  };

  console.log("Constructed filters for getGigs:", filters);

  try {
    const gigs = await Gig.find(filters).sort({ [q.sort]: -1 });

    console.log("Gigs found in backend:", gigs);

    res.status(200).send(gigs);
  } catch (err) {
    
    console.error("Error fetching gigs in backend:", err);

    next(err);
  }
};
