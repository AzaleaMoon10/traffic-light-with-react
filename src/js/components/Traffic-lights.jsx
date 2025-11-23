import React, { useState } from 'react';



const TrafficLight = () => {

    const [color, setColor] = useState("red");

    return(
        <div>
            <div className="background">
                <div className="traffic-light">
                    <div onClick={() => setColor("red")} className={"light " + (color === "red" ? "red-bright" : "red")}></div>
                    <div onClick={() => setColor("orange")} className={"light " + (color === "orange" ? "orange-bright" : "orange")}></div>
                    <div onClick={() => setColor("green")} className={"light " + (color === "green" ? "green-bright" : "green")}></div>
                </div>
            </div>
        </div>
    );
};

export default TrafficLight;