import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentSchema, PolicySchema, SearchResultSchema } from '../components'

export const postDocumentsAnswerQuestion = os
  .route({
    method: 'POST',
    path: '/documents.answerQuestion',
    tags: ['Documents'],
    summary: 'Query documents with natural language',
    description:
      'This method allows asking direct questions of your documents – where possible an answer will be provided. Search results will be restricted to those accessible by the current access token. Note that "AI answers" must be enabled for the workspace.',
  })
  .input(
    type({
      'query?': 'string',
      'userId?': type('string.uuid').describe(
        'Any documents that have not been edited by the user identifier will be filtered out',
      ),
      'collectionId?': type('string.uuid').describe('A collection to search within'),
      'documentId?': type('string.uuid').describe('A document to search within'),
      'statusFilter?': type("'draft' | 'archived' | 'published'").describe(
        'Any documents that are not in the specified status will be filtered out',
      ),
      'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
        'Any documents that have not been updated within the specified period will be filtered out',
      ),
    }),
  )
  .output(
    type({
      'documents?': type(DocumentSchema).array(),
      'policies?': type(PolicySchema).array(),
      'search?': SearchResultSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
