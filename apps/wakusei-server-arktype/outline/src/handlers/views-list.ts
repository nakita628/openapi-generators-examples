import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationSchema, ViewSchema } from '../components'

export const postViewsList = os
  .route({
    method: 'POST',
    path: '/views.list',
    tags: ['Views'],
    summary: 'List all views',
    description: 'List all users that have viewed a document and the overall view count.',
  })
  .input(
    type(PaginationSchema).and(
      type({
        documentId: type('string.uuid').describe('The document ID to retrieve views for'),
        'includeSuspended?': type('boolean').describe(
          'Whether to include views from suspended users',
        ),
      }),
    ),
  )
  .output(type({ 'data?': type(ViewSchema).array(), 'pagination?': PaginationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
