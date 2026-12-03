import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListGameServerGroupsOutputSchema } from '../components'

export const postXAmzTargetGameLiftListGameServerGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ListGameServerGroups',
    description: 'Lists a game server groups.',
    successDescription: 'Success',
  })
  .input(v.object({ Limit: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListGameServerGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
