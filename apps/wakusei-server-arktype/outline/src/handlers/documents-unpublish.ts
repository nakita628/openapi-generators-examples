import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsUnpublish = os
  .route({
    method: 'POST',
    path: '/documents.unpublish',
    tags: ['Documents'],
    summary: 'Unpublish a document',
    description:
      'Unpublishing a document moves it back to a draft status and out of the collection.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'detach?': type('boolean').describe('Whether to detach the document from the collection'),
    }),
  )
  .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
