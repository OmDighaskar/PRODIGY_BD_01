const { v4: uuidv4 } = require("uuid");
const userStore = require("../data/userStore");
const { isValidEmail } = require("../utils/validators");

// CREATE
exports.createUser = (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || age === undefined) {
    return res.status(400).json({ error: "All fields are required" });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  if (typeof age !== "number" || age <= 0) {
    return res.status(400).json({ error: "Age must be a positive number" });
  }

  const user = {
    id: uuidv4(),
    name,
    email,
    age
  };

  userStore.add(user);
  res.status(201).json(user);
};

// READ ALL
exports.getAllUsers = (req, res) => {
  res.json(userStore.getAll());
};

// READ ONE
exports.getUserById = (req, res) => {
  const user = userStore.getById(req.params.id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
};

// UPDATE
exports.updateUser = (req, res) => {
  const user = userStore.getById(req.params.id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  const { name, email, age } = req.body;

  if (email && !isValidEmail(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  if (age !== undefined && (typeof age !== "number" || age <= 0)) {
    return res.status(400).json({ error: "Age must be a positive number" });
  }

  const updatedUser = {
    ...user,
    name: name ?? user.name,
    email: email ?? user.email,
    age: age ?? user.age
  };

  userStore.update(req.params.id, updatedUser);
  res.json(updatedUser);
};

// DELETE
exports.deleteUser = (req, res) => {
  const user = userStore.getById(req.params.id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  userStore.remove(req.params.id);
  res.status(204).send();
};
