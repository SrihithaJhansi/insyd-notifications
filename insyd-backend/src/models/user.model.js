const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true }, // use provided userId as _id
    username: { type: String, required: true },
  },
  { _id: false, timestamps: false }
);

module.exports = mongoose.model('User', UserSchema);