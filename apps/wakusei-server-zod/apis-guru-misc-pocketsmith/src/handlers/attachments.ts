import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      title: z
        .string()
        .meta({
          description:
            'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
          examples: ['Invoice for taxi'],
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
