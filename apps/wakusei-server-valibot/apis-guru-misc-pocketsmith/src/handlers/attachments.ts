import { os } from '@orpc/server'
import * as v from 'valibot'
import { AttachmentSchema } from '../components'

export const getAttachmentsId = os
  .route({
    method: 'GET',
    path: '/attachments/{id}',
    tags: ['Attachments'],
    summary: 'Get attachment',
    description: 'Gets a particular attachment by its ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAttachmentsId = os
  .route({
    method: 'PUT',
    path: '/attachments/{id}',
    tags: ['Attachments'],
    summary: 'Update attachment',
    description: 'Updates the title of the attachment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
          ),
          v.metadata({ examples: ['Invoice for taxi'] }),
        ),
      ),
    }),
  )
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAttachmentsId = os
  .route({
    method: 'DELETE',
    path: '/attachments/{id}',
    tags: ['Attachments'],
    summary: 'Delete attachment',
    description: 'Deletes a particular attachment by its ID.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
