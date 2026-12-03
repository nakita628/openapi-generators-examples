import { os } from '@orpc/server'
import { StartBlueprintRunRequestSchema, StartBlueprintRunResponseSchema } from '../components'

export const postXAmzTargetAWSGlueStartBlueprintRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StartBlueprintRun',
    description: 'Starts a new run of the specified blueprint.',
    successDescription: 'Success',
  })
  .input(StartBlueprintRunRequestSchema)
  .output(StartBlueprintRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
