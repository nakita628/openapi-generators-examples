import { os } from '@orpc/server'
import * as z from 'zod'
import { ListUsersResponseSchema } from '../components'

export const getUserMaxResults = os
  .route({
    method: 'GET',
    path: '/user#maxResults',
    description: 'Lists all available user accounts in FinSpace.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      ),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
