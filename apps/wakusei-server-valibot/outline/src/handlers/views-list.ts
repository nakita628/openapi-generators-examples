import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      v.object({
        documentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The document ID to retrieve views for'),
        ),
        includeSuspended: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to include views from suspended users'),
        ),
      }),
    ]),
  )
  .output(v.partial(v.object({ data: v.array(ViewSchema), pagination: PaginationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
