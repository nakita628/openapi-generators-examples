import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationSchema, PinSchema, PolicySchema } from '../components'

export const postPinsList = os
  .route({
    method: 'POST',
    path: '/pins.list',
    tags: ['Pins'],
    summary: 'List pins',
    description:
      'List the pinned documents for a collection, or for the home screen when no `collectionId` is provided.',
  })
  .input(
    z.intersection(
      PaginationSchema,
      z.object({
        collectionId: z
          .uuid()
          .nullable()
          .meta({ description: 'The collection to list pins for. Omit to list home screen pins.' })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(PinSchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
