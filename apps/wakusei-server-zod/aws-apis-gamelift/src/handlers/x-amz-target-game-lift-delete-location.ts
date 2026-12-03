import { os } from '@orpc/server'
import { DeleteLocationInputSchema, DeleteLocationOutputSchema } from '../components'

export const postXAmzTargetGameLiftDeleteLocation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DeleteLocation',
    description:
      '<p>Deletes a custom location.</p> <p>Before deleting a custom location, review any fleets currently using the custom location and deregister the location if it is in use. For more information see, <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DeregisterCompute.html">DeregisterCompute</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteLocationInputSchema)
  .output(DeleteLocationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
