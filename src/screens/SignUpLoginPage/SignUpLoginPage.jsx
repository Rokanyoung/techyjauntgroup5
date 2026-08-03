import { useNavigate } from "react-router-dom";
import "../../styles/SignUpLoginPage.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faUserSecret, faUserPlus } from '@fortawesome/free-solid-svg-icons'
// import WelcomeBack from "../Welcome-back/Welcome-back";

function Button({ children, onClick, className }){
  return(
    <button className={className} onClick={onClick}>{children}</button>
  )
}

function LoginOrSignup() {

  const navigate = useNavigate();

  const handleUserSelect = (path, userRole) => {
      navigate(path, `${userRole.toLowerCase()}`);
  }; 



  return (

    <main className="login-container">
        <h1 className="login-title">Log in / Sign up</h1>

      <div className="log-btn" onClick={() => handleUserSelect("/usersignuppage", "user")} role="button" tabIndex={0}>
        <FontAwesomeIcon icon={faUser} className="icon" style={{ fontSize: "35px" }} />
        <p>USER</p>
      </div>

      <div className="log-btn" onClick={() => handleUserSelect("/artisansignuppage", "artisan")} role="button" tabIndex={0}>
        <FontAwesomeIcon icon={faUserSecret} className="icon" style={{ fontSize: "35px" }} />
        <p>ARTISAN</p>
      </div>

    </main>
  )
}

export default LoginOrSignup;