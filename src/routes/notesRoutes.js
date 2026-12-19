import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate.js';
import {
  createNoteSchema,
  getNotesSchema,
  noteIdSchema,
  updateNoteSchema,
} from '../validations/notes.js';
import {
  createNote,
  deleteNote,
  getNoteById,
  getNotes,
  updateNote,
} from '../controllers/notesController.js';

const router = Router();

router.use('/notes', authenticate);

router.get('/notes', celebrate(getNotesSchema), getNotes);
router.post('/notes', celebrate(createNoteSchema), createNote);
router.get('/notes/:id', celebrate(noteIdSchema), getNoteById);
router.patch('/notes/:id', celebrate(updateNoteSchema), updateNote);
router.delete('/notes/:id', celebrate(noteIdSchema), deleteNote);

export default router;
