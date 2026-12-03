import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetGroupsResultSchema } from '../components'

export const postGroups = os
  .route({
    method: 'POST',
    path: '/Groups',
    description: 'Retrieves all active group details.',
    successDescription: 'Success',
  })
  .input(v.object({ NextToken: v.optional(v.string()) }))
  .output(GetGroupsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
