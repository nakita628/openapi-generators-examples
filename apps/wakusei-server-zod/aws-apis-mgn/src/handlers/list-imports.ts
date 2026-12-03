import { os } from '@orpc/server'
import * as z from 'zod'
import { ImportIDsFilterSchema, ListImportsResponseSchema } from '../components'

export const postListImports = os
  .route({
    method: 'POST',
    path: '/ListImports',
    description: 'List imports.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .object({
          importIDs: z
            .intersection(
              ImportIDsFilterSchema,
              z.any().meta({ description: 'List imports request filters import IDs.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'List imports request filters.' })
        .exactOptional(),
    }),
  )
  .output(ListImportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
