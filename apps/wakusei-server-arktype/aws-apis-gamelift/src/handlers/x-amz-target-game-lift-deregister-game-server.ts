import { os } from '@orpc/server'
import { DeregisterGameServerInputSchema } from '../components'

export const postXAmzTargetGameLiftDeregisterGameServer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DeregisterGameServer',
    description:
      '<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Removes the game server from a game server group. As a result of this operation, the deregistered game server can no longer be claimed and will not be returned in a list of active game servers. </p> <p>To deregister a game server, specify the game server group and game server ID. If successful, this operation emits a CloudWatch event with termination timestamp and reason.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html">Amazon GameLift FleetIQ Guide</a> </p>',
    successDescription: 'Success',
  })
  .input(DeregisterGameServerInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
