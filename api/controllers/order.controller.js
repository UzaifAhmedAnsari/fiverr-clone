import createError from "../utils/createError.js";
import Order from "../models/order.model.js";
import Gig from "../models/gig.model.js";

export const createOrder = async (req, res, next) => {
  try {
    const gig = await Gig.findById(req.params.gigId);

    if (!gig) {
      return next(createError(404, "Gig not found to create order!"));
    }

    const newOrder = new Order({
      gigId: gig._id,
      img: gig.cover,
      title: gig.title,
      buyerId: req.userId, 
      sellerId: gig.userId, 
      price: gig.price,
      isCompleted: true,
      payment_intent: "dummy_payment_intent_" + Date.now(),
    });

    const savedOrder = await newOrder.save();

    await Gig.findByIdAndUpdate(gig._id, {
      $inc: { sales: 1 },
    });

    res.status(201).send(savedOrder);
  } catch (err) {
    console.error("Error creating order directly:", err);
    next(err);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({
      ...(req.isSeller ? { sellerId: req.userId } : { buyerId: req.userId }),
      isCompleted: true,
    });
    res.status(200).send(orders);
  } catch (err) {
    next(err);
  }
};