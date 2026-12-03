import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsRestore = os
  .route({
    method: 'POST',
    path: '/documents.restore',
    tags: ['Documents'],
    summary: 'Restore a document',
    description:
      'If a document has been archived or deleted, it can be restored. Optionally a revision can be passed to restore the document to a previous point in time.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': type('string.uuid').describe(
        'Identifier for the collection to restore the document to.',
      ),
      'revisionId?': type('string.uuid').describe('Identifier for the revision to restore to.'),
    }),
  )
  .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
