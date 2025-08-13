import { useState } from "react";
import "./App.css";
import rawData from "./fishData.json";
import FishList from "./components/FishList";
import FishForm from "./components/FishForm";

function App() {
  const [listOfFishes, setListOfFishes] = useState(rawData.fishes);
  const [activeTab, setActiveTab] = useState(1);
  const [width, setWidth] = useState(1);
  const [length, setLength] = useState(1);
  const [height, setHeight] = useState(1);
  const [validDimensions, setValidDimensions] = useState(false);

  const handleDeleteFish = (fishToRemove) => {
    setListOfFishes(listOfFishes.filter((fish) => fish !== fishToRemove));
  };

  const handleAdd = (fishToAdd) => {
    setListOfFishes([...listOfFishes, fishToAdd]);
  };

  const handleOnChange = (event) => {
    const small = listOfFishes.filter((fish) => fish.type === "small");
    const big = listOfFishes.filter((fish) => fish.type === "big");
    const requirements = small.length * 10 + big.length * 20;

    const source = event.target.name;
    const val = event.target.value;
    let tempWidth = width;
    let tempLength = length;
    let tempHeight = height;
    switch (source) {
      case "width": {
        setWidth(parseInt(val));
        tempWidth = parseInt(val);
        break;
      }
      case "length": {
        setLength(parseInt(val));
        tempLength = parseInt(val);
        break;
      }
      case "height": {
        setHeight(parseInt(val));
        tempHeight = parseInt(val);
        break;
      }
      default:
        break;
    }

    const plan = (tempWidth * tempLength * tempHeight) / 1000;
    if (plan < requirements) {
      setValidDimensions(false);
    } else {
      setValidDimensions(true);
    }
  };

  const handleApproval = () => {
    alert("Aquarium approved!");
  };

  return (
    <div className="page-container">
      <h1 className="text-center font-monospace fw-bolder text-primary-emphasis">
        Aquarium dimension planning app
      </h1>
      <div className="page-toggler">
        <button
          className={`toggler-btn btn btn-outline-primary rounded-3 me-3 mt-3 ${
            activeTab === 1 ? "active" : ""
          }`}
          name="list-of-fishes"
          onClick={() => {
            setActiveTab(1);
          }}
        >
          List of fishes
        </button>
        <button
          className={`toggler-btn btn btn-outline-primary rounded-3 me-3 mt-3 ${
            activeTab === 2 ? "active" : ""
          }`}
          name="aquarium"
          onClick={() => {
            setActiveTab(2);
            setWidth(1);
            setLength(1);
            setHeight(1);
            setValidDimensions(false);
          }}
        >
          Aquarium
        </button>
      </div>
      {activeTab === 1 && (
        <>
          <h3 className="text-center font-monospace fw-bolder text-primary-emphasis mt-3">
            Your fishes
          </h3>
          <ul
            style={{ listStyleType: "none" }}
            className="list-group list-group-flush"
          >
            {listOfFishes.map((fish) => (
              <FishList
                id={fish.id}
                name={fish.name}
                type={fish.type}
                fish={fish}
                onDelete={handleDeleteFish}
              />
            ))}
          </ul>
          <FishForm data={listOfFishes} onAdd={handleAdd} />
        </>
      )}
      {activeTab === 2 && (
        <>
          <h3 className="text-center font-monospace fw-bolder text-primary-emphasis mt-3">
            Aquarium dimensions
          </h3>
          <div className="aquarium-form mt-3">
            <div className="row d-flex align-items-center justify-content-start mt-3 text-center">
              <div className="col-3">
                <label htmlFor="width">width (in cm)</label>
                <input
                  className="rounded-3 mx-3 mt-1 form-control form-control border border-dark"
                  type="number"
                  name="width"
                  id="width"
                  min="1"
                  value={width}
                  onChange={handleOnChange}
                />
              </div>
              <div className="col-3">
                <label htmlFor="length">length (in cm)</label>
                <input
                  className="rounded-3 mx-3 mt-1 form-control form-control border border-dark"
                  type="number"
                  name="length"
                  id="length"
                  min="1"
                  value={length}
                  onChange={handleOnChange}
                />
              </div>
              <div className="col-3">
                <label htmlFor="height">height (in cm)</label>
                <input
                  className="rounded-3 mx-3 mt-1 form-control form-control border border-dark"
                  type="number"
                  name="height"
                  id="height"
                  min="1"
                  value={height}
                  onChange={handleOnChange}
                />
              </div>
              <div className="col-3">
                <button
                  className={`rounded-3 mx-3 mt-4 ${
                    validDimensions ? "enabled" : "disabled"
                  }`}
                  disabled={!validDimensions}
                  onClick={handleApproval}
                >
                  Approval
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
