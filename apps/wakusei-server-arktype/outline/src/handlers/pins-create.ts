import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      documentId: type('string').describe(
        'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
      ),
      'index?': type('string').describe(
        'An optional fractional index to control the position of the pin.',
      ),
    }),
  )
  .output(type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
