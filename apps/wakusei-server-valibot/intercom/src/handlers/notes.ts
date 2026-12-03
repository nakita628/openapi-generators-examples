import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeletedNoteObjectSchema, NoteSchema } from '../components'

export const getNotesNoteId = os
  .route({
    method: 'GET',
    path: '/notes/{note_id}',
    tags: ['Notes'],
    summary: 'Retrieve a note',
    description: 'You can fetch the details of a single note.',
    successDescription: 'Note found',
  })
  .input(v.object({ note_id: v.string() }))
  .output(NoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotesNoteId = os
  .route({
    method: 'DELETE',
    path: '/notes/{note_id}',
    tags: ['Notes'],
    summary: 'Delete a note',
    description:
      'You can delete a single contact or company note. Notes of other kinds cannot be deleted through the API.\n\nRequires the `write_users_companies` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(v.object({ note_id: v.string() }))
  .output(DeletedNoteObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
