import { os } from '@orpc/server'
import { RegisterComputeInputSchema, RegisterComputeOutputSchema } from '../components'

export const postXAmzTargetGameLiftRegisterCompute = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.RegisterCompute',
    description:
      '<p>Registers your compute resources in a fleet you previously created. After you register a compute to your fleet, you can monitor and manage your compute using Amazon GameLift. The operation returns the compute resource containing SDK endpoint you can use to connect your game server to Amazon GameLift.</p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-anywhere.html">Create an Anywhere fleet</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/integration-testing.html">Test your integration</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(RegisterComputeInputSchema)
  .output(RegisterComputeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
