import { os } from '@orpc/server'
import * as z from 'zod'
import { GetGroupsResultSchema } from '../components'

export const postGroups = os
  .route({
    method: 'POST',
    path: '/Groups',
    description: 'Retrieves all active group details.',
    successDescription: 'Success',
  })
  .input(z.object({ NextToken: z.string().exactOptional() }))
  .output(GetGroupsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
