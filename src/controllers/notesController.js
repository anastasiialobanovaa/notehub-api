import createHttpError from 'http-errors';
import { Note } from '../models/note.js';

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const getNotes = async (req, res) => {
  const { page, perPage, search, tag } = req.query;

  const filter = { userId: req.user._id };
  if (tag) {
    filter.tag = tag;
  }
  if (search) {
    const pattern = new RegExp(escapeRegExp(search), 'i');
    filter.$or = [{ title: pattern }, { content: pattern }];
  }

  const [total, notes] = await Promise.all([
    Note.countDocuments(filter),
    Note.find(filter)
      .sort({ updatedAt: -1 })
      .skip((page - 1) * perPage)
      .limit(perPage),
  ]);

  res.status(200).json({
    notes,
    page,
    perPage,
    totalItems: total,
    totalPages: Math.ceil(total / perPage),
  });
};

const findOwnNote = async (req) => {
  const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });
  if (!note) {
    throw createHttpError(404, 'Note not found');
  }
  return note;
};

export const getNoteById = async (req, res) => {
  res.status(200).json(await findOwnNote(req));
};

export const createNote = async (req, res) => {
  const note = await Note.create({ ...req.body, userId: req.user._id });
  res.status(201).json(note);
};

export const updateNote = async (req, res) => {
  const note = await findOwnNote(req);
  note.set(req.body);
  await note.save();
  res.status(200).json(note);
};

export const deleteNote = async (req, res) => {
  const note = await findOwnNote(req);
  await note.deleteOne();
  res.status(200).json(note);
};
