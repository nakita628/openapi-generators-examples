import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListReplicationSetsOutputSchema } from '../components'

export const postListReplicationSets = os
  .route({
    method: 'POST',
    path: '/listReplicationSets',
    description: 'Lists details about the replication set configured in your account. ',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListReplicationSetsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
