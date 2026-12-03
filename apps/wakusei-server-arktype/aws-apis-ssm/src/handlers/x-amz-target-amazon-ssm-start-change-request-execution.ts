import { os } from '@orpc/server'
import {
  StartChangeRequestExecutionRequestSchema,
  StartChangeRequestExecutionResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMStartChangeRequestExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.StartChangeRequestExecution',
    description:
      'Creates a change request for Change Manager. The Automation runbooks specified in the change request run only after all required approvals for the change request have been received.',
    successDescription: 'Success',
  })
  .input(StartChangeRequestExecutionRequestSchema)
  .output(StartChangeRequestExecutionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
