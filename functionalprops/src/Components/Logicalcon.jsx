import { useState } from "react";

export function Logicalcon() {
    const [login, setLogin] = useState(false);

    return (
        <>
            <h2>{login ? "Account Logged In" : "Create Account"}</h2>

            <button onClick={() => setLogin(!login)}>
                {login ? "Logout" : "Login"}
            </button>
        </>
    );
}
