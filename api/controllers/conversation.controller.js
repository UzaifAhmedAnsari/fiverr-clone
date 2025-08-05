import createError from "../utils/createError.js";
import Conversation from "../models/conversation.model.js";


export const createConversation = async (req, res, next) => {

  console.log("\n--- createConversation START ---");
  console.log("Request Body (req.body):", req.body);
  console.log("Request User ID (req.userId):", req.userId);
  console.log("Is Seller (req.isSeller):", req.isSeller);


  if (!req.body.to) {
    console.error("Error: req.body.to is missing in createConversation.");
    return next(createError(400, "Recipient ID (to) is required."));
  }

  const conversationId = req.isSeller
    ? req.userId + req.body.to
    : req.body.to + req.userId;

  console.log("Generated Conversation ID:", conversationId);

  try {
    const existingConversation = await Conversation.findOne({ id: conversationId });

    if (existingConversation) {
      console.log("Existing conversation found:", existingConversation.id);
      console.log("--- createConversation END (Existing) ---\n");
      return res.status(200).send(existingConversation);
    }

    const newConversation = new Conversation({
      id: conversationId,
      sellerId: req.isSeller ? req.userId : req.body.to,
      buyerId: req.isSeller ? req.body.to : req.userId,
      readBySeller: req.isSeller,
      readByBuyer: !req.isSeller,
    });

    const savedConversation = await newConversation.save();
    console.log("New conversation created and saved:", savedConversation.id);
    console.log("--- createConversation END (New) ---\n");
    res.status(201).send(savedConversation);
  } catch (err) {
    console.error("Error in createConversation controller:", err);
    console.log("--- createConversation END (Error) ---\n"); 
    next(err);
  }
};


export const updateConversation = async (req, res, next) => {
  try {
    const updatedConversation = await Conversation.findOneAndUpdate(
      { id: req.params.id },
      {
        $set: {
          ...(req.isSeller ? { readBySeller: true } : { readByBuyer: true }),
        },
      },
      { new: true }
    );

    res.status(200).send(updatedConversation);
  } catch (err) {
    console.error("Error in updateConversation controller:", err);
    next(err);
  }
};


export const getSingleConversation = async (req, res, next) => {
  console.log("\n--- getSingleConversation START ---"); 
  console.log("Fetching single conversation with ID:", req.params.id);
  try {
    const conversation = await Conversation.findOne({ id: req.params.id });
    if (!conversation) {
      console.log("Conversation not found for ID:", req.params.id);
      console.log("--- getSingleConversation END (Not Found) ---\n"); 
      return next(createError(404, "Not found!"));
    }
    console.log("Single conversation found:", conversation.id);
    console.log("--- getSingleConversation END (Found) ---\n"); 
    res.status(200).send(conversation);
  } catch (err) {
    console.error("Error in getSingleConversation controller:", err);
    console.log("--- getSingleConversation END (Error) ---\n"); 
    next(err);
  }
};


export const getConversations = async (req, res, next) => {
  console.log("\n--- getConversations START ---");
  try {
    const conversations = await Conversation.find(
      req.isSeller ? { sellerId: req.userId } : { buyerId: req.userId }
    ).sort({ updatedAt: -1 });
    console.log("Conversations found for user:", conversations.length);
    console.log("--- getConversations END ---\n");
    res.status(200).send(conversations);
  } catch (err) {
    console.error("Error in getConversations controller:", err);
    console.log("--- getConversations END (Error) ---\n");
    next(err);
  }
};