import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, StarSchema } from '../components'

export const postStarsCreate = os
  .route({
    method: 'POST',
    path: '/stars.create',
    tags: ['Stars'],
    summary: 'Create a star',
    description:
      'Stars a document or collection so it appears in the users sidebar. One of either `documentId` or `collectionId` must be provided.',
  })
  .input(
    z.object({
      documentId: z
        .string()
        .meta({
          description:
            'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
        })
        .exactOptional(),
      collectionId: z.uuid().exactOptional(),
      index: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({ data: StarSchema.exactOptional(), policies: z.array(PolicySchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
