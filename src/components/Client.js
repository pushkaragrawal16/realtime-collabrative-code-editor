import React from "react";
import Avatar from "react-avatar";
import './Client.css';
const Client = ({ username }) => {
  return (
    <div className="client">
      <Avatar
        name={username}
        size="42"
        round={true}
        color={Avatar.getRandomColor('sitebase', ['red', 'green'])}
      />

      <span className="client-name">
        {username}
      </span>
    </div>
  );
};

export default Client;