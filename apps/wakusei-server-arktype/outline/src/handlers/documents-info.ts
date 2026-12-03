import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsInfo = os
  .route({
    method: 'POST',
    path: '/documents.info',
    tags: ['Documents'],
    summary: 'Retrieve a document',
    description:
      'Retrieve a document by its `UUID`, `urlId`, or `shareId`. At least one of these parameters must be provided.',
  })
  .input(
    type({
      'id?': type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'shareId?': type('string.uuid').describe(
        'Unique identifier for a document share, a shareId may be used in place of a document UUID',
      ),
    }),
  )
  .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
