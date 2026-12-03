import { os } from '@orpc/server'
import * as z from 'zod'
import { PinSchema, PolicySchema } from '../components'

export const postPinsCreate = os
  .route({
    method: 'POST',
    path: '/pins.create',
    tags: ['Pins'],
    summary: 'Pin a document',
    description:
      'Pin a document to the top of a collection or to the home screen. Pinned documents are visible to all members of the workspace. Provide a `collectionId` to pin within a collection, or omit it to pin to the home screen.',
  })
  .input(
    z.object({
      documentId: z
        .string()
        .meta({
          description:
            'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
        }),
      collectionId: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
        })
        .exactOptional(),
      index: z
        .string()
        .meta({ description: 'An optional fractional index to control the position of the pin.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: PinSchema.exactOptional(), policies: z.array(PolicySchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
