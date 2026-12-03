import { os } from '@orpc/server'
import * as z from 'zod'
import { ListExportsRequestFiltersExportIDsSchema, ListExportsResponseSchema } from '../components'

export const postListExports = os
  .route({
    method: 'POST',
    path: '/ListExports',
    description: 'List exports.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .object({
          exportIDs: z
            .intersection(
              ListExportsRequestFiltersExportIDsSchema,
              z.any().meta({ description: 'List exports request filters export ids.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'List exports request filters.' })
        .exactOptional(),
    }),
  )
  .output(ListExportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
