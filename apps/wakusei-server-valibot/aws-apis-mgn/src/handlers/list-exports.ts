import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListExportsRequestFiltersExportIDsSchema, ListExportsResponseSchema } from '../components'

export const postListExports = os
  .route({
    method: 'POST',
    path: '/ListExports',
    description: 'List exports.',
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
              exportIDs: v.intersect([
                ListExportsRequestFiltersExportIDsSchema,
                v.pipe(v.any(), v.description('List exports request filters export ids.')),
              ]),
            }),
          ),
          v.description('List exports request filters.'),
        ),
      ),
    }),
  )
  .output(ListExportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
