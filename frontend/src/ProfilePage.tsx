
import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

type ProfileForm = {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  house: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
  country: string;
  aadhaar: string;
  pan: string;
};

type Section = "personal" | "address" | "identity" | "security" | null;

type ProfilePageProps = {
  userName: string;
  token: string | null;
  apiUrl: string;
  onBack: () => void;
  onNameChange: (name: string) => void;
  language: "en" | "hi";
};

const emptyProfile: ProfileForm = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  house: "",
  street: "",
  city: "",
  state: "",
  pinCode: "",
  country: "India",
  aadhaar: "",
  pan: "",
};

function isValidDate(value: string) {
  const parts = value.split("/");
  if (parts.length !== 3 || parts[0].length !== 2 || parts[1].length !== 2 || parts[2].length !== 4) return false;

  const day = Number(parts[0]);
  const month = Number(parts[1]);
  const year = Number(parts[2]);

  if (year < 1900 || year > new Date().getFullYear()) return false;

  const date = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day &&
    date <= today;
}

function ProfilePage({
  userName,
  token,
  apiUrl,
  onBack,
  onNameChange,
  language,
}: ProfilePageProps) {
  const location = useLocation();
  const isHindi = language === "hi";

  const t = {
    workspace: isHindi ? "कार्यस्थान" : "Workspace",
    myProfile: isHindi ? "मेरी प्रोफाइल" : "My Profile",
    profileDescription: isHindi
      ? "अपनी व्यक्तिगत जानकारी और अकाउंट विवरण मैनेज करें।"
      : "Manage your personal information and account details.",
    back: isHindi ? "← वापस" : "← Back",
    personalWorkspace: isHindi ? "व्यक्तिगत वर्कस्पेस" : "Personal Workspace",
    yourName: isHindi ? "आपका नाम" : "Your Name",
    emailUnavailable: isHindi ? "ईमेल उपलब्ध नहीं है" : "Email not available",
    notAdded: isHindi ? "अभी नहीं जोड़ा गया" : "Not added yet",
    loading: isHindi ? "प्रोफाइल जानकारी लोड हो रही है..." : "Loading profile details...",
    loginAgain: isHindi
      ? "अपनी प्रोफाइल देखने के लिए दोबारा लॉगिन करें।"
      : "Please login again to access your profile.",
    loginError: isHindi ? "कृपया दोबारा लॉगिन करें।" : "Please login again.",
    loadError: isHindi ? "प्रोफाइल लोड नहीं हो सकी।" : "Unable to load profile.",
    saveError: isHindi ? "बदलाव सेव नहीं हो सके।" : "Unable to save changes.",
    saved: isHindi ? "बदलाव सफलतापूर्वक सेव हो गए।" : "Changes saved successfully.",
    personal: isHindi ? "व्यक्तिगत विवरण" : "Personal Details",
    personalDesc: isHindi
      ? "आपकी व्यक्तिगत और संपर्क जानकारी"
      : "Your personal and contact information",
    address: isHindi ? "पते का विवरण" : "Address Details",
    addressDesc: isHindi ? "आपका आवासीय पता" : "Your residential address",
    identity: isHindi ? "पहचान का विवरण" : "Identity Details",
    identityDesc: isHindi ? "आधार और PAN की जानकारी" : "Aadhaar and PAN information",
    security: isHindi ? "अकाउंट सुरक्षा" : "Account Security",
    securityDesc: isHindi
      ? "अपने अकाउंट की सुरक्षा मैनेज करें"
      : "Manage your account protection",
    fullName: isHindi ? "पूरा नाम" : "Full Name",
    fullNamePlaceholder: isHindi ? "पूरा नाम लिखें" : "Enter full name",
    email: isHindi ? "ईमेल पता" : "Email Address",
    phone: isHindi ? "मोबाइल नंबर" : "Mobile Number",
    phonePlaceholder: isHindi ? "मोबाइल नंबर लिखें" : "Enter mobile number",
    dob: isHindi ? "जन्म तिथि" : "Date of Birth",
    gender: isHindi ? "लिंग" : "Gender",
    selectGender: isHindi ? "लिंग चुनें" : "Select gender",
    male: isHindi ? "पुरुष" : "Male",
    female: isHindi ? "महिला" : "Female",
    other: isHindi ? "अन्य" : "Other",
    preferNot: isHindi ? "बताना नहीं चाहते" : "Prefer not to say",
    house: isHindi ? "मकान / फ्लैट" : "House / Flat",
    housePlaceholder: isHindi ? "मकान या फ्लैट नंबर लिखें" : "Enter house or flat number",
    street: isHindi ? "सड़क / इलाका" : "Street / Locality",
    streetPlaceholder: isHindi ? "सड़क या इलाके का नाम लिखें" : "Enter street or locality",
    city: isHindi ? "शहर" : "City",
    cityPlaceholder: isHindi ? "शहर लिखें" : "Enter city",
    state: isHindi ? "राज्य" : "State",
    statePlaceholder: isHindi ? "राज्य लिखें" : "Enter state",
    pin: isHindi ? "पिन कोड" : "PIN Code",
    pinPlaceholder: isHindi ? "6 अंकों का पिन कोड" : "6-digit PIN code",
    country: isHindi ? "देश" : "Country",
    countryPlaceholder: isHindi ? "देश लिखें" : "Enter country",
    private: isHindi ? "निजी" : "Private",
    aadhaar: isHindi ? "आधार नंबर" : "Aadhaar Number",
    pan: isHindi ? "PAN नंबर" : "PAN Number",
    aadhaarPlaceholder: isHindi ? "12 अंकों का आधार नंबर" : "12-digit Aadhaar number",
    panPlaceholder: isHindi ? "PAN नंबर लिखें" : "Enter PAN number",
    savedSecurely: isHindi
      ? "सुरक्षित रूप से सेव है — अपडेट करने के लिए नया नंबर लिखें"
      : "Saved securely — enter new number to update",
    savedAadhaar: isHindi
      ? "•••• •••• •••• (सुरक्षित रूप से सेव)"
      : "•••• •••• •••• (Saved securely)",
    savedPan: isHindi
      ? "•••••••••• (सुरक्षित रूप से सेव)"
      : "•••••••••• (Saved securely)",
    
    hide: isHindi ? "छिपाएं" : "Hide",
    view: isHindi ? "देखें" : "View",
    privacyNote: isHindi
      ? "आपकी पहचान संबंधी जानकारी सुरक्षित रूप से स्टोर की जाती है। खाली छोड़ने पर पहले से सेव नंबर नहीं बदले जाएंगे।"
      : "Your identity details are stored securely. Existing saved numbers are not replaced when left empty.",
    cancel: isHindi ? "रद्द करें" : "Cancel",
    saving: isHindi ? "सेव हो रहा है..." : "Saving...",
    save: isHindi ? "बदलाव सेव करें" : "Save Changes",
    edit: isHindi ? "विवरण बदलें" : "Edit Details",
    password: isHindi ? "पासवर्ड" : "Password",
    passwordDesc: isHindi ? "अपने अकाउंट का पासवर्ड मैनेज करें।" : "Manage your account password.",
    mpin: isHindi ? "4 अंकों का mPIN" : "4-digit mPIN",
    mpinDesc: isHindi
      ? "अपने FileZeno अकाउंट को सुरक्षित तरीके से अनलॉक करें।"
      : "Securely unlock your FileZeno account.",
    verification: isHindi ? "ईमेल वेरिफिकेशन" : "Email Verification",
    verificationDesc: isHindi ? "अपना ईमेल पता वेरिफाई करें।" : "Verify your email address.",
    comingSoon: isHindi ? "जल्द आ रहा है" : "Coming Soon",
    invalidName: isHindi ? "अपना पूरा नाम लिखें।" : "Please enter your full name.",
    invalidPhone: isHindi ? "सही मोबाइल नंबर लिखें।" : "Enter a valid mobile number.",
    invalidDate: isHindi
      ? "DD/MM/YYYY फॉर्मेट में सही तारीख लिखें।"
      : "Enter a valid date in DD/MM/YYYY format.",
    invalidPin: isHindi
      ? "पिन कोड में ठीक 6 अंक होने चाहिए।"
      : "PIN Code must contain exactly 6 digits.",
    invalidAadhaar: isHindi
      ? "आधार नंबर में ठीक 12 अंक होने चाहिए।"
      : "Aadhaar must contain exactly 12 digits.",
    invalidPan: isHindi ? "सही PAN नंबर लिखें।" : "Enter a valid PAN number.",
    identityRequired: isHindi
      ? "अपडेट करने के लिए आधार या PAN लिखें।"
      : "Enter Aadhaar or PAN to update.",
  };

  const [form, setForm] = useState<ProfileForm>({
    ...emptyProfile,
    fullName: userName || "",
  });

  const [originalForm, setOriginalForm] = useState<ProfileForm>(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<Section>(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  const [showAadhaar, setShowAadhaar] = useState(false);
  const [showPan, setShowPan] = useState(false);
  const [aadhaarSaved, setAadhaarSaved] = useState(false);
  const [panSaved, setPanSaved] = useState(false);

  const updateField = (field: keyof ProfileForm, value: string) => {
    setForm(previous => ({ ...previous, [field]: value }));
    setMessage("");
  };

  const showError = (text: string) => {
    setMessageType("error");
    setMessage(text);
  };

  const loadProfile = useCallback(async () => {
    if (!token) {
      setLoading(false);
      showError(t.loginAgain);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${apiUrl}/profile/`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || t.loadError);

      const profile: ProfileForm = {
        fullName: data.full_name || "",
        email: data.email || "",
        phone: data.phone || "",
        dateOfBirth: data.date_of_birth || "",
        gender: data.gender || "",
        house: data.house || "",
        street: data.street || "",
        city: data.city || "",
        state: data.state || "",
        pinCode: data.pin_code || "",
        country: data.country || "India",
        aadhaar: "",
        pan: "",
      };

      setForm(profile);
      setOriginalForm(profile);
      setAadhaarSaved(Boolean(data.aadhaar));
      setPanSaved(Boolean(data.pan));
      setMessage("");
    } catch (error) {
      showError(error instanceof Error ? error.message : t.loadError);
    } finally {
      setLoading(false);
    }
  }, [apiUrl, token, language]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  useEffect(() => {
    if (loading) return;

    const sectionId = location.hash.replace("#", "");
    if (!sectionId) return;

    const timer = window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);

    return () => window.clearTimeout(timer);
  }, [loading, location.hash]);

  const startEditing = (section: Section) => {
    setOriginalForm(form);
    setEditing(section);
    setMessage("");
  };

  const cancelEditing = () => {
    setForm(originalForm);
    setEditing(null);
    setShowAadhaar(false);
    setShowPan(false);
    setMessage("");
  };

  const handleDateChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    let formatted = digits;

    if (digits.length > 4) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
    } else if (digits.length > 2) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}`;
    }

    updateField("dateOfBirth", formatted);
  };

  const handleSave = async (section: Exclude<Section, null>) => {
    if (!token) {
      showError(t.loginError);
      return;
    }

    const fullName = form.fullName.trim();
    const phone = form.phone.trim();
    const pinCode = form.pinCode.trim();
    const aadhaar = form.aadhaar.trim();
    const pan = form.pan.trim().toUpperCase();

    if (section === "personal") {
      if (fullName.length < 2) return showError(t.invalidName);

      if (phone) {
        const digits = phone.replace(/\D/g, "");
        if (digits.length < 10 || digits.length > 15) return showError(t.invalidPhone);
      }

      if (form.dateOfBirth && !isValidDate(form.dateOfBirth)) {
        return showError(t.invalidDate);
      }
    }

    if (section === "address" && pinCode && !/^\d{6}$/.test(pinCode)) {
      return showError(t.invalidPin);
    }

    if (section === "identity") {
      if (aadhaar && !/^\d{12}$/.test(aadhaar)) return showError(t.invalidAadhaar);
      if (pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) return showError(t.invalidPan);
      if (!aadhaar && !pan) return showError(t.identityRequired);
    }

    const profileData = {
      full_name: section === "personal" ? fullName : form.fullName,
      phone: section === "personal" ? phone || null : form.phone || null,
      date_of_birth: form.dateOfBirth || null,
      gender: form.gender || null,
      house: form.house.trim() || null,
      street: form.street.trim() || null,
      city: form.city.trim() || null,
      state: form.state.trim() || null,
      pin_code: pinCode || null,
      country: form.country.trim() || null,
      aadhaar: section === "identity" ? aadhaar || null : null,
      pan: section === "identity" ? pan || null : null,
    };

    try {
      setSaving(true);
      setMessage("");

      const response = await fetch(`${apiUrl}/profile/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileData),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || t.saveError);

      if (section === "identity") {
        if (aadhaar) setAadhaarSaved(true);
        if (pan) setPanSaved(true);
        setForm(previous => ({ ...previous, aadhaar: "", pan: "" }));
      }

      if (section === "personal") onNameChange(fullName);

      setEditing(null);
      setShowAadhaar(false);
      setShowPan(false);

      await loadProfile();

      setMessageType("success");
      setMessage(t.saved);
    } catch (error) {
      showError(error instanceof Error ? error.message : t.saveError);
    } finally {
      setSaving(false);
    }
  };

  const inputField = (
    label: string,
    field: keyof ProfileForm,
    placeholder: string,
    type = "text",
    maxLength?: number
  ) => (
    <div className="profile-field">
      <label htmlFor={`profile-${field}`}>{label}</label>
      <input
        id={`profile-${field}`}
        type={type}
        value={form[field]}
        placeholder={placeholder}
        maxLength={maxLength}
        autoComplete="off"
        disabled={saving}
        onChange={event => updateField(field, event.target.value)}
      />
    </div>
  );

  const displayField = (label: string, value: string) => (
    <div className="profile-field">
      <label>{label}</label>
      <p className="profile-display-value">{value || t.notAdded}</p>
    </div>
  );

  const sectionActions = (section: Exclude<Section, null>) => (
    <div className="profile-save-actions">
      {editing === section ? (
        <>
          <button type="button" className="secondary-button" onClick={cancelEditing} disabled={saving}>
            {t.cancel}
          </button>
          <button type="button" className="primary-button" onClick={() => handleSave(section)} disabled={saving}>
            {saving ? t.saving : t.save}
          </button>
        </>
      ) : (
        <button type="button" className="secondary-button" onClick={() => startEditing(section)}>
          {t.edit}
        </button>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="profile-page">
        <div className="panel profile-section">
          <p>{t.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-page-header">
        <div>
          <p className="breadcrumb">{t.workspace} / {t.myProfile}</p>
          <h2>{t.myProfile}</h2>
          <p className="page-description">{t.profileDescription}</p>
        </div>
        <button type="button" className="secondary-button" onClick={onBack}>
          {t.back}
        </button>
      </div>

      <div className="profile-overview panel">
        <div className="profile-large-avatar">
          {form.fullName.trim().charAt(0).toUpperCase() || "U"}
        </div>
        <div className="profile-overview-info">
          <h3>{form.fullName || t.yourName}</h3>
          <p>{form.email || t.emailUnavailable}</p>
          <span>{t.personalWorkspace}</span>
        </div>
      </div>

      {message && (
        <div className="notification" role={messageType === "error" ? "alert" : "status"}>
          {message}
        </div>
      )}

      <section id="personal" className="panel profile-section">
        <div className="profile-section-heading">
          <div>
            <h3>{t.personal}</h3>
            <p>{t.personalDesc}</p>
          </div>
        </div>

        <div className="profile-form-grid">
          {editing === "personal" ? (
            <>
              {inputField(t.fullName, "fullName", t.fullNamePlaceholder)}
              {displayField(t.email, form.email)}
              {inputField(t.phone, "phone", t.phonePlaceholder, "tel", 15)}

              <div className="profile-field">
                <label>{t.dob}</label>
                <input
                  value={form.dateOfBirth}
                  placeholder="DD/MM/YYYY"
                  maxLength={10}
                  onChange={event => handleDateChange(event.target.value)}
                />
              </div>

              <div className="profile-field">
                <label>{t.gender}</label>
                <select
                  value={form.gender}
                  onChange={event => updateField("gender", event.target.value)}
                >
                  <option value="">{t.selectGender}</option>
                  <option value="Male">{t.male}</option>
                  <option value="Female">{t.female}</option>
                  <option value="Other">{t.other}</option>
                  <option value="Prefer not to say">{t.preferNot}</option>
                </select>
              </div>
            </>
          ) : (
            <>
              {displayField(t.fullName, form.fullName)}
              {displayField(t.email, form.email)}
              {displayField(t.phone, form.phone)}
              {displayField(t.dob, form.dateOfBirth)}
              {displayField(t.gender, form.gender ? (
                form.gender === "Male" ? t.male :
                form.gender === "Female" ? t.female :
                form.gender === "Other" ? t.other :
                t.preferNot
              ) : "")}
            </>
          )}
        </div>
        {sectionActions("personal")}
      </section>

      <section id="address" className="panel profile-section">
        <div className="profile-section-heading">
          <div>
            <h3>{t.address}</h3>
            <p>{t.addressDesc}</p>
          </div>
        </div>

        <div className="profile-form-grid">
          {editing === "address" ? (
            <>
              {inputField(t.house, "house", t.housePlaceholder)}
              {inputField(t.street, "street", t.streetPlaceholder)}
              {inputField(t.city, "city", t.cityPlaceholder)}
              {inputField(t.state, "state", t.statePlaceholder)}
              {inputField(t.pin, "pinCode", t.pinPlaceholder, "text", 6)}
              {inputField(t.country, "country", t.countryPlaceholder)}
            </>
          ) : (
            <>
              {displayField(t.house, form.house)}
              {displayField(t.street, form.street)}
              {displayField(t.city, form.city)}
              {displayField(t.state, form.state)}
              {displayField(t.pin, form.pinCode)}
              {displayField(t.country, form.country)}
            </>
          )}
        </div>
        {sectionActions("address")}
      </section>

      <section id="identity" className="panel profile-section">
        <div className="profile-section-heading">
          <div>
            <h3>{t.identity}</h3>
            <p>{t.identityDesc}</p>
          </div>
          <span className="privacy-label">{t.private}</span>
        </div>

        <div className="profile-form-grid">
          {editing === "identity" ? (
            <>
              <div className="profile-field">
                <label>{t.aadhaar}</label>
                <div className="identity-input-wrapper">
                  <input
                    type={showAadhaar ? "text" : "password"}
                    value={form.aadhaar}
                    placeholder={aadhaarSaved ? t.savedSecurely : t.aadhaarPlaceholder}
                    maxLength={12}
                    inputMode="numeric"
                    onChange={event => updateField("aadhaar", event.target.value.replace(/\D/g, "").slice(0, 12))}
                  />
                  <button type="button" className="view-password-button" onClick={() => setShowAadhaar(!showAadhaar)}>
                    {showAadhaar ? t.hide : t.view}
                  </button>
                </div>
              </div>

              <div className="profile-field">
                <label>{t.pan}</label>
                <div className="identity-input-wrapper">
                  <input
                    type={showPan ? "text" : "password"}
                    value={form.pan}
                    placeholder={panSaved ? t.savedSecurely : t.panPlaceholder}
                    maxLength={10}
                    onChange={event => updateField("pan", event.target.value.toUpperCase())}
                  />
                  <button type="button" className="view-password-button" onClick={() => setShowPan(!showPan)}>
                    {showPan ? t.hide : t.view}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              {displayField(t.aadhaar, aadhaarSaved ? t.savedAadhaar : t.notAdded)}
              {displayField(t.pan, panSaved ? t.savedPan : t.notAdded)}
            </>
          )}
        </div>

        <p className="privacy-note">{t.privacyNote}</p>
        {sectionActions("identity")}
      </section>

      <section className="panel profile-section">
        <div className="profile-section-heading">
          <div>
            <h3>{t.security}</h3>
            <p>{t.securityDesc}</p>
          </div>
        </div>

        <div className="security-row">
          <div>
            <strong>{t.password}</strong>
            <p>{t.passwordDesc}</p>
          </div>
          <span className="coming-soon">{t.comingSoon}</span>
        </div>

        <div className="security-row">
          <div>
            <strong>{t.mpin}</strong>
            <p>{t.mpinDesc}</p>
          </div>
          <span className="coming-soon">{t.comingSoon}</span>
        </div>

        <div className="security-row">
          <div>
            <strong>{t.verification}</strong>
            <p>{t.verificationDesc}</p>
          </div>
          <span className="coming-soon">{t.comingSoon}</span>
        </div>

        {sectionActions("security")}
      </section>
    </div>
  );
}

export default ProfilePage;
