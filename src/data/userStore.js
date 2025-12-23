const users = new Map();

exports.add = (user) => {
  users.set(user.id, user);
};

exports.getAll = () => {
  return Array.from(users.values());
};

exports.getById = (id) => {
  return users.get(id);
};

exports.update = (id, user) => {
  users.set(id, user);
};

exports.remove = (id) => {
  users.delete(id);
};
