import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, ShareSchema } from '../components'

export const postSharesInfo = os
  .route({
    method: 'POST',
    path: '/shares.info',
    tags: ['Shares'],
    summary: 'Retrieve a share object',
    description:
      'Retrieve the details of a share link by its unique identifier or by the associated document ID. Shares allow documents to be accessed publicly or by specific users.',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
        })
        .exactOptional(),
      documentId: z
        .uuid()
        .meta({
          description:
            'Unique identifier for a document. One of id or documentId must be provided.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: ShareSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
