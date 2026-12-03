import { os } from '@orpc/server'
import { OrgResponseSchema } from '../components'

export const getOrg = os
  .route({
    method: 'GET',
    path: '/org',
    tags: ['Organisation'],
    summary: 'Gets the current organisation',
    description: 'Returns the current organisation info.',
    successDescription: 'organisation summary data',
  })
  .output(OrgResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
