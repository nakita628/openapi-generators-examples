import { os } from '@orpc/server'
import * as v from 'valibot'
import { ImportIDsFilterSchema, ListImportsResponseSchema } from '../components'

export const postListImports = os
  .route({
    method: 'POST',
    path: '/ListImports',
    description: 'List imports.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              importIDs: v.intersect([
                ImportIDsFilterSchema,
                v.pipe(v.any(), v.description('List imports request filters import IDs.')),
              ]),
            }),
          ),
          v.description('List imports request filters.'),
        ),
      ),
    }),
  )
  .output(ListImportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
