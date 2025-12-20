import { useRef, useState } from "react";
import "./styles.css";
const colors = [
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
  "orange",
  "pink",
  "brown",
  "gray",
];
const DIAMETER = 40;

const getRandomColor = () => {
  const randomIndex = Math.floor(Math.random() * colors.length);
  return colors[randomIndex];
};

type CircleType = {
  id: number;
  clientX: number;
  clientY: number;
  color: string;
};

export const Circle = ({
  clientX,
  clientY,
  color,
}: {
  clientX: number;
  clientY: number;
  color: string;
}) => {
  const style = {
    position: "absolute" as const,
    width: DIAMETER,
    height: DIAMETER,
    top: clientY - DIAMETER / 2,
    left: clientX - DIAMETER / 2,
    backgroundColor: color,
    borderRadius: "50%",
  };
  return <div className="circle" style={style}></div>;
};

export const DrawCirclesHiver = () => {
  const [circles, setCircles] = useState<CircleType[]>([]);
  const canvasRef = useRef<HTMLDivElement>(null); // using ref to draw circle correctly within the div with correcting offset in x and y
  const [stack, setStack] = useState<CircleType[]>([]);

  const generateCircle = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    if (canvasRef.current === null) return;
    // we get canvas position relative to viewport and correcting the clientX and clientY accordingly
    // by subratcing the canvas left and top from clientX and clientY. This will allow to draw circle correctly within the div
    // on current mouse click position.
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = event.clientX - rect.left;
    const clientY = event.clientY - rect.top;
    const newCircle = {
      id: Date.now(),
      clientX,
      clientY,
      color: getRandomColor(),
    };

    setCircles((prevCircles) => [...prevCircles, newCircle]);
  };
  const handleUndo = () => {
    if (circles.length === 0) return;
    // circle.pop can be done we dont do this circle.pop() as it mutates the state directly
    // const lastAddedCircle = circles.pop();
    // const lastAddedCircle = circles[circles.length - 1];
    // const newStack = [...stack, lastAddedCircle];
    // setStack(newStack);
    // setCircles((prevCircles) => prevCircles.slice(0, prevCircles.length - 1));

    //sort solution but here we are doing pop, which mutating the state directly. It is not a good practice
    const lastAddedCircle = circles.pop() as CircleType;
    setStack((prevStack) => [...prevStack, lastAddedCircle]);
    setCircles([...circles]);
  };

  const handleRedo = () => {
    if (stack.length === 0) return;
    //correct solution without mutating the state directly.
    // const lastUndoneCircle = stack[stack.length - 1];
    // const newStactk = stack.slice(0, stack.length - 1);
    // setStack(newStactk);
    // setCircles((prevCircles) => [...prevCircles, lastUndoneCircle]);
    // sort solution but here we are doing pop, which mutating the state directly. It is not a good practice
    const nextCircle = stack.pop() as CircleType;
    setCircles((prevCircles) => [...prevCircles, nextCircle]);
  };

  const handleReset = () => {
    setCircles([]);
    setStack([]);
  };

  return (
    <div className="wrapper">
      <div className="actionButton">
        <button onClick={handleUndo}>Undo</button>
        <button onClick={handleRedo}>Redo</button>
        <button onClick={handleReset}>Reset</button>
      </div>
      <div id="canvas" ref={canvasRef} onClick={generateCircle}>
        {circles.map((circle) => (
          <Circle
            key={circle.id}
            clientX={circle.clientX}
            clientY={circle.clientY}
            color={circle.color}
          />
        ))}
      </div>
    </div>
  );
};
