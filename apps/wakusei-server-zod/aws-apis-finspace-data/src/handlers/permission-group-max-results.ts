import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPermissionGroupsResponseSchema } from '../components'

export const getPermissionGroupMaxResults = os
  .route({
    method: 'GET',
    path: '/permission-group#maxResults',
    description: 'Lists all available permission groups in FinSpace.',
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
  .output(ListPermissionGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
