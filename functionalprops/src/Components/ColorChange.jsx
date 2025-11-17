import { useState } from "react";
import "./Style.css";

export function ColorChange() {
  const [active, setActive] = useState(false);

  return (
    <div>
      <div className={active ? "box active" : "box"}></div>

      <button onClick={() => setActive(!active)}>
        Toggle Box
      </button>
    </div>
  );
}
