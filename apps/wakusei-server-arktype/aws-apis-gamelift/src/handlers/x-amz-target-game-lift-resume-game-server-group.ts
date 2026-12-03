import { os } from '@orpc/server'
import { ResumeGameServerGroupInputSchema, ResumeGameServerGroupOutputSchema } from '../components'

export const postXAmzTargetGameLiftResumeGameServerGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ResumeGameServerGroup',
    description:
      '<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Reinstates activity on a game server group after it has been suspended. A game server group might be suspended by the <a href="gamelift/latest/apireference/API_SuspendGameServerGroup.html">SuspendGameServerGroup</a> operation, or it might be suspended involuntarily due to a configuration problem. In the second case, you can manually resume activity on the group once the configuration problem has been resolved. Refer to the game server group status and status reason for more information on why group activity is suspended.</p> <p>To resume activity, specify a game server group ARN and the type of activity to be resumed. If successful, a <code>GameServerGroup</code> object is returned showing that the resumed activity is no longer listed in <code>SuspendedActions</code>. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html">Amazon GameLift FleetIQ Guide</a> </p>',
    successDescription: 'Success',
  })
  .input(ResumeGameServerGroupInputSchema)
  .output(ResumeGameServerGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
