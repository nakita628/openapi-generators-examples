import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListUsersResponseSchema } from '../components'

export const getUserMaxResults = os
  .route({
    method: 'GET',
    path: '/user#maxResults',
    description: 'Lists all available user accounts in FinSpace.',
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
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
