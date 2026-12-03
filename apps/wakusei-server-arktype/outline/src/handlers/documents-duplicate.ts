import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsDuplicate = os
  .route({
    method: 'POST',
    path: '/documents.duplicate',
    tags: ['Documents'],
    summary: 'Duplicate a document',
    description:
      'This method allows you to duplicate an existing document and optionally all of its child documents.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('New title for the duplicated document'),
      'recursive?': type('boolean').describe('Whether child documents should also be duplicated'),
      'publish?': type('boolean').describe('Whether the new document should be published'),
      'collectionId?': type('string.uuid').describe(
        'Identifier for the collection the document should be copied to',
      ),
      'parentDocumentId?': type('string.uuid').describe(
        'Identifier for the parent document the document should be copied to',
      ),
    }),
  )
  .output(
    type({
      'data?': type({ 'documents?': type(DocumentSchema).array() }),
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
