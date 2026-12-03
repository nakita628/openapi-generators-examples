import { os } from '@orpc/server'
import { StopSolutionVersionCreationRequestSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeStopSolutionVersionCreation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation',
    description:
      '<p>Stops creating a solution version that is in a state of CREATE_PENDING or CREATE IN_PROGRESS. </p> <p>Depending on the current state of the solution version, the solution version state changes as follows:</p> <ul> <li> <p>CREATE_PENDING &gt; CREATE_STOPPED</p> <p>or</p> </li> <li> <p>CREATE_IN_PROGRESS &gt; CREATE_STOPPING &gt; CREATE_STOPPED</p> </li> </ul> <p>You are billed for all of the training completed up until you stop the solution version creation. You cannot resume creating a solution version once it has been stopped.</p>',
    successDescription: 'Success',
  })
  .input(StopSolutionVersionCreationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
