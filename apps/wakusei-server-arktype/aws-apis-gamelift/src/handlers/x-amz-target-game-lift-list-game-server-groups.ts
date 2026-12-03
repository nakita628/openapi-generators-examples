import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListGameServerGroupsOutputSchema } from '../components'

export const postXAmzTargetGameLiftListGameServerGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ListGameServerGroups',
    description: 'Lists a game server groups.',
    successDescription: 'Success',
  })
  .input(type({ 'Limit?': type('string'), 'NextToken?': type('string') }))
  .output(ListGameServerGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
