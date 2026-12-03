import { os } from '@orpc/server'
import { NotesConvertRequestBodySchema, NotesConvertResponseSchema } from '../components'

export const postNotesConvert = os
  .route({
    method: 'POST',
    path: '/notes/convert',
    tags: ['Convert to Box Note'],
    summary: 'Convert content to Box Note',
    description:
      'Creates a Box Note (`.boxnote` file) from supported source content. See the `content_format` field for supported formats.',
    successStatus: 201,
    successDescription: 'The note was created successfully.',
  })
  .input(NotesConvertRequestBodySchema)
  .output(NotesConvertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
