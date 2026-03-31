import React from 'react'
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const Login = () => {

    const {setShowUserLogin, setUser, axios, navigate} = useAppContext()

    const [state, setState] = React.useState("login");
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [showForgotPassword, setShowForgotPassword] = React.useState(false);
    const [resetEmail, setResetEmail] = React.useState("");

    const onSubmitHandler = async (event)=>{
        try {
            event.preventDefault();

            const {data} = await axios.post(`/api/user/${state}`,{
                name, email, password
            });
            if (data.success){
                navigate('/')
                setUser(data.user)
                setShowUserLogin(false)
            }else{
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    const handleGoogleSignIn = async () => {
        try {
            // Simple approach: create a popup for Google OAuth
            const popup = window.open(
                `/api/user/google-auth-redirect`,
                'google-signin',
                'width=500,height=600,scrollbars=yes,resizable=yes'
            );

            // Listen for messages from popup
            const messageListener = (event) => {
                if (event.origin !== window.location.origin) return;
                
                if (event.data.success) {
                    setUser(event.data.user);
                    setShowUserLogin(false);
                    navigate('/');
                    toast.success('Successfully signed in with Google!');
                } else {
                    toast.error('Google sign-in failed');
                }
                window.removeEventListener('message', messageListener);
            };
            
            window.addEventListener('message', messageListener);

            // Also listen for popup close
            const checkClosed = setInterval(() => {
                if (popup.closed) {
                    clearInterval(checkClosed);
                    window.removeEventListener('message', messageListener);
                }
            }, 1000);

        } catch (error) {
            toast.error('Google sign-in failed')
        }
    }

    const handleForgotPassword = async (e) => {
        e.preventDefault();
        try {
            const {data} = await axios.post('/api/user/forgot-password', {
                email: resetEmail
            });
            if (data.success) {
                toast.success('Password reset email sent!')
                setShowForgotPassword(false)
                setResetEmail("")
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error('Failed to send reset email')
        }
    }

    if (showForgotPassword) {
        return (
            <div onClick={()=> setShowForgotPassword(false)} className='fixed top-0 bottom-0 left-0 right-0 z-30 flex items-center text-sm text-gray-600 bg-black/50'>
                <form onSubmit={handleForgotPassword} onClick={(e)=>e.stopPropagation()} className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl border border-gray-200 bg-white">
                    <p className="text-2xl font-medium m-auto">
                        <span className="text-primary">Reset</span> Password
                    </p>
                    <div className="w-full">
                        <p>Enter your email address</p>
                        <input 
                            onChange={(e) => setResetEmail(e.target.value)} 
                            value={resetEmail} 
                            placeholder="your@email.com" 
                            className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" 
                            type="email" 
                            required 
                        />
                    </div>
                    <p className="text-center">
                        <span onClick={() => setShowForgotPassword(false)} className="text-primary cursor-pointer">Back to login</span>
                    </p>
                    <button className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2 rounded-md cursor-pointer">
                        Send Reset Email
                    </button>
                </form>
            </div>
        )
    }

    return (
        <div onClick={()=> setShowUserLogin(false)} className='fixed top-0 bottom-0 left-0 right-0 z-30 flex items-center text-sm text-gray-600 bg-black/50'>
            <form onSubmit={onSubmitHandler} onClick={(e)=>e.stopPropagation()} className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl border border-gray-200 bg-white">
                <p className="text-2xl font-medium m-auto">
                    <span className="text-primary">User</span> {state === "login" ? "Login" : "Sign Up"}
                </p>
                {state === "register" && (
                    <div className="w-full">
                        <p>Name</p>
                        <input onChange={(e) => setName(e.target.value)} value={name} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" type="text" required />
                    </div>
                )}
                <div className="w-full ">
                    <p>Email</p>
                    <input onChange={(e) => setEmail(e.target.value)} value={email} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" type="email" required />
                </div>
                <div className="w-full ">
                    <p>Password</p>
                    <input onChange={(e) => setPassword(e.target.value)} value={password} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" type="password" required />
                </div>
                
                {/* Login/Register Toggle */}
                {state === "register" ? (
                    <p>
                        Already have account? <span onClick={() => setState("login")} className="text-primary cursor-pointer">click here</span>
                    </p>
                ) : (
                    <div className="w-full">
                        <p>
                            Create an account? <span onClick={() => setState("register")} className="text-primary cursor-pointer">click here</span>
                        </p>
                        <p>
                            <span onClick={() => setShowForgotPassword(true)} className="text-primary cursor-pointer">Forgot password?</span>
                        </p>
                    </div>
                )}

                {/* Regular Login/Register Button */}
                <button className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2 rounded-md cursor-pointer">
                    {state === "register" ? "Create Account" : "Login"}
                </button>

                {/* Divider */}
                <div className="w-full flex items-center my-2">
                    <div className="flex-1 h-px bg-gray-300"></div>
                    <span className="px-3 text-gray-500">or</span>
                    <div className="flex-1 h-px bg-gray-300"></div>
                </div>

                {/* Google Sign-In Button */}
                <button 
                    type="button"
                    onClick={handleGoogleSignIn}
                    className="w-full flex items-center justify-center gap-3 py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-all cursor-pointer"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                </button>
            </form>
        </div>
    )
}

export default Login