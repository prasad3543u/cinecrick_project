const { useState } = React;

function SignupPage() {
  const [showPwd, setShowPwd] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    dob: "",
    interest: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Simple required validation
    if (!form.email || !form.password || !form.dob || !form.interest) {
      alert("Please fill all fields");
      return;
    }

    // Save to localStorage
    localStorage.setItem("cinecrick_user", JSON.stringify(form));
    alert("Registered Successfully ✅");
    window.location.href ="home.html";
    // Reset
    setForm({ email: "", password: "", dob: "", interest: "" });
    setShowPwd(false);
  }

  return React.createElement(
    "div",
    { className: "page" },

    // LEFT: CRICKET
    React.createElement("div", { className: "side" },
      React.createElement("img", {
        src: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?auto=format&fit=crop&w=1600&q=80",
        alt: "Cricket"
      }),
      React.createElement("div", { className: "overlay" }, "🏏 Cricket")
    ),

    // CENTER: FORM
    React.createElement("div", { className: "center" },
      React.createElement("div", { className: "card" },
        React.createElement("h2", null, "🎬🏏 CineCrick Signup"),

        React.createElement("form", { onSubmit: handleSubmit },

          React.createElement("label", null, "Email"),
          React.createElement("input", {
            type: "email",
            name: "email",
            placeholder: "Enter email",
            value: form.email,
            onChange: handleChange
          }),

          React.createElement("label", null, "Password"),
          React.createElement("div", { className: "pwdWrap" },
            React.createElement("input", {
              type: showPwd ? "text" : "password",
              name: "password",
              placeholder: "Enter password",
              value: form.password,
              onChange: handleChange
            }),
            React.createElement("span", {
              className: "eye",
              onClick: () => setShowPwd((s) => !s),
              title: "Show/Hide Password"
            }, "👁️")
          ),

          React.createElement("label", null, "Date of Birth"),
          React.createElement("input", {
            type: "date",
            name: "dob",
            value: form.dob,
            onChange: handleChange
          }),

          React.createElement("label", null, "Interest"),
          React.createElement("select", {
            name: "interest",
            value: form.interest,
            onChange: handleChange
          },
            React.createElement("option", { value: "" }, "Select Interest"),
            React.createElement("option", { value: "Cricket" }, "🏏 Cricket"),
            React.createElement("option", { value: "Movies" }, "🎬 Movies"),
            React.createElement("option", { value: "Both" }, "🎬🏏 Both")
          ),

          React.createElement("button", { type: "submit" }, "Sign Up")
        )
      )
    ),

    // RIGHT: MOVIES
    React.createElement("div", { className: "side" },
      React.createElement("img", {
        src: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80",
        alt: "Movies"
      }),
      React.createElement("div", { className: "overlay" }, "🎬 Movies")
    )
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  React.createElement(SignupPage)
);
