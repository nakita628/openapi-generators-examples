import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      documentId: type('string.uuid').describe('Identifier for the pinned document.'),
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection. Omit to retrieve the home screen pin.',
      ),
    }),
  )
  .output(type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
