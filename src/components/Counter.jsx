import { useState } from 'react';
import CustomButton from './Button';
import Count from './Count';

const Counter = () => {
    const [count, setCount] = useState(0);

    const addOne = () => {
        setCount(count + 1);
    }
    const subOne = () => {
        setCount(count - 1);
    }

    return <div style={{ margin: "4rem" }}>
        <Count count={count}/>
        <CustomButton onClick={addOne}>+1</CustomButton>
        <CustomButton onClick={subOne}>-1</CustomButton>
    </div>;
}



export default Counter;