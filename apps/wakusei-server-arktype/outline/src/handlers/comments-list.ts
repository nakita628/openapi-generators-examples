import { os } from '@orpc/server'
import { type } from 'arktype'
import { CommentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

export const postCommentsList = os
  .route({
    method: 'POST',
    path: '/comments.list',
    tags: ['Comments'],
    summary: 'List all comments',
    description: 'This method will list all comments matching the given properties.',
  })
  .input(
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'documentId?': type('string.uuid').describe('Filter to a specific document'),
        'collectionId?': type('string.uuid').describe('Filter to a specific collection'),
        'includeAnchorText?': type('boolean').describe(
          'Include the document text that the comment is anchored to, if any, in the response.',
        ),
      }),
    ),
  )
  .output(
    type({
      'data?': type(CommentSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
