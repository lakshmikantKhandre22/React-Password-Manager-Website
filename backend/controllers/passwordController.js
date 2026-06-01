import Password from '../models/Password.js';
import { encrypt, decrypt } from '../utils/crypto.js';

// @desc    Get all passwords for the logged-in user (decrypted)
// @route   GET /api/passwords
// @access  Private
export const getPasswords = async (req, res) => {
  try {
    const records = await Password.find({ userId: req.user._id }).sort({ createdAt: -1 });

    const decryptedRecords = records.map((record) => {
      try {
        return {
          id: record._id,
          website: record.website,
          username: record.username,
          password: decrypt(record.password, record.iv),
        };
      } catch (err) {
        console.error(`Failed to decrypt password for ID: ${record._id}`, err);
        return {
          id: record._id,
          website: record.website,
          username: record.username,
          password: '[DECRYPTION ERROR]',
        };
      }
    });

    res.status(200).json(decryptedRecords);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving passwords', error: error.message });
  }
};

// @desc    Create a new password for the logged-in user
// @route   POST /api/passwords
// @access  Private
export const createPassword = async (req, res) => {
  try {
    const { website, username, password } = req.body;

    if (!website || !username || !password) {
      return res.status(400).json({ message: 'Please provide website, username, and password' });
    }

    const { iv, encryptedData } = encrypt(password);

    const newRecord = await Password.create({
      userId: req.user._id,
      website,
      username,
      password: encryptedData,
      iv,
    });

    res.status(201).json({
      id: newRecord._id,
      website: newRecord.website,
      username: newRecord.username,
      password,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error saving password', error: error.message });
  }
};

// @desc    Update an existing password (must belong to logged-in user)
// @route   PUT /api/passwords/:id
// @access  Private
export const updatePassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { website, username, password } = req.body;

    const record = await Password.findOne({ _id: id, userId: req.user._id });
    if (!record) {
      return res.status(404).json({ message: 'Password record not found' });
    }

    if (website) record.website = website;
    if (username) record.username = username;

    if (password) {
      const { iv, encryptedData } = encrypt(password);
      record.password = encryptedData;
      record.iv = iv;
    }

    await record.save();

    res.status(200).json({
      id: record._id,
      website: record.website,
      username: record.username,
      password: password || decrypt(record.password, record.iv),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error updating password', error: error.message });
  }
};

// @desc    Delete a password (must belong to logged-in user)
// @route   DELETE /api/passwords/:id
// @access  Private
export const deletePassword = async (req, res) => {
  try {
    const { id } = req.params;

    const record = await Password.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!record) {
      return res.status(404).json({ message: 'Password record not found' });
    }

    res.status(200).json({ message: 'Password deleted successfully', id });
  } catch (error) {
    res.status(500).json({ message: 'Server error deleting password', error: error.message });
  }
};
