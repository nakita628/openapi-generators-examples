import { os } from '@orpc/server'
import * as z from 'zod'
import { ListGameServerGroupsOutputSchema } from '../components'

export const postXAmzTargetGameLiftListGameServerGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ListGameServerGroups',
    description: 'Lists a game server groups.',
    successDescription: 'Success',
  })
  .input(z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }))
  .output(ListGameServerGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
