
const Note = require("../models/Note");

// CREATE NOTE
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required."
      });
    }

    const note = await Note.create({
      title,
      content,
      user: req.user._id
    });

    return res.status(201).json({
      message: "Note created successfully!",
      note
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create note.",
      error: error.message
    });
  }
};

// GET NOTES
const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: notes.length,
      notes
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch notes.",
      error: error.message
    });
  }
};

// UPDATE NOTE
const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      { title, content },
      { new: true, runValidators: true }
    );

    if (!note) {
      return res.status(404).json({
        message: "Note not found or access denied."
      });
    }

    return res.status(200).json({
      message: "Note updated successfully!",
      note
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update note.",
      error: error.message
    });
  }
};

// DELETE NOTE
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found or access denied."
      });
    }

    return res.status(200).json({
      message: "Note deleted successfully!"
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete note.",
      error: error.message
    });
  }
};

module.exports = {
  createNote,
  getNotes,
  updateNote,
  deleteNote
};
