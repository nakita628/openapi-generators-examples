import { os } from '@orpc/server'
import {
  UpdateRuntimeConfigurationInputSchema,
  UpdateRuntimeConfigurationOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftUpdateRuntimeConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.UpdateRuntimeConfiguration',
    description:
      "<p>Updates the current runtime configuration for the specified fleet, which tells Amazon GameLift how to launch server processes on all instances in the fleet. You can update a fleet's runtime configuration at any time after the fleet is created; it does not need to be in <code>ACTIVE</code> status.</p> <p>To update runtime configuration, specify the fleet ID and provide a <code>RuntimeConfiguration</code> with an updated set of server process configurations.</p> <p>If successful, the fleet's runtime configuration settings are updated. Each instance in the fleet regularly checks for and retrieves updated runtime configurations. Instances immediately begin complying with the new configuration by launching new server processes or not replacing existing processes when they shut down. Updating a fleet's runtime configuration never affects existing server processes.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
    successDescription: 'Success',
  })
  .input(UpdateRuntimeConfigurationInputSchema)
  .output(UpdateRuntimeConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
