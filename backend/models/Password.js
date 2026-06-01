import mongoose from 'mongoose';

const passwordSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    website: {
      type: String,
      required: [true, 'Website URL or name is required'],
      trim: true,
    },
    username: {
      type: String,
      required: [true, 'Username or Email is required'],
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
    },
    iv: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Password = mongoose.model('Password', passwordSchema);

export default Password;
