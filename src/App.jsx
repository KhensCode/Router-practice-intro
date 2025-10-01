import {BrowserRouter as Router,Routes,Route,Link} from "react-router-dom";

function Home() {
  return <h2>Welcome to Mc donalds</h2>
}
function Order() {
  return <h2>What is your order?</h2>
}

function App() {
  return(
    <Router>
      <nav>
<Link to="/">Home</Link>
<Link to="/order">Order</Link>

      </nav>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/order" element={<Order/>}/>
      </Routes>
    </Router>
  );
}
export default App