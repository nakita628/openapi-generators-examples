import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetGroupsResultSchema } from '../components'

export const postGroups = os
  .route({
    method: 'POST',
    path: '/Groups',
    description: 'Retrieves all active group details.',
    successDescription: 'Success',
  })
  .input(type({ 'NextToken?': type('string') }))
  .output(GetGroupsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
