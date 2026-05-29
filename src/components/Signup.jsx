import { Link } from "react-router";

function Signup() {
    return(
        <p>Don't have an account? <Link className='cursor-pointer text-orange-600 text-bold'  to="/Sign">Sign UP</Link> </p>
    )
}

export default Signup