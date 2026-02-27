import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import "./Login.css";

/* ===== AquaKeys Logo (inline SVG) ===== */
const AquaKeysLogo = () => (
     <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-40 h-40 object-contain mb-5 animate-float drop-shadow-[0_6px_18px_rgba(0,0,0,0.08)]"
     >
          {/* Sun rays */}
          {Array.from({ length: 18 }).map((_, i) => {
               const angle = (i * 360) / 18 - 90;
               const rad = (angle * Math.PI) / 180;
               const inner = 52;
               const outer = 82;
               return (
                    <line
                         key={i}
                         x1={100 + inner * Math.cos(rad)}
                         y1={90 + inner * Math.sin(rad)}
                         x2={100 + outer * Math.cos(rad)}
                         y2={90 + outer * Math.sin(rad)}
                         stroke="#b5975a"
                         strokeWidth="2.5"
                         strokeLinecap="round"
                         opacity="0.55"
                    />
               );
          })}
          <circle cx="100" cy="90" r="46" fill="#d4c5a0" opacity="0.35" />
          <circle cx="100" cy="90" r="46" fill="none" stroke="#b5975a" strokeWidth="1.5" />
          <polygon points="58,106 100,68 142,106" fill="#b5975a" />
          <polygon points="64,106 100,74 136,106" fill="#c4a85a" />
          <rect x="70" y="106" width="60" height="44" fill="#b5975a" />
          <rect x="120" y="78" width="9" height="18" rx="1" fill="#a38548" />
          <rect x="91" y="124" width="18" height="26" rx="2.5" fill="#8a7340" />
          <circle cx="104" cy="138" r="1.8" fill="#c9a94e" />
          <rect x="75" y="113" width="12" height="11" rx="1.5" fill="#e8dfc8" />
          <line x1="81" y1="113" x2="81" y2="124" stroke="#b5975a" strokeWidth="0.8" />
          <line x1="75" y1="118.5" x2="87" y2="118.5" stroke="#b5975a" strokeWidth="0.8" />
          <rect x="113" y="113" width="12" height="11" rx="1.5" fill="#e8dfc8" />
          <line x1="119" y1="113" x2="119" y2="124" stroke="#b5975a" strokeWidth="0.8" />
          <line x1="113" y1="118.5" x2="125" y2="118.5" stroke="#b5975a" strokeWidth="0.8" />
          <text
               x="100"
               y="172"
               textAnchor="middle"
               fill="#7a6840"
               fontSize="13"
               fontWeight="700"
               fontFamily="Inter, sans-serif"
               letterSpacing="4"
          >
               AQUAKEYS
          </text>
     </svg>
);

/* ===== Icons ===== */

const ErrorIcon = () => (
     <svg viewBox="0 0 24 24" fill="currentColor" className="w-[13px] h-[13px] shrink-0">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
     </svg>
);

const StarIcon = () => (
     <svg viewBox="0 0 24 24" fill="currentColor" className="w-[22px] h-[22px] text-gold-400 opacity-35">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
     </svg>
);

/* ================================================================ */

function Login() {
     const [isSubmitting, setIsSubmitting] = useState(false);

     const {
          register,
          handleSubmit,
          formState: { errors },
     } = useForm({
          mode: "onTouched",
          defaultValues: {
               email: "",
               password: "",
          },
     });

     const onSubmit = async (data) => {
          setIsSubmitting(true);
          try {
               console.log("Login Data:", data);
               await new Promise((r) => setTimeout(r, 1500));
          } catch (err) {
               console.error("Login failed:", err);
          } finally {
               setIsSubmitting(false);
          }
     };

     return (
          <div className="flex min-h-screen font-inter overflow-hidden">
               {/* ===== Left Panel ===== */}
               <div className="left-panel-bg w-[60%] hidden md:flex flex-col items-center justify-center relative overflow-hidden">
                    {/* Radial gradient overlay */}
                    <div className="left-panel-overlay absolute inset-0 pointer-events-none" />

                    {/* Decorative circles */}
                    <div className="absolute rounded-full border border-white/[0.12] w-[320px] h-[320px] -top-[100px] -left-[100px] pointer-events-none" />
                    <div className="absolute rounded-full border border-white/[0.12] w-[220px] h-[220px] -bottom-[70px] -right-[70px] pointer-events-none" />
                    <div className="absolute rounded-full border border-white/[0.12] w-[160px] h-[160px] top-[42%] -right-[50px] opacity-60 pointer-events-none" />

                    {/* Sparkle crosses */}
                    <span className="absolute top-[12%] right-[18%] text-white/[0.45] text-lg pointer-events-none z-[1] leading-none animate-sparkle">
                         ✦
                    </span>
                    <span className="absolute bottom-[22%] left-[8%] text-white/[0.45] text-lg pointer-events-none z-[1] leading-none animate-sparkle-d1">
                         ✦
                    </span>
                    <span className="absolute bottom-[42%] left-[22%] text-white/[0.45] text-lg pointer-events-none z-[1] leading-none animate-sparkle-d2">
                         ✦
                    </span>

                    {/* Brand content */}
                    <div className="relative z-[2] text-center animate-fade-in-left">
                         <img src="/logo1.png" alt="AquaKeys Logo" className="w-32 h-32 object-contain mb-5 drop-shadow-md mx-auto" />
                         <h2 className="text-[1.6rem] font-semibold text-gold-700 mb-1.5 tracking-wide">
                              AquaKeys
                         </h2>
                         <p className="text-[0.88rem] text-gold-800 font-normal tracking-wide m-0">
                              Your perfect summer getaway
                         </p>
                    </div>
               </div>

               {/* ===== Right Panel ===== */}
               <div className="w-full md:w-[40%] flex items-center justify-center relative px-5 sm:px-8 md:px-12 py-10 bg-gradient-to-b from-[#f2efe9] via-[#e9e5de] to-[#e3dfd8] min-h-screen md:min-h-0">
                    {/* Left edge glow (hidden on mobile) */}
                    <div className="right-edge-glow absolute top-0 left-0 w-[3px] h-full hidden md:block" />

                    {/* Form Card */}
                    <div className="relative md:absolute md:top-1/2 md:-translate-y-1/2 md:right-[55%] w-full max-w-[410px] bg-white rounded-[20px] py-11 px-6 sm:px-[38px] shadow-[0_16px_48px_rgba(0,0,0,0.05),0_2px_12px_rgba(0,0,0,0.03)] animate-fade-in-right overflow-hidden transition-all duration-300">
                         {/* Top shimmer bar */}
                         <div className="shimmer-bar absolute top-0 left-0 right-0 h-[2.5px] rounded-t-[20px] animate-shimmer" />

                         {/* Header */}
                         <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
                              <h1 className="text-[1.75rem] font-black text-[#1a1a1a] mb-1.5 italic m-0">
                                   Welcome Back!
                              </h1>
                              <p className="text-[0.88rem] text-[#999] m-0 font-normal">
                                   Please sign in to your account
                              </p>
                         </div>

                         <form onSubmit={handleSubmit(onSubmit)} noValidate>
                              {/* Email field (labeled "First Name" per design) */}
                              <div
                                   className="mb-[22px] animate-fade-in-up"
                                   style={{ animationDelay: "0.25s" }}
                              >
                                   <label
                                        htmlFor="email"
                                        className="block text-[0.82rem] font-medium text-[#444] mb-2.5 tracking-wide"
                                   >
                                        First Name
                                   </label>
                                   <div className="relative">
                                        <input
                                             id="email"
                                             type="email"
                                             placeholder="Email Address"
                                             className={`w-full py-[15px] px-4 border-[1.5px] rounded-[10px] text-[0.88rem] font-inter text-[#333] bg-[#fafaf8] outline-none transition-all duration-[250ms] box-border placeholder:text-[#b0aba2] placeholder:font-normal hover:border-[#cdc5b3] focus:border-gold-400 focus:bg-white focus:shadow-[0_0_0_3px_rgba(181,151,90,0.1)] ${errors.email
                                                  ? "border-red-500 focus:shadow-[0_0_0_3px_rgba(231,76,60,0.1)]"
                                                  : "border-[#e2ded6]"
                                                  }`}
                                             {...register("email", {
                                                  required: "Email address is required",
                                                  pattern: {
                                                       value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                                       message: "Please enter a valid email address",
                                                  },
                                             })}
                                        />
                                   </div>
                                   {errors.email && (
                                        <span className="flex items-center gap-[5px] mt-1.5 text-[0.76rem] text-red-500 font-medium animate-fade-in-up">
                                             <ErrorIcon />
                                             {errors.email.message}
                                        </span>
                                   )}
                              </div>

                              {/* Password field (no eye icon) */}
                              <div
                                   className="mb-[22px] animate-fade-in-up"
                                   style={{ animationDelay: "0.35s" }}
                              >
                                   <div className="relative">
                                        <input
                                             id="password"
                                             type="password"
                                             placeholder="Password"
                                             className={`w-full py-[15px] px-4 border-[1.5px] rounded-[10px] text-[0.88rem] font-inter text-[#333] bg-[#fafaf8] outline-none transition-all duration-[250ms] box-border placeholder:text-[#b0aba2] placeholder:font-normal hover:border-[#cdc5b3] focus:border-gold-400 focus:bg-white focus:shadow-[0_0_0_3px_rgba(181,151,90,0.1)] ${errors.password
                                                  ? "border-red-500 focus:shadow-[0_0_0_3px_rgba(231,76,60,0.1)]"
                                                  : "border-[#e2ded6]"
                                                  }`}
                                             {...register("password", {
                                                  required: "Password is required",
                                                  minLength: {
                                                       value: 8,
                                                       message: "Password must be at least 8 characters",
                                                  },
                                             })}
                                        />
                                   </div>
                                   {errors.password && (
                                        <span className="flex items-center gap-[5px] mt-1.5 text-[0.76rem] text-red-500 font-medium animate-fade-in-up">
                                             <ErrorIcon />
                                             {errors.password.message}
                                        </span>
                                   )}
                              </div>

                              {/* Confirm Password field (WITH eye toggle) */}


                              {/* Forgot Password */}
                              <div
                                   className="text-right mb-[26px] -mt-1 animate-fade-in-up"
                                   style={{ animationDelay: "0.55s" }}
                              >
                                   <Link
                                        to="/forget-password"
                                        className="text-[0.82rem] text-[#444] underline underline-offset-[3px] font-medium transition-colors duration-200 font-inter hover:text-gold-400"
                                   >
                                        Forgot Password?
                                   </Link>
                              </div>

                              {/* Submit Button */}
                              <button
                                   type="submit"
                                   className="group btn-gold-gradient w-full py-[15px] border-none rounded-[10px] text-[0.95rem] font-semibold font-inter text-white cursor-pointer relative overflow-hidden shadow-[0_4px_14px_rgba(181,151,90,0.28)] transition-all duration-300 tracking-wide hover:-translate-y-[1px] hover:shadow-[0_6px_22px_rgba(181,151,90,0.38)] active:translate-y-0 disabled:opacity-[0.65] disabled:cursor-not-allowed disabled:translate-y-0 animate-fade-in-up"
                                   style={{ animationDelay: "0.65s" }}
                                   disabled={isSubmitting}
                              >
                                   {/* Shine overlay */}
                                   <span className="btn-shine absolute inset-0 -translate-x-full transition-transform duration-500 group-hover:translate-x-full" />
                                   <span className="relative flex items-center justify-center gap-2">
                                        {isSubmitting && (
                                             <span className="w-[18px] h-[18px] border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        )}
                                        {isSubmitting ? "Signing in..." : "Login"}
                                   </span>
                              </button>

                              {/* Sign Up */}
                              <div
                                   className="text-center mt-[26px] animate-fade-in-up"
                                   style={{ animationDelay: "0.75s" }}
                              >
                                   <span className="text-[0.84rem] text-[#888]">
                                        Don&apos;t have you account?
                                        <Link
                                             to="/register"
                                             className="text-[#1a1a1a] font-semibold no-underline cursor-pointer transition-colors duration-200 ml-1 hover:text-gold-400 hover:underline hover:underline-offset-[3px]"
                                        >
                                             Sign Up
                                        </Link>
                                   </span>
                              </div>
                         </form>
                    </div>

                    {/* Bottom 4-pointed star */}
                    <div className="absolute bottom-7 right-7 animate-sparkle-slow">
                         <StarIcon />
                    </div>
               </div>
          </div>
     );
}

export default Login;
