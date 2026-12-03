import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['What is our holiday policy?'] })),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Any documents that have not been edited by the user identifier will be filtered out',
          ),
        ),
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A collection to search within'),
        ),
        documentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A document to search within'),
        ),
        statusFilter: v.pipe(
          v.picklist(['draft', 'archived', 'published']),
          v.description('Any documents that are not in the specified status will be filtered out'),
        ),
        dateFilter: v.pipe(
          v.picklist(['day', 'week', 'month', 'year']),
          v.description(
            'Any documents that have not been updated within the specified period will be filtered out',
          ),
        ),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        documents: v.array(DocumentSchema),
        policies: v.array(PolicySchema),
        search: SearchResultSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
