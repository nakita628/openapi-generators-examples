import { os } from '@orpc/server'
import { DeleteActivityInputSchema, DeleteActivityOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsDeleteActivity = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.DeleteActivity',
    description: 'Deletes an activity.',
    successDescription: 'Success',
  })
  .input(DeleteActivityInputSchema)
  .output(DeleteActivityOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
