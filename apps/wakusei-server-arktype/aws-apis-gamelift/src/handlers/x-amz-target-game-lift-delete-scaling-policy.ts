import { os } from '@orpc/server'
import { DeleteScalingPolicyInputSchema } from '../components'

export const postXAmzTargetGameLiftDeleteScalingPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DeleteScalingPolicy',
    description:
      '<p>Deletes a fleet scaling policy. Once deleted, the policy is no longer in force and Amazon GameLift removes all record of it. To delete a scaling policy, specify both the scaling policy name and the fleet ID it is associated with.</p> <p>To temporarily suspend scaling policies, use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StopFleetActions.html">StopFleetActions</a>. This operation suspends all policies for the fleet.</p>',
    successDescription: 'Success',
  })
  .input(DeleteScalingPolicyInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
