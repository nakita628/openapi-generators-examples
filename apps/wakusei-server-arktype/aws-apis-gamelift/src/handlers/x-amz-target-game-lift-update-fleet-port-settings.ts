import { os } from '@orpc/server'
import {
  UpdateFleetPortSettingsInputSchema,
  UpdateFleetPortSettingsOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftUpdateFleetPortSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.UpdateFleetPortSettings',
    description:
      '<p>Updates permissions that allow inbound traffic to connect to game sessions that are being hosted on instances in the fleet. </p> <p>To update settings, specify the fleet ID to be updated and specify the changes to be made. List the permissions you want to add in <code>InboundPermissionAuthorizations</code>, and permissions you want to remove in <code>InboundPermissionRevocations</code>. Permissions to be removed must match existing fleet permissions. </p> <p>If successful, the fleet ID for the updated fleet is returned. For fleets with remote locations, port setting updates can take time to propagate across all locations. You can check the status of updates in each location by calling <code>DescribeFleetPortSettings</code> with a location name.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
    successDescription: 'Success',
  })
  .input(UpdateFleetPortSettingsInputSchema)
  .output(UpdateFleetPortSettingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
