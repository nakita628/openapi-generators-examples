import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(PaginationSchema).and(
      type({
        'collectionId?': type('string.uuid | null').describe(
          'The collection to list pins for. Omit to list home screen pins.',
        ),
      }),
    ),
  )
  .output(
    type({
      'data?': type(PinSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
