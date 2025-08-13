import React, { useState } from "react";

function FishForm({ data, onAdd }) {
  const [newFish, setNewFish] = useState({
    id: data.length > 0 ? Math.max(...data.map((fish) => fish.id)) + 1 : 1,
    name: "",
    type: "small",
  });
  const [valid, setValid] = useState(false);

  const validateData = (fish) => {
    if (fish.name.trim() === "") {
      setValid(false);
    } else {
      setValid(true);
    }
  };
  const resetNewFish = () => {
    const temp = { id: newFish.id + 1, name: "", type: "small" };
    setNewFish(temp);
    setValid(false);
  };

  const handleChange = (event) => {
    const source = event.target.name;
    const val = event.target.value;
    let updatedFish;
    switch (source) {
      case "text-name": {
        updatedFish = { ...newFish, name: val };
        break;
      }
      case "radio-type": {
        updatedFish = { ...newFish, type: val };
        break;
      }
      default:
        break;
    }
    setNewFish(updatedFish);
    validateData(updatedFish);
  };

  return (
    <div className="fish-form mt-3">
      <div className="row d-flex align-items-center justify-content-start mt-3 text-center">
        <div className="col-auto">
          <label htmlFor="name">name</label>
          <input
            className="rounded-3 mx-3 mt-4"
            type="text"
            name="text-name"
            id="text-name"
            placeholder="Enter name of your fish"
            value={newFish.name}
            onChange={handleChange}
          />
        </div>
        <div className="col-auto">
          <label htmlFor="radio-type">type of fish</label>
          <div>
            <input
              className="mx-3 mt-1"
              type="radio"
              value="small"
              name="radio-type"
              checked={newFish.type === "small"}
              onChange={handleChange}
            />{" "}
            small
            <input
              className="mx-3"
              type="radio"
              value="big"
              name="radio-type"
              checked={newFish.type === "big"}
              onChange={handleChange}
            />{" "}
            big
          </div>
        </div>
        <div className="col-auto">
          <button
            className="btn btn-outline-success rounded-3 mx-3 mt-4"
            disabled={!valid}
            onClick={() => {
              onAdd(newFish);
              resetNewFish();
            }}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default FishForm;
