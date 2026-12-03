import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'documentId?': type('string').describe(
        'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': 'string.uuid',
      'index?': 'string',
    }),
  )
  .output(type({ 'data?': StarSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
