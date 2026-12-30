
import { useNavigate } from "react-router-dom";

type SettingsProps = {
  userName: string;
  onLogout: () => void;
  language: "en" | "hi";
};

function Settings({ userName, onLogout, language }: SettingsProps) {
  const navigate = useNavigate();
  const isHindi = language === "hi";

  const t = {
    breadcrumb: isHindi ? "कार्यस्थान / सेटिंग्स" : "Workspace / Settings",
    title: isHindi ? "सेटिंग्स" : "Settings",
    description: isHindi
      ? "अपना अकाउंट और ऐप की प्राथमिकताएं मैनेज करें।"
      : "Manage your account and application preferences.",
    accountInfo: isHindi ? "अकाउंट जानकारी" : "Account Information",
    accountInfoDesc: isHindi
      ? "आपका व्यक्तिगत वर्कस्पेस अकाउंट।"
      : "Your personal workspace account.",
    accountName: isHindi ? "अकाउंट का नाम" : "Account Name",
    workspace: isHindi ? "वर्कस्पेस" : "Workspace",
    personalWorkspace: isHindi ? "व्यक्तिगत वर्कस्पेस" : "Personal Workspace",
    manageProfile: isHindi ? "प्रोफाइल मैनेज करें" : "Manage Profile",
    personalInfo: isHindi ? "व्यक्तिगत जानकारी" : "Personal Information",
    personalInfoDesc: isHindi
      ? "अपनी व्यक्तिगत और पहचान संबंधी जानकारी मैनेज करें।"
      : "Manage your personal and identity details.",
    personalDetails: isHindi ? "व्यक्तिगत विवरण" : "Personal Details",
    personalDetailsDesc: isHindi
      ? "नाम, ईमेल, मोबाइल नंबर और जन्म तिथि।"
      : "Name, email, mobile number and date of birth.",
    editDetails: isHindi ? "विवरण बदलें" : "Edit Details",
    addressDetails: isHindi ? "पते का विवरण" : "Address Details",
    addressDesc: isHindi
      ? "मकान, सड़क, शहर, राज्य और पिन कोड।"
      : "House, street, city, state and PIN code.",
    editAddress: isHindi ? "पता बदलें" : "Edit Address",
    identityDetails: isHindi ? "पहचान का विवरण" : "Identity Details",
    identityDesc: isHindi
      ? "आधार और PAN की जानकारी।"
      : "Aadhaar and PAN information.",
    manageIdentity: isHindi ? "पहचान मैनेज करें" : "Manage Identity",
    subscription: isHindi ? "सब्सक्रिप्शन और बिलिंग" : "Subscription & Billing",
    subscriptionDesc: isHindi
      ? "अपना प्लान और सब्सक्रिप्शन मैनेज करें।"
      : "Manage your plan and subscription.",
    viewPlans: isHindi ? "प्लान देखें" : "View Plans",
    security: isHindi ? "अकाउंट सुरक्षा" : "Account Security",
    securityDesc: isHindi
      ? "अपने अकाउंट को सुरक्षित रखें।"
      : "Keep your account secure.",
    password: isHindi ? "पासवर्ड और लॉगिन" : "Password & Login",
    passwordDesc: isHindi
      ? "अपने अकाउंट के लॉगिन को मैनेज करें।"
      : "Manage your account authentication.",
    mpin: isHindi ? "4 अंकों का mPIN" : "4-digit mPIN",
    mpinDesc: isHindi
      ? "तेज़ और सुरक्षित अकाउंट एक्सेस।"
      : "Quick and secure account access.",
    comingSoon: isHindi ? "जल्द आ रहा है" : "Coming Soon",
    signOut: isHindi ? "साइन आउट" : "Sign Out",
    signOutDesc: isHindi
      ? "अपने FileZeno AI अकाउंट से साइन आउट करें।"
      : "Sign out of your FileZeno AI account.",
    logout: isHindi ? "लॉगआउट" : "Logout",
  };

  const openProfileSection = (section: string) => {
    navigate(`/profile#${section}`);
  };

  return (
    <div className="settings-page">
      <header className="page-header">
        <div>
          <p className="breadcrumb">{t.breadcrumb}</p>
          <h2>{t.title}</h2>
          <p className="page-description">{t.description}</p>
        </div>
      </header>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h3>{t.accountInfo}</h3>
            <p>{t.accountInfoDesc}</p>
          </div>
        </div>

        <div className="settings-info">
          <div>
            <span className="field-label">{t.accountName}</span>
            <p>{userName}</p>
          </div>
          <div>
            <span className="field-label">{t.workspace}</span>
            <p>{t.personalWorkspace}</p>
          </div>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => openProfileSection("personal")}
        >
          {t.manageProfile}
        </button>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h3>{t.personalInfo}</h3>
            <p>{t.personalInfoDesc}</p>
          </div>
        </div>

        <div className="settings-info">
          <div>
            <strong>{t.personalDetails}</strong>
            <p>{t.personalDetailsDesc}</p>
          </div>
          <button
            type="button"
            className="secondary-button"
            onClick={() => openProfileSection("personal")}
          >
            {t.editDetails}
          </button>
        </div>

        <div className="settings-info">
          <div>
            <strong>{t.addressDetails}</strong>
            <p>{t.addressDesc}</p>
          </div>
          <button
            type="button"
            className="secondary-button"
            onClick={() => openProfileSection("address")}
          >
            {t.editAddress}
          </button>
        </div>

        <div className="settings-info">
          <div>
            <strong>{t.identityDetails}</strong>
            <p>{t.identityDesc}</p>
          </div>
          <button
            type="button"
            className="secondary-button"
            onClick={() => openProfileSection("identity")}
          >
            {t.manageIdentity}
          </button>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h3>{t.subscription}</h3>
            <p>{t.subscriptionDesc}</p>
          </div>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => navigate("/subscription")}
        >
          {t.viewPlans}
        </button>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h3>{t.security}</h3>
            <p>{t.securityDesc}</p>
          </div>
        </div>

        <div className="settings-info">
          <div>
            <strong>{t.password}</strong>
            <p>{t.passwordDesc}</p>
          </div>
          <span className="coming-soon">{t.comingSoon}</span>
        </div>

        <div className="settings-info">
          <div>
            <strong>{t.mpin}</strong>
            <p>{t.mpinDesc}</p>
          </div>
          <span className="coming-soon">{t.comingSoon}</span>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h3>{t.signOut}</h3>
            <p>{t.signOutDesc}</p>
          </div>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={onLogout}
        >
          {t.logout}
        </button>
      </section>
    </div>
  );
}

export default Settings;
