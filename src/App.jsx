
import { useState } from "react";

function App() {

  const [selectedScheme, setSelectedScheme] = useState(null);

  // User profile form data
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    state: "",
    district: "",
    occupation: "",
    incomeRange: ""
  });

  const [submittedProfile, setSubmittedProfile] = useState(null);
  const [eligibilityResult, setEligibilityResult] = useState("");
  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const checkEligibility = () => {
  if (formData.occupation === "Farmer") {
    setEligibilityResult("Farmer Schemes matched!");

  } else if (formData.occupation === "Student") {
    setEligibilityResult("Student Schemes matched!");

  } else if (formData.occupation === "Senior Citizen") {
    setEligibilityResult("Senior Citizen Schemes matched!");

  } else if (formData.occupation === "Homemaker") {
    setEligibilityResult("Women Schemes matched!");

  } else {
    setEligibilityResult("No sample category matched.");
  }
};
  // Handle form submission
const handleSubmit = (e) => {
  e.preventDefault();

  setSubmittedProfile({ ...formData });

  checkEligibility();
};

  const schemes = [
    {
      id: 1,
      title: "Farmer Schemes",
      description: "Explore government support and benefits for farmers.",
      icon: "🌾",
      details: "Find information about agriculture support, farmer welfare programs, and related government services."
    },
    {
      id: 2,
      title: "Student Schemes",
      description: "Find scholarships and educational support.",
      icon: "🎓",
      details: "Explore educational scholarships, financial assistance information, and student welfare programs."
    },
    {
      id: 3,
      title: "Women Schemes",
      description: "Discover schemes supporting women empowerment.",
      icon: "👩",
      details: "Learn about women empowerment programs, skill development, and government support services."
    },
    {
      id: 4,
      title: "Senior Citizen Schemes",
      description: "Explore welfare schemes for senior citizens.",
      icon: "👴",
      details: "Find information about senior citizen welfare, pension-related services, and support programs."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-blue-700 text-white p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">

          <h1 className="text-2xl font-bold">
            JAN SEVA AI
          </h1>

          <div className="flex gap-6">
            <a href="#">Home</a>
            <a href="#about">About</a>
            <a href="#schemes">Schemes</a>
            <a href="#profile">Profile</a>
          </div>

        </div>
      </nav>

      {/* Welcome Section */}
      <section id="about" className="text-center py-16 px-4">

        <h2 className="text-4xl font-bold text-blue-700 mb-4">
          Welcome to JAN SEVA AI
        </h2>

        <p className="text-gray-600 text-lg">
          Discover Government Schemes and Benefits Easily.
        </p>

        <a
          href="#schemes"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg mt-6 hover:bg-blue-800"
        >
          Explore Government Schemes
        </a>

      </section>

      {/* Government Schemes */}
      <section
        id="schemes"
        className="max-w-6xl mx-auto px-6 py-12"
      >

        <h2 className="text-3xl font-bold text-center text-blue-700 mb-3">
          Government Schemes
        </h2>

        <p className="text-center text-gray-600 mb-10">
          Find benefits based on your needs.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {schemes.map((scheme) => (

            <div
              key={scheme.id}
              className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition"
            >

              <div className="text-5xl mb-4">
                {scheme.icon}
              </div>

              <h3 className="text-xl font-bold text-blue-700 mb-3">
                {scheme.title}
              </h3>

              <p className="text-gray-600 mb-5">
                {scheme.description}
              </p>

              <button
                onClick={() => setSelectedScheme(scheme)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
              >
                Learn More
              </button>

            </div>

          ))}

        </div>

      </section>

      {/* User Profile Form */}
      <section id="profile" className="max-w-2xl mx-auto px-6 py-12">

        <h2 className="text-3xl font-bold text-center text-blue-700 mb-3">
          User Profile
        </h2>

        <p className="text-center text-gray-600 mb-8">
          Enter your details to explore relevant government schemes.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg space-y-5"
        >

          {/* Full Name */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Age */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Age
            </label>

            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter your age"
              min="1"
              max="120"
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* State */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              State
            </label>

            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 p-3 rounded-lg"
            >
              <option value="">Select State</option>
              <option value="Telangana">Telangana</option>
              <option value="Andhra Pradesh">Andhra Pradesh</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* District */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              District
            </label>

            <input
              type="text"
              name="district"
              value={formData.district}
              onChange={handleChange}
              placeholder="Enter your district"
              required
              className="w-full border border-gray-300 p-3 rounded-lg"
            />
          </div>

          {/* Occupation */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Occupation
            </label>

            <select
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 p-3 rounded-lg"
            >
              <option value="">Select Occupation</option>
              <option value="Student">Student</option>
              <option value="Farmer">Farmer</option>
              <option value="Employee">Employee</option>
              <option value="Self Employed">Self Employed</option>
              <option value="Homemaker">Homemaker</option>
              <option value="Unemployed">Unemployed</option>
              <option value="Senior Citizen">Senior Citizen</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Annual Income */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Annual Income Range
            </label>

            <select
              name="incomeRange"
              value={formData.incomeRange}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 p-3 rounded-lg"
            >
              <option value="">Select Income Range</option>
              <option value="Below ₹1 Lakh">Below ₹1 Lakh</option>
              <option value="₹1–2.5 Lakhs">₹1–2.5 Lakhs</option>
              <option value="₹2.5–5 Lakhs">₹2.5–5 Lakhs</option>
              <option value="Above ₹5 Lakhs">Above ₹5 Lakhs</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-800"
          >
            Submit Profile
          </button>

        </form>

        {/* Submitted Profile */}
        {submittedProfile && (

          <div className="bg-white p-6 mt-6 rounded-xl shadow-lg">

            <h3 className="text-2xl font-bold text-green-700 mb-4">
              Profile Submitted Successfully!
            </h3>

            <p><strong>Name:</strong> {submittedProfile.fullName}</p>
            <p><strong>Age:</strong> {submittedProfile.age}</p>
            <p><strong>State:</strong> {submittedProfile.state}</p>
            <p><strong>District:</strong> {submittedProfile.district}</p>
            <p><strong>Occupation:</strong> {submittedProfile.occupation}</p>
            <p><strong>Annual Income:</strong> {submittedProfile.incomeRange}</p>
<div className="mt-4 p-4 bg-blue-100 rounded-lg">

  <h3 className="font-bold text-blue-700">
    Category Matching Result
  </h3>

  <p className="text-gray-700">
    {eligibilityResult}
  </p>

</div>
            <p className="text-sm text-gray-500 mt-4">
              Profile preview only. Your details are not being saved to a database.
            </p>

          </div>

        )}

      </section>

      {/* Scheme Details Popup */}
      {selectedScheme && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white p-8 rounded-xl shadow-xl max-w-md w-full">

            <div className="text-5xl text-center mb-4">
              {selectedScheme.icon}
            </div>

            <h2 className="text-2xl font-bold text-blue-700 text-center mb-4">
              {selectedScheme.title}
            </h2>

            <p className="text-gray-600 text-center mb-6">
              {selectedScheme.details}
            </p>

            <p className="text-sm text-gray-500 mb-5">
              Note: These are introductory category details, not verified scheme eligibility or benefit information.
            </p>

            <button
              onClick={() => setSelectedScheme(null)}
              className="bg-red-600 text-white px-6 py-3 rounded-lg w-full hover:bg-red-800"
            >
              Close
            </button>

          </div>

        </div>

      )}

      {/* Footer */}
      <footer className="bg-blue-700 text-white text-center p-6">
        <p>
          JAN SEVA AI - Public Benefits & Entitlement Checker
        </p>
      </footer>

    </div>
  );
}

export default App;
