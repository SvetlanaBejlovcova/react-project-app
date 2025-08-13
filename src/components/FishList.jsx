import React, { useState } from "react";

const FishList = (props) => {
  const handleDelete = (fish) => {
    props.onDelete(fish);
  };

  return (
    <li
      key={props.id}
      className="list-group-item list-group-item-warning rounded-3"
    >
      {props.name} - {props.type}
      <button
        className="btn-delete btn btn-outline-danger btn-sm ms-3 rounded-4"
        title="Delete fish"
        onClick={() => handleDelete(props.fish)}
      >
        X
      </button>
    </li>
  );
};
export default FishList;
