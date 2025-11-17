import { Childprop } from "./Components/Childprop"
import { ColorChange } from "./Components/ColorChange";
import { Ifelsecon } from "./Components/Ifelsecon";
import { Logicalcon } from "./Components/Logicalcon";
import { Propss } from "./Components/Propss"
import { PropsState } from "./Components/PropsState"
import { Ternarycon } from "./Components/Ternarycon";

function App() {


  return (
    <>
    <Propss name="Divya" />
    <Childprop >
      <h2>Child props Example</h2>
      <p>hello world</p>
    </Childprop>
    <h1>Props and state</h1>
    <PropsState name="sundri" age1={24} />
    <h1>Conditional statements</h1>
    <h4>if-else statement</h4>
    <Ifelsecon islogin={true} />
    <h4>ternary</h4>
    <Ternarycon cond={true} />
    <h4>Taggle </h4>
    <Logicalcon />
    <h4>Conditional Styling</h4>
    <ColorChange />
    </>
  )
}

export default App;
