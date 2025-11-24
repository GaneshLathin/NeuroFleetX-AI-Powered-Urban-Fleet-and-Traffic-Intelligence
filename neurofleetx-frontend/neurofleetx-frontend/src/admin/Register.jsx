import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { UserPlus, Mail, Lock, User, Shield, ArrowLeft } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("jwtToken");
    if (!stored) {
      toast.error("🚫 Only admin can access create-user page!", {
        position: "top-right",
        autoClose: 3000,
      });
      navigate("/login");
      return;
    }

    const parsed = JSON.parse(stored);
    if (parsed.role !== "ADMIN") {
      toast.error("🚫 Only admin can create accounts!", {
        position: "top-right",
        autoClose: 3000,
      });
      navigate("/");
      return;
    }

    setToken(parsed.token);
  }, [navigate]);

  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const register = async (e) => {
    e.preventDefault();

    if (!isValidEmail(data.email)) {
      toast.error("⚠️ Invalid email format", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    if (!data.role) {
      toast.error("⚠️ Please select a role (Admin / Manager)", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    if (data.password.length < 6) {
      toast.error("⚠️ Password must be at least 6 characters", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        toast.success(`✅ User (${data.role}) created successfully`, {
          position: "top-right",
          autoClose: 2000,
        });
        setTimeout(() => navigate("/admin/dashboard"), 1500);
      } else {
        const errorText = await res.text();
        toast.error(`❌ ${errorText}`, {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (error) {
      toast.error("❌ Registration failed", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <ToastContainer />

      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md relative z-10 border border-gray-100">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Create New User
          </h1>
          <p className="text-gray-600">Admin Access Required</p>
        </div>

        <form onSubmit={register} className="space-y-5">
          {/* NAME */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Full Name *
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                placeholder="John Doe"
                name="name"
                value={data.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                placeholder="john@example.com"
                type="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Password *
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                placeholder="Enter secure password (min. 6 characters)"
                type="password"
                name="password"
                value={data.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* ROLE SELECT */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              User Role *
            </label>
            <div className="relative">
              <Shield className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 appearance-none bg-white"
                name="role"
                value={data.role}
                onChange={handleChange}
                required
              >
                <option value="">Select Role</option>
                <option value="ADMIN">🔐 Admin</option>
                <option value="MANAGER">👔 Manager</option>
              </select>
            </div>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Creating...
              </>
            ) : (
              <>
                <UserPlus className="w-5 h-5 mr-2" />
                Create User
              </>
            )}
          </button>

          {/* Back Link */}
          <Link
            to="/admin/"
            className="flex items-center justify-center text-gray-600 hover:text-blue-600 font-medium transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
        </form>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-100 rounded-xl">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> Only administrators can create new user accounts. 
            New users will receive their credentials and can log in immediately.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;