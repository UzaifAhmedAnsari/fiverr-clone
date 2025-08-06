import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import newRequest from "../utils/newRequest";
import getCurrentUser from "../utils/getCurrentUser";
import "./Message.scss";

const Message = () => {
  const { id } = useParams();
  const currentUser = getCurrentUser();
  const queryClient = useQueryClient();

  const {
    isLoading: isLoadingConversation,
    error: errorConversation,
    data: conversationData,
  } = useQuery({
    queryKey: ["conversation", id],
    queryFn: () =>
      newRequest.get(`/conversations/single/${id}`).then((res) => {
        return res.data;
      }),
  });

  const otherUserId = conversationData
    ? currentUser.isSeller
      ? conversationData.buyerId
      : conversationData.sellerId
    : null;

  const {
    isLoading: isLoadingOtherUser,
    error: errorOtherUser,
    data: otherUserData,
  } = useQuery({
    queryKey: ["otherUser", otherUserId],
    queryFn: () =>
      newRequest.get(`/users/${otherUserId}`).then((res) => {
        return res.data;
      }),
    enabled: !!otherUserId,
  });

  const {
    isLoading: isLoadingMessages,
    error: errorMessages,
    data: messagesData,
  } = useQuery({
    queryKey: ["messages", id],
    queryFn: () =>
      newRequest.get(`/messages/${id}`).then((res) => {
        return res.data;
      }),
  });

  const mutation = useMutation({
    mutationFn: (message) => {
      return newRequest.post(`/messages`, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["messages"]);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({
      conversationId: id,
      desc: e.target[0].value,
    });
    e.target[0].value = "";
  };

  return (
    <div className="message">
      <div className="container">
        <span className="breadcrumbs">
          <Link to="/messages">Messages</Link> &gt;{" "}
          {isLoadingOtherUser
            ? "Loading User..."
            : errorOtherUser
            ? "Error"
            : otherUserData?.username?.toUpperCase() || "UNKNOWN USER"}
          &gt;
        </span>

        {isLoadingMessages || isLoadingConversation || isLoadingOtherUser ? (
          "Loading..."
        ) : errorMessages || errorConversation || errorOtherUser ? (
          "Something went wrong!"
        ) : (
          <div className="messages">
            {messagesData.map((m) => (
              <div
                className={m.userId === currentUser._id ? "owner item" : "item"}
                key={m._id}
              >
                <img
                  src={
                    m.userId === currentUser._id
                      ? currentUser.img || "/img/noavatar.jpg"
                      : otherUserData?.img || "/img/noavatar.jpg"
                  }
                  alt=""
                />
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        )}
        <hr />
        <form className="write" onSubmit={handleSubmit}>
          <textarea type="text" placeholder="write a message"></textarea>
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default Message;
