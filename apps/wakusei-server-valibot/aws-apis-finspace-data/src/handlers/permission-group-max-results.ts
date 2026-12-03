import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListPermissionGroupsResponseSchema } from '../components'

export const getPermissionGroupMaxResults = os
  .route({
    method: 'GET',
    path: '/permission-group#maxResults',
    description: 'Lists all available permission groups in FinSpace.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  )
  .output(ListPermissionGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
