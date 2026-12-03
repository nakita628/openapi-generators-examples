import { os } from '@orpc/server'
import { GetBlueprintRunRequestSchema, GetBlueprintRunResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetBlueprintRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetBlueprintRun',
    description: 'Retrieves the details of a blueprint run.',
    successDescription: 'Success',
  })
  .input(GetBlueprintRunRequestSchema)
  .output(GetBlueprintRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
