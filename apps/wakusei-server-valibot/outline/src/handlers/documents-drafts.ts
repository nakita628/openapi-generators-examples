import { os } from '@orpc/server'
import * as v from 'valibot'
import { DocumentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

export const postDocumentsDrafts = os
  .route({
    method: 'POST',
    path: '/documents.drafts',
    tags: ['Documents'],
    summary: 'List all draft documents',
    description: 'This method will list all draft documents belonging to the current user.',
  })
  .input(
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          collectionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('A collection to search within'),
          ),
          dateFilter: v.pipe(
            v.picklist(['day', 'week', 'month', 'year']),
            v.description(
              'Any documents that have not been updated within the specified period will be filtered out',
            ),
            v.metadata({ examples: ['month'] }),
          ),
        }),
      ),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(DocumentSchema),
        policies: v.array(PolicySchema),
        pagination: PaginationSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
