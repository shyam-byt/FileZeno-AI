
import { useCallback, useEffect, useState, type FormEvent } from "react";

type AuthUser = {
  id: number;
  full_name: string;
  email: string;
};

type AuthPageProps = {
  onLogin: (token: string, user: AuthUser) => void;
   language: "en" | "hi";
   onLanguageChange: (language: "en" | "hi") => void;
};

type GoogleCredentialResponse = {
  credential: string;
};

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: GoogleCredentialResponse) => void;
          }) => void;
          renderButton: (
            element: HTMLElement,
            options: Record<string, unknown>
          ) => void;
        };
      };
    };
  }
}

function OnboardingIllustration() {
  return (
    <svg
      className="onboarding-illustration"
      viewBox="0 0 420 390"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="210" cy="215" rx="185" ry="150" fill="#EEE6FF" />
      <path
        d="M65 120C65 90 90 70 120 80L155 92L145 160L85 170C65 160 55 140 65 120Z"
        fill="#7138E8"
      />
      <path
        d="M105 170C105 225 155 230 175 205"
        stroke="#8554EB"
        strokeWidth="4"
        strokeDasharray="9 9"
        strokeLinecap="round"
      />
      <g transform="rotate(5 260 190)">
        <rect x="180" y="35" width="165" height="300" rx="32" fill="#4D1DCB" />
        <rect x="190" y="46" width="145" height="278" rx="25" fill="#FFFFFF" />
        <rect x="240" y="48" width="45" height="8" rx="4" fill="#4D1DCB" />
        <rect x="207" y="92" width="35" height="38" rx="8" fill="#EF4444" />
        <text x="214" y="116" fontSize="13" fontWeight="bold" fill="white">PDF</text>
        <rect x="252" y="98" width="65" height="7" rx="3" fill="#D9CCF8" />
        <rect x="252" y="113" width="55" height="7" rx="3" fill="#E8E0F8" />
        <rect x="207" y="151" width="35" height="38" rx="8" fill="#3785E8" />
        <text x="211" y="176" fontSize="13" fontWeight="bold" fill="white">W</text>
        <rect x="252" y="157" width="65" height="7" rx="3" fill="#D9CCF8" />
        <rect x="252" y="172" width="55" height="7" rx="3" fill="#E8E0F8" />
        <rect x="207" y="210" width="35" height="38" rx="8" fill="#35B77B" />
        <path d="M214 238L222 226L228 233L234 222" stroke="white" strokeWidth="3" />
        <rect x="252" y="216" width="65" height="7" rx="3" fill="#D9CCF8" />
        <rect x="252" y="231" width="55" height="7" rx="3" fill="#E8E0F8" />
      </g>
      <g>
        <rect x="110" y="255" width="215" height="105" rx="24" fill="#4B1BCB" />
        <rect x="110" y="270" width="215" height="90" rx="22" fill="#7037E9" />
        <path
          d="M190 255V240C190 227 200 217 213 217H252C265 217 275 227 275 240V255"
          fill="#5825D8"
        />
        <path
          d="M215 294C205 282 188 291 193 305C194 313 202 315 209 311L220 320L231 311C239 315 247 313 248 305C253 291 236 282 225 294L220 300L215 294Z"
          stroke="white"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M220 289V330" stroke="white" strokeWidth="3" />
      </g>
      <path
        d="M352 48L360 28M371 61L390 45M379 83L401 78"
        stroke="#6126D8"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M155 48L160 30M172 54L187 39"
        stroke="#6126D8"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AuthLogo() {
  return (
    <div className="new-auth-brand">
      <svg viewBox="0 0 120 100" className="new-auth-logo-icon" fill="none">
        <path
          d="M22 8H73L100 35V75C100 82 95 87 88 87H22C15 87 10 82 10 75V20C10 13 15 8 22 8Z"
          fill="url(#docGradient)"
        />
        <path d="M73 8V29C73 33 76 36 80 36H100" stroke="white" strokeWidth="5" />
        <path
          d="M30 36H62M30 49H62M30 62H53"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="82" cy="72" r="23" fill="#7138E8" stroke="white" strokeWidth="4" />
        <path
          d="M82 55V89M82 62C73 53 65 62 70 69C63 75 70 84 78 80M82 62C91 53 99 62 94 69C101 75 94 84 86 80"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="docGradient" x1="10" y1="8" x2="100" y2="87">
            <stop stopColor="#7138E8" />
            <stop offset="1" stopColor="#4315C5" />
          </linearGradient>
        </defs>
      </svg>
      <h1>
        FileZeno <span>AI</span>
      </h1>
    </div>
  );
}

function AuthPage({ onLogin, language, onLanguageChange }: AuthPageProps) {
  const isHindi = language === "hi";
  const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
  const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

  const [screen, setScreen] = useState<"splash" | "onboarding" | "auth">("splash");
  const [isSignup, setIsSignup] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(0);

  const [authMode, setAuthMode] = useState<
    "login" | "forgot" | "verify" | "reset"
  >("login");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
const onboardingPages = [
  {
    tagline: isHindi ? <>आपके दस्तावेज़,<br />AI के साथ और बेहतर</> : <>Your Documents,<br />Smarter with AI</>,
    title: isHindi ? "FileZeno AI में आपका स्वागत है!" : "Welcome to FileZeno AI!",
    description: isHindi ? <>अपने दस्तावेज़ सुरक्षित रखें और AI से<br />उनकी जानकारी प्राप्त करें।</> : <>Store, organize and get details<br />of your documents with AI.</>,
    features: [
      { icon: "🔒", text: isHindi ? <>अपने दस्तावेज़<br />सुरक्षित रखें</> : <>Keep Your<br />Documents Safe</> },
      { icon: "⚡", text: isHindi ? <>तुरंत जानकारी<br />प्राप्त करें</> : <>Get Instant<br />Details</> },
      { icon: "✦", text: isHindi ? <>बेहतर<br />जानकारी</> : <>Smarter<br />Insights</> },
    ],
  },
  {
    tagline: isHindi ? <>आपका व्यक्तिगत<br />AI सहायक</> : <>Your Personal<br />AI Assistant</>,
    title: isHindi ? "अपने AI सहायक से मिलें" : "Meet Your AI Assistant",
    description: isHindi ? <>अपने PDF के बारे में सवाल पूछें<br />और तुरंत जवाब पाएं।</> : <>Ask questions about your PDFs<br />and get instant answers.</>,
    features: [
      { icon: "✦", text: isHindi ? <>अपने दस्तावेज़ों<br />से सवाल पूछें</> : <>Ask Your<br />Documents</> },
      { icon: "⚡", text: isHindi ? <>तुरंत<br />जवाब पाएं</> : <>Instant<br />Answers</> },
      { icon: "⌕", text: isHindi ? <>स्मार्ट<br />खोज</> : <>Smart<br />Search</> },
    ],
  },
  {
    tagline: isHindi ? <>एक ही डिजिटल लॉकर<br />में सब कुछ</> : <>Everything in<br />One Digital Locker</>,
    title: isHindi ? "आपका डिजिटल दस्तावेज़ केंद्र" : "Your Digital Document Hub",
    description: isHindi ? <>अपने महत्वपूर्ण दस्तावेज़ों को<br />आसानी से व्यवस्थित करें।</> : <>Manage, access and organize<br />your important documents.</>,
    features: [
      { icon: "📁", text: isHindi ? <>आसान<br />व्यवस्था</> : <>Easy<br />Organization</> },
      { icon: "🔐", text: isHindi ? <>निजी और<br />सुरक्षित</> : <>Private &<br />Secure</> },
      { icon: "📱", text: isHindi ? <>कहीं भी<br />एक्सेस करें</> : <>Access<br />Anywhere</> },
    ],
  },
];

  const currentPage = onboardingPages[onboardingStep];

  useEffect(() => {
    const timer = setTimeout(() => {
      setScreen("onboarding");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);
useEffect(() => {
  if (screen !== "onboarding") return;

  const previousBodyOverflow = document.body.style.overflow;
  const previousHtmlOverflow = document.documentElement.style.overflow;

  document.body.style.overflow = "hidden";
  document.documentElement.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = previousBodyOverflow;
    document.documentElement.style.overflow = previousHtmlOverflow;
  };
}, [screen]);
  const openLogin = () => {
    setScreen("auth");
    setIsSignup(false);
    setAuthMode("login");
    setError("");
    setSuccess("");
  };

  const nextOnboarding = () => {
    if (onboardingStep < onboardingPages.length - 1) {
      setOnboardingStep((previous) => previous + 1);
    } else {
      openLogin();
    }
  };

  // Google Login
  const handleGoogleLogin = useCallback(
    async (credential: string) => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${API_URL}/auth/google`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id_token: credential,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Google login failed.");
        }

        if (!data.access_token || !data.user) {
          throw new Error("Invalid server response.");
        }

        onLogin(data.access_token, data.user);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Google login failed. Please try again."
        );
      } finally {
        setLoading(false);
      }
    },
    [API_URL, onLogin]
  );

  // Load Google Identity Services
  useEffect(() => {
    if (screen !== "auth" || isSignup || authMode !== "login") {
      return;
    }

    if (!GOOGLE_CLIENT_ID) {
      setError("Google Client ID is missing in frontend/.env.");
      return;
    }

    let cancelled = false;

    const renderGoogleButton = () => {
      if (cancelled) return;

      const google = window.google;
      const buttonContainer = document.getElementById("google-login-button");

      if (!google || !buttonContainer) return;

      buttonContainer.innerHTML = "";

      google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (response) => {
          if (response.credential) {
            void handleGoogleLogin(response.credential);
          }
        },
      });

      google.accounts.id.renderButton(buttonContainer, {
        theme: "outline",
        size: "large",
        width: Math.floor(buttonContainer.getBoundingClientRect().width),
        text: "continue_with",
        shape: "rectangular",
      });
    };

    if (window.google) {
      renderGoogleButton();
      return () => {
        cancelled = true;
      };
    }

    const existingScript = document.getElementById("google-identity-script");

    if (existingScript) {
      existingScript.addEventListener("load", renderGoogleButton);

      return () => {
        cancelled = true;
        existingScript.removeEventListener("load", renderGoogleButton);
      };
    }

    const script = document.createElement("script");
    script.id = "google-identity-script";
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = renderGoogleButton;
    script.onerror = () => {
      if (!cancelled) {
        setError("Unable to load Google Login. Please try again.");
      }
    };

    document.head.appendChild(script);

    return () => {
      cancelled = true;
    };
  }, [screen, isSignup, authMode, GOOGLE_CLIENT_ID, handleGoogleLogin]);

  // Login and Signup
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (isSignup && fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
if (isSignup && password !== confirmPassword) {
  setError(
    isHindi
      ? "दोनों पासवर्ड एक जैसे होने चाहिए।"
      : "Passwords do not match."
  );
  return;
}
    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const endpoint = isSignup ? "/auth/signup" : "/auth/login";

      const requestBody = isSignup
        ? {
            full_name: fullName.trim(),
            email: email.trim(),
            password,
          }
        : {
            email: email.trim(),
            password,
          };

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Authentication failed.");
      }

      if (!data.access_token || !data.user) {
        throw new Error("Invalid server response.");
      }

      onLogin(data.access_token, data.user);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
// Send OTP
const handleForgotPassword = async (
  event: FormEvent<HTMLFormElement>
) => {
  event.preventDefault();
  setError("");
  setSuccess("");
  setLoading(true);

  try {
    const response = await fetch(`${API_URL}/auth/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email.trim(),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail ||
          (isHindi ? "OTP नहीं भेजा जा सका।" : "Unable to send OTP.")
      );
    }

    setAuthMode("verify");
    setSuccess(
      isHindi
        ? "यदि यह अकाउंट मौजूद है, तो OTP भेज दिया जाएगा।"
        : data.message || "If this account exists, an OTP will be sent."
    );
  } catch (error) {
    setError(
      error instanceof Error
        ? error.message
        : isHindi
          ? "OTP नहीं भेजा जा सका।"
          : "Unable to send OTP."
    );
  } finally {
    setLoading(false);
  }
};// Verify OTP
const handleVerifyOTP = async (
  event: FormEvent<HTMLFormElement>
) => {
  event.preventDefault();
  setError("");
  setSuccess("");

  if (!/^\d{6}$/.test(otp)) {
    setError(
      isHindi
        ? "कृपया 6 अंकों का सही OTP दर्ज करें।"
        : "Please enter a valid 6-digit OTP."
    );
    return;
  }

  setLoading(true);

  try {
    const response = await fetch(`${API_URL}/auth/verify-reset-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email.trim(),
        otp,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail ||
          (isHindi ? "OTP सत्यापन विफल रहा।" : "OTP verification failed.")
      );
    }

    setResetToken(data.reset_token);
    setAuthMode("reset");
    setSuccess(
      isHindi
        ? "OTP सफलतापूर्वक सत्यापित हो गया।"
        : "OTP verified successfully."
    );
  } catch (error) {
    setError(
      error instanceof Error
        ? error.message
        : isHindi
          ? "OTP सत्यापन विफल रहा।"
          : "OTP verification failed."
    );
  } finally {
    setLoading(false);
  }
};
 // Reset Password
const handleResetPassword = async (
  event: FormEvent<HTMLFormElement>
) => {
  event.preventDefault();
  setError("");
  setSuccess("");

  if (password.length < 8) {
    setError(
      isHindi
        ? "पासवर्ड में कम से कम 8 अक्षर होने चाहिए।"
        : "Password must contain at least 8 characters."
    );
    return;
  }

  if (password !== confirmPassword) {
    setError(
      isHindi
        ? "दोनों पासवर्ड एक जैसे होने चाहिए।"
        : "Passwords do not match."
    );
    return;
  }

  setLoading(true);

  try {
    const response = await fetch(`${API_URL}/auth/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        reset_token: resetToken,
        new_password: password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail ||
          (isHindi ? "पासवर्ड रीसेट नहीं हो सका।" : "Password reset failed.")
      );
    }

    setPassword("");
    setConfirmPassword("");
    setOtp("");
    setResetToken("");
    setAuthMode("login");

    setSuccess(
      isHindi
        ? "पासवर्ड सफलतापूर्वक रीसेट हो गया। कृपया लॉगिन करें।"
        : "Password reset successfully. Please login."
    );
  } catch (error) {
    setError(
      error instanceof Error
        ? error.message
        : isHindi
          ? "पासवर्ड रीसेट नहीं हो सका।"
          : "Password reset failed."
    );
  } finally {
    setLoading(false);
  }
};
  if (screen === "splash") {
    return (
      <div className="splash-page">
        <div className="splash-glow splash-glow-one" />
        <div className="splash-glow splash-glow-two" />

        <div className="splash-content">
          <div className="splash-logo">
            <span>D</span>
          </div>
          <h1>
            FileZeno<span>-AI</span>
          </h1>
          <p className="splash-tagline">
            {isHindi ? "आपके दस्तावेज़। एक स्मार्ट डिजिटल जगह।" : "Your Documents. One Intelligent Space."}
          </p>
          <div className="splash-loader">
            <span />
            <span />
            <span />
          </div>
          <p className="splash-loading-text">
            {isHindi ? "आपका वर्कस्पेस तैयार हो रहा है..." : "Preparing your workspace..."}
          </p>
        </div>

        <div className="splash-footer">{isHindi ? "सुरक्षित · स्मार्ट · आसान" : "Secure · Smart · Simple"}</div>
      </div>
    );
  }

  if (screen === "onboarding") {
    return (
      <div className="onboarding-page">
        <div className="onboarding-decoration onboarding-decoration-top" />
        <div className="onboarding-decoration onboarding-decoration-bottom" />

       <div className="onboarding-top-actions">
  <label className="onboarding-language">
    <span>🌐</span>
    <select
      value={language}
      onChange={(event) =>
        onLanguageChange(event.target.value as "en" | "hi")
      }
      aria-label="Select language"
    >
      <option value="en">EN</option>
      <option value="hi">हिंदी</option>
    </select>
    <span className="language-chevron">⌄</span>
  </label>

  <button
    type="button"
    className="onboarding-skip"
    onClick={openLogin}
  >
    {isHindi ? "छोड़ें" : "Skip"} <span>›</span>
  </button>
</div>

        <div className="onboarding-brand-icon">
          <div className="onboarding-document-icon">
            <span>▤</span>
            <div className="onboarding-brain">✿</div>
          </div>
        </div>

        <h1 className="onboarding-logo">
          FileZeno <span>AI</span>
        </h1>

        <h2 className="onboarding-tagline">
          {currentPage.tagline}
        </h2>

        <div className="onboarding-underline" />

        <OnboardingIllustration />

        <div className="onboarding-description">
          <h2>{currentPage.title}</h2>
          <p>{currentPage.description}</p>
        </div>

        <div className="onboarding-features">
          {currentPage.features.map((feature, index) => (
            <div className="onboarding-feature" key={index}>
              <span className="feature-icon">{feature.icon}</span>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="onboarding-start"
          onClick={nextOnboarding}
        >
          {onboardingStep === onboardingPages.length - 1
  ? (isHindi ? "शुरू करें" : "Get Started")
  : (isHindi ? "अगला" : "Next")}
          <span>→</span>
        </button>

        <div className="onboarding-dots">
          {onboardingPages.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`onboarding-dot ${
                onboardingStep === index ? "active" : ""
              }`}
              onClick={() => setOnboardingStep(index)}
              aria-label={`Go to onboarding page ${index + 1}`}
              aria-current={onboardingStep === index ? "step" : undefined}
            />
          ))}
        </div>
      </div>
    );
  }
const isLoginScreen = authMode === "login";

const authText = {
  welcome: isHindi ? "वापसी पर स्वागत है!" : "Welcome Back!",
  createAccount: isHindi ? "खाता बनाएं!" : "Create Account!",
  forgotPassword: isHindi ? "पासवर्ड भूल गए?" : "Forgot Password?",
  verifyOTP: isHindi ? "OTP सत्यापित करें" : "Verify OTP",
  newPassword: isHindi ? "नया पासवर्ड बनाएं" : "Create New Password",
  login: isHindi ? "लॉगिन" : "Login",
  signup: isHindi ? "साइन अप" : "Sign Up",
  fullName: isHindi ? "पूरा नाम" : "Full Name",
  email: isHindi ? "ईमेल पता" : "Email Address",
  password: isHindi ? "पासवर्ड" : "Password",
  forgot: isHindi ? "पासवर्ड भूल गए?" : "Forgot Password?",
  wait: isHindi ? "कृपया प्रतीक्षा करें..." : "Please wait...",
  noAccount: isHindi ? "खाता नहीं है?" : "Don't have an account?",
  haveAccount: isHindi ? "पहले से खाता है?" : "Already have an account?",
  sendOTP: isHindi ? "OTP भेजें" : "Send OTP",
  sendingOTP: isHindi ? "OTP भेजा जा रहा है..." : "Sending OTP...",
  create: isHindi ? "खाता बनाएं" : "Create Account",
  showPassword: isHindi ? "पासवर्ड दिखाएं" : "Show password",
  hidePassword: isHindi ? "पासवर्ड छिपाएं" : "Hide password",
  goBack: isHindi ? "वापस जाएं" : "Go back",
};

const isForgotScreen = authMode === "forgot";
const isVerifyScreen = authMode === "verify";
const isResetScreen = authMode === "reset";

return (
  <div className="new-auth-page">
    <div className="new-auth-decoration new-auth-decoration-top" />
    <div className="new-auth-decoration new-auth-decoration-bottom" />
    <div className="new-auth-circle new-auth-circle-one" />
    <div className="new-auth-circle new-auth-circle-two" />

    <button
      type="button"
      className="new-auth-back"
      onClick={() => {
        if (authMode !== "login") {
          setAuthMode("login");
          setError("");
          setSuccess("");
        } else {
          setScreen("onboarding");
        }
      }}
      aria-label={authText.goBack}
    >
      ‹
    </button>

    <div className="new-auth-content">
      <AuthLogo />

      <div className="new-auth-heading">
        <h2>
          {isSignup
            ? authText.createAccount
            : isForgotScreen
              ? authText.forgotPassword
              : isVerifyScreen
                ? authText.verifyOTP
                : isResetScreen
                  ? authText.newPassword
                  : authText.welcome}
        </h2>

        <p>
          {isSignup
            ? (isHindi ? "अपना FileZeno अकाउंट बनाएं" : "Create your FileZeno account")
            : isForgotScreen
              ? (isHindi ? "अपना रजिस्टर्ड ईमेल पता दर्ज करें" : "Enter your registered email address")
              : isVerifyScreen
                ? (isHindi ? `${email} पर भेजा गया 6 अंकों का OTP दर्ज करें` : `Enter the 6-digit OTP sent to ${email}`)
                : isResetScreen
                  ? (isHindi ? "एक मजबूत नया पासवर्ड चुनें" : "Choose a strong new password")
                  : (isHindi ? "अपने अकाउंट में लॉगिन करें" : "Login to your account")}
        </p>
      </div>

      {(isLoginScreen || isSignup) && (
        <form className="new-auth-form" onSubmit={handleSubmit}>
          {isSignup && (
            <div className="new-auth-input-wrap">
              <span className="new-auth-field-icon">♙</span>
              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder={isHindi ? "पूरा नाम" : "Full Name"}
                autoComplete="name"
                required
                minLength={2}
                maxLength={150}
              />
            </div>
          )}

          <div className="new-auth-input-wrap">
            <span className="new-auth-field-icon">✉</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={authText.email}
              autoComplete="email"
              required
            />
          </div>

          <div className="new-auth-input-wrap">
            <span className="new-auth-field-icon">♙</span>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={authText.password}
              autoComplete={isSignup ? "new-password" : "current-password"}
              required
              minLength={8}
              maxLength={128}
            />

            <button
              type="button"
              className="new-auth-password-toggle"
              onClick={() => setShowPassword((previous) => !previous)}
              aria-label={showPassword ? authText.hidePassword : authText.showPassword}
            >
              {showPassword ? "◉" : "◎"}
            </button>
          </div>

          {!isSignup && (
            <button
              type="button"
              className="new-auth-forgot"
              onClick={() => {
                setAuthMode("forgot");
                setError("");
                setSuccess("");
              }}
            >
              {authText.forgot}
            </button>
          )}

          {error && (
            <div className="new-auth-error" role="alert">
              {error}
            </div>
          )}

          {success && (
            <div className="new-auth-success" role="status">
              {success}
            </div>
          )}

          <button
            type="submit"
            className="new-auth-submit"
            disabled={loading}
          >
            {loading
              ? authText.wait
              : isSignup
                ? authText.create
                : authText.login}
          </button>
        </form>
      )}

      {isForgotScreen && (
        <form className="new-auth-form" onSubmit={handleForgotPassword}>
          <div className="new-auth-input-wrap">
            <span className="new-auth-field-icon">✉</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={authText.email}
              autoComplete="email"
              required
            />
          </div>

          {error && (
            <div className="new-auth-error" role="alert">
              {error}
            </div>
          )}

          {success && (
            <div className="new-auth-success" role="status">
              {success}
            </div>
          )}

          <button
            className="new-auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? authText.sendingOTP : authText.sendOTP}
          </button>
        </form>
      )}{isVerifyScreen && (
  <form className="new-auth-form" onSubmit={handleVerifyOTP}>
    <div className="new-auth-input-wrap">
      <span className="new-auth-field-icon">⌑</span>
      <input
        type="text"
        inputMode="numeric"
        value={otp}
        onChange={(event) =>
          setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
        }
        placeholder={isHindi ? "6 अंकों का OTP दर्ज करें" : "Enter 6-digit OTP"}
        autoComplete="one-time-code"
        maxLength={6}
        required
      />
    </div>

    {error && (
      <div className="new-auth-error" role="alert">
        {error}
      </div>
    )}

    {success && (
      <div className="new-auth-success" role="status">
        {success}
      </div>
    )}

    <button className="new-auth-submit" type="submit" disabled={loading}>
      {loading
        ? (isHindi ? "सत्यापन हो रहा है..." : "Verifying...")
        : authText.verifyOTP}
    </button>

    <button
      type="button"
      className="new-auth-forgot"
      onClick={() => {
        setAuthMode("forgot");
        setOtp("");
        setError("");
        setSuccess("");
      }}
    >
      {isHindi ? "नया OTP प्राप्त करें" : "Request a new OTP"}
    </button>
  </form>
)}

{isResetScreen && (
  <form className="new-auth-form" onSubmit={handleResetPassword}>
    <div className="new-auth-input-wrap">
      <span className="new-auth-field-icon">♙</span>
      <input
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder={isHindi ? "नया पासवर्ड" : "New Password"}
        autoComplete="new-password"
        minLength={8}
        maxLength={128}
        required
      />
      <button
        type="button"
        className="new-auth-password-toggle"
        onClick={() => setShowPassword((previous) => !previous)}
        aria-label={showPassword ? authText.hidePassword : authText.showPassword}
      >
        {showPassword ? "◉" : "◎"}
      </button>
    </div>

    <div className="new-auth-input-wrap">
      <span className="new-auth-field-icon">🔒</span>
      <input
        type="password"
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
        placeholder={isHindi ? "पासवर्ड की पुष्टि करें" : "Confirm Password"}
        autoComplete="new-password"
        required
      />
    </div>

    {error && (
      <div className="new-auth-error" role="alert">
        {error}
      </div>
    )}

    <button className="new-auth-submit" type="submit" disabled={loading}>
      {loading
        ? (isHindi ? "अपडेट हो रहा है..." : "Updating...")
        : (isHindi ? "पासवर्ड रीसेट करें" : "Reset Password")}
    </button>
  </form>
)}

{isLoginScreen && !isSignup && (
  <>
    <div className="new-auth-divider">
      <span />
      <b>{isHindi ? "या" : "OR"}</b>
      <span />
    </div>

    <div className="new-auth-google" id="google-login-button" />

    {loading && (
      <p className="new-auth-loading">
        {isHindi ? "साइन इन हो रहा है..." : "Signing in..."}
      </p>
    )}
  </>
)}

{isLoginScreen && !isSignup && (
  <div className="new-auth-switch">
    <span>{authText.noAccount}</span>
    <button
      type="button"
      onClick={() => {
        setIsSignup(true);
        setError("");
        setSuccess("");
        setPassword("");
        setConfirmPassword("");
      }}
    >
      {authText.signup}
    </button>
  </div>
)}

{isSignup && (
  <div className="new-auth-switch">
    <span>{authText.haveAccount}</span>
    <button
      type="button"
      onClick={() => {
        setIsSignup(false);
        setError("");
        setSuccess("");
        setPassword("");
        setConfirmPassword("");
      }}
    >
      {authText.login}
    </button>
  </div>
)}
        

        {(isForgotScreen || isVerifyScreen || isResetScreen) && (
          <div className="new-auth-switch">
            <button
              type="button"
              onClick={() => {
                setAuthMode("login");
                setError("");
                setSuccess("");
                setOtp("");
                setPassword("");
                setResetToken("");
              }}
            >
              Back to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AuthPage;
