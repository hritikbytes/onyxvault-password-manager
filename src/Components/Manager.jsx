import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { ToastContainer, toast, Bounce } from "react-toastify";
import {
  Copy,
  Eye,
  EyeOff,
  Edit,
  Trash2,
  Plus,
  Globe,
  User,
  Lock,
  Wand2,
} from "lucide-react"; // Added Wand2
import "react-toastify/dist/ReactToastify.css";

const Manager = () => {
  const [form, setForm] = useState({
    website: "",
    username: "",
    password: "",
  });
  const [passwordArray, setPasswordArray] = useState([]);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const getpassword = async () => {
    try {
      const response = await fetch("http://localhost:3000/");
      const data = await response.json();
      console.log(data);
      setPasswordArray(data);
    } catch (error) {
      console.error("Failed to fetch passwords. Is the backend running?", error);
    }
  };

  useEffect(() => {
    getpassword();
  }, []);

  const savePassword = async () => {
    if (!form.website || !form.username || !form.password) {
      toast.error("Please fill in all fields!");
      return;
    }

    try {
      if (form.id) {
        // Edit Mode
        const res = await fetch("http://localhost:3000/", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });

        if (res.ok) {
          const updatedPasswords = passwordArray.map((item) =>
            item.id === form.id ? form : item
          );
          setPasswordArray(updatedPasswords);
          setForm({ website: "", username: "", password: "" });
          toast.success("Password Updated Successfully!", {
            theme: "dark",
            transition: Bounce,
          });
        } else {
          toast.error("Failed to update password!");
        }
      } else {
        // Create Mode
        const newPassword = { ...form, id: uuidv4() };
        const res = await fetch("http://localhost:3000/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newPassword),
        });

        if (res.ok) {
          setPasswordArray((prev) => [...prev, newPassword]);
          setForm({ website: "", username: "", password: "" });
          toast.success("Password Saved Successfully!", {
            theme: "dark",
            transition: Bounce,
          });
        } else {
          toast.error("Failed to save password!");
        }
      }
    } catch (error) {
      toast.error("Error: Server connection failed!");
      console.error("Error saving password:", error);
    }
  };

  const generatePassword = () => {
    const chars =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let password = "";
    for (let i = 0; i < 16; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setForm({ ...form, password: password });
    toast.success("Password Generated!", {
      theme: "dark",
      autoClose: 1000,
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      if (res.ok) {
        const updatedPasswords = passwordArray.filter((item) => item.id !== id);
        setPasswordArray(updatedPasswords);
        toast.info("Password Deleted", { theme: "dark" });
      } else {
        toast.error("Failed to delete password!");
      }
    } catch (error) {
      toast.error("Error: Server connection failed!");
      console.error("Error deleting password:", error);
    }
  };

  const handleEdit = (id) => {
    const itemToEdit = passwordArray.find((item) => item.id === id);
    if (itemToEdit) {
      setForm(itemToEdit);
    }
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!", {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: true,
      theme: "dark",
      transition: Bounce,
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8">
      <ToastContainer />

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-violet-400 to-emerald-400">
            Keep your digital life safe.
          </h1>
          <p className="text-gray-400">
            Securely store and manage your passwords.
          </p>
        </div>

        {/* Input Card */}
        <div className="glass-card rounded-2xl p-6 md:p-8 space-y-6">
          <div className="relative group">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-violet-400 transition-colors" />
            <input
              value={form.website}
              onChange={handleChange}
              name="website"
              className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-white placeholder-gray-500"
              type="text"
              placeholder="Website URL"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative group">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-violet-400 transition-colors" />
              <input
                value={form.username}
                onChange={handleChange}
                name="username"
                className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-white placeholder-gray-500"
                type="text"
                placeholder="Username"
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-violet-400 transition-colors" />
              <input
                value={form.password}
                onChange={handleChange}
                name="password"
                className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-10 pr-20 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-white placeholder-gray-500"
                type={isPasswordVisible ? "text" : "password"}
                placeholder="Password"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <button
                  onClick={generatePassword}
                  className="text-gray-500 hover:text-violet-400 transition-colors p-1"
                  title="Generate Password"
                >
                  <Wand2 size={18} />
                </button>
                <button
                  onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                  className="text-gray-500 hover:text-white transition-colors p-1"
                >
                  {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="w-full md:w-auto px-8 py-3 bg-linear-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-bold rounded-xl shadow-lg hover:shadow-violet-500/25 transition-all duration-200 flex items-center justify-center gap-2 mx-auto"
          >
            <Plus size={20} />
            Save Password
          </button>
        </div>

        {/* Password List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-200 pl-2 border-l-4 border-violet-500">
            Your Passwords ({passwordArray.length})
          </h2>

          {passwordArray.length === 0 && (
            <div className="text-center py-10 text-gray-500">
              No passwords saved yet. Add one above!
            </div>
          )}

          <div className="grid grid-cols-1 gap-4">
            {passwordArray.map((item) => (
              <div
                key={item.id}
                className="glass-card rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-4 hover:border-violet-500/30 transition-colors"
              >
                <div className="flex-1 w-full md:w-auto flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-violet-300 font-medium">
                    <Globe size={16} />
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline truncate max-w-[200px] md:max-w-xs"
                    >
                      {item.website}
                    </a>
                    <button
                      onClick={() => copyText(item.website)}
                      className="text-gray-500 hover:text-white transition-colors p-1"
                    >
                      <Copy size={14} />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300 text-sm">
                    <User size={14} />
                    <span>{item.username}</span>
                    <button
                      onClick={() => copyText(item.username)}
                      className="text-gray-500 hover:text-white transition-colors p-1"
                    >
                      <Copy size={12} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full md:w-auto gap-6 bg-black/20 md:bg-transparent p-3 md:p-0 rounded-lg">
                  <div className="flex items-center gap-2 font-mono text-lg tracking-widest text-white">
                    <span>
                      {"•".repeat(Math.min(item.password.length, 10))}
                    </span>
                    <button
                      onClick={() => copyText(item.password)}
                      className="text-gray-500 hover:text-white transition-colors p-1"
                    >
                      <Copy size={16} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(item.id)}
                      className="p-2 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Manager;
