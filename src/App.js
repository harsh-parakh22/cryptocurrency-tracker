import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";
import "./App.css";
import HomePage from "./Pages/HomePage";
import CoinPage from "./Pages/CoinPage";
import { makeStyles } from "@material-ui/core";
import Alert from "./Components/Alert";
import CoinTable from "./Components/CoinTable";
import ForgotPassword from "./Pages/ForgotPassword";
import ChangePassword from "./Pages/ChangePassword";
import Dashboard from "./Pages/Dashboard";
import { CryptoState } from "./CryptoContext";
import Features from "./Components/Features";
import About from "./Components/About";
import Contact from "./Components/Contact";

const useStyles = makeStyles({
  App: {
    backgroundColor: "#252930",
    color: "white",
    minHeight : "100vh",
  },
});

function App() {
  const classes = useStyles();
  const { user, isAdmin } = CryptoState();

  return (
    <BrowserRouter>
      <div className={classes.App}>
        <Switch>
          <Route path="/" component={HomePage} exact />
          <Route path="/feature" component={Features} exact />
          <Route path="/feature/cointable" component={CoinTable} exact />
          <Route path="/feature/coin/:id" component={CoinPage} exact />
          <Route path="/about" component={About} exact />
          <Route path="/contact" component={Contact} exact />
          <Route path="/forgotPassword" component={ForgotPassword} exact />
          <Route path="/changePassword" component={ChangePassword} exact />
          <Route
            path="/adminDashboard"
            exact
            render={() => (user && isAdmin ? <Dashboard /> : <Redirect to="/" />)}
          />
          <Redirect to="/" />
        </Switch>
      </div>
      <Alert />
    </BrowserRouter>
  );
}

export default App;
// Made with ♥ by Harsh Parakh