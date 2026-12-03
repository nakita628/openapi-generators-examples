import { os } from '@orpc/server'
import { GroupSchema } from '../components'

export const getGroupsCurrent = os
  .route({
    method: 'GET',
    path: '/groups/current',
    summary: 'Retrieve Group details',
    description: 'Returns details for the currently authenticated Group.',
    successDescription: 'Group',
  })
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
