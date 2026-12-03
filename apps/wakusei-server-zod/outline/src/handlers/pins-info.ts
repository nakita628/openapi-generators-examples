import { os } from '@orpc/server'
import * as z from 'zod'
import { PinSchema, PolicySchema } from '../components'

export const postPinsInfo = os
  .route({
    method: 'POST',
    path: '/pins.info',
    tags: ['Pins'],
    summary: 'Retrieve a pin',
    description:
      'Retrieve the pin for a document, either within a collection or on the home screen.',
  })
  .input(
    z.object({
      documentId: z.uuid().meta({ description: 'Identifier for the pinned document.' }),
      collectionId: z
        .uuid()
        .nullable()
        .meta({
          description: 'Identifier for the collection. Omit to retrieve the home screen pin.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: PinSchema.exactOptional(), policies: z.array(PolicySchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
