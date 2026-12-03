import { os } from '@orpc/server'
import { UpdateFleetAttributesInputSchema, UpdateFleetAttributesOutputSchema } from '../components'

export const postXAmzTargetGameLiftUpdateFleetAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.UpdateFleetAttributes',
    description:
      '<p>Updates a fleet\'s mutable attributes, including game session protection and resource creation limits.</p> <p>To update fleet attributes, specify the fleet ID and the property values that you want to change. </p> <p>If successful, an updated <code>FleetAttributes</code> object is returned.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
    successDescription: 'Success',
  })
  .input(UpdateFleetAttributesInputSchema)
  .output(UpdateFleetAttributesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
