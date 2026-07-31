import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faUserSecret, faUserPlus } from '@fortawesome/free-solid-svg-icons';
// import WelcomeBack from "../Welcome-back/Welcome-back";

function Button({ children, onClick, className }) {
  return (
    <button className={className} onClick={onClick}>{children}</button>
  );
}

const SignUpLoginPage = () => {
  const navigate = useNavigate();

  return (
    <main className="h-screen bg-white text-[#ff5a5f] font-['Roboto',sans-serif] flex flex-col justify-center items-center gap-[30px]">
      <h1 className="text-3xl font-bold">Log in / Sign up</h1>

      <div 
        className="text-[20px] cursor-pointer text-[#14532d] flex flex-col justify-center items-center w-[600px] h-[150px] gap-2 border border-[#4caf50] transition-all duration-500 hover:bg-[#14532d] hover:text-white hover:translate-y-1" 
        onClick={() => handleUserSelect("farmer")} 
        role="button" 
        tabIndex={0}
      >
        <FontAwesomeIcon icon={faUser} className="text-[35px]" />
        <p></p>
      </div>

      <div 
        className="text-[20px] cursor-pointer text-[#14532d] flex flex-col justify-center items-center w-[600px] h-[150px] gap-2 border border-[#4caf50] transition-all duration-500 hover:bg-[#14532d] hover:text-white hover:translate-y-1" 
        onClick={() => handleUserSelect("storage_facilitator")} 
        role="button" 
        tabIndex={0}
      >
        <FontAwesomeIcon icon={faUserSecret} className="text-[35px]" />
        <p></p>
      </div>

      <div 
        className="text-[20px] cursor-pointer text-[#14532d] flex flex-col justify-center items-center w-[600px] h-[150px] gap-2 border border-[#4caf50] transition-all duration-500 hover:bg-[#14532d] hover:text-white hover:translate-y-1" 
        onClick={() => handleUserSelect("buyer")} 
        role="button" 
        tabIndex={0}
      >
        <FontAwesomeIcon icon={faUserPlus} className="text-[35px]" />
        <p></p>
      </div>
    </main>
  );
};

export default SignUpLoginPage;