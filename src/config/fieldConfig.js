// All form fields are defined here. The UI reads from this array so
// whenever you need a new field just drop another object in and you're done.
// Supported types: text, email, tel, date, select, textarea

const fieldConfig = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    required: true,
    gridSize: 6, // half the row
    validate: (val) => {
      if (!val || !val.trim()) return "First Name is required";
      if (val.trim().length < 2) return "Must be at least 2 characters";
      if (!/^[a-zA-Z\s'-]+$/.test(val.trim()))
        return "Only letters, spaces, hyphens and apostrophes allowed";
      return "";
    },
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    required: true,
    gridSize: 6,
    validate: (val) => {
      if (!val || !val.trim()) return "Last Name is required";
      if (val.trim().length < 2) return "Must be at least 2 characters";
      if (!/^[a-zA-Z\s'-]+$/.test(val.trim()))
        return "Only letters, spaces, hyphens and apostrophes allowed";
      return "";
    },
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    required: true,
    gridSize: 6,
    validate: (val) => {
      if (!val || !val.trim()) return "Phone Number is required";
      if (!/^\d{10,15}$/.test(val.trim()))
        return "Enter a valid phone number (10-15 digits)";
      return "";
    },
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: true,
    gridSize: 6,
    validate: (val) => {
      if (!val || !val.trim()) return "Email Address is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()))
        return "Enter a valid email address";
      return "";
    },
  },

  // Want to add Date of Birth? Just uncomment this:
  {
    name: "dob",
    label: "Date of Birth",
    type: "date",
    required: false,
    gridSize: 6,
    validate: (val) => "",
  },
];

// build blank form defaults from the config above
const initialValues = fieldConfig.reduce((acc, f) => {
  acc[f.name] = "";
  return acc;
}, {});

export { fieldConfig, initialValues };
