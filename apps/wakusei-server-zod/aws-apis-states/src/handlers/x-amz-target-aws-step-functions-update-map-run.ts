import { os } from '@orpc/server'
import { UpdateMapRunInputSchema, UpdateMapRunOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsUpdateMapRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.UpdateMapRun',
    description:
      "Updates an in-progress Map Run's configuration to include changes to the settings that control maximum concurrency and Map Run failure.",
    successDescription: 'Success',
  })
  .input(UpdateMapRunInputSchema)
  .output(UpdateMapRunOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
