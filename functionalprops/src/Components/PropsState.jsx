import { useState } from "react";

export function PropsState(props) {
    const [age, setAge] = useState(props.age1);

    return (
        <>
            <p>Name: {props.name}</p>
            <p>Age: {age}</p>

            <button onClick={() => setAge(age + 1)}>
                Increment
            </button>
        </>
    );
}
