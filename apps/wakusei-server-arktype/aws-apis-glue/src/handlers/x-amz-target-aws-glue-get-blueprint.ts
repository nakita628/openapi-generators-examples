import { os } from '@orpc/server'
import { GetBlueprintRequestSchema, GetBlueprintResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetBlueprint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetBlueprint',
    description: 'Retrieves the details of a blueprint.',
    successDescription: 'Success',
  })
  .input(GetBlueprintRequestSchema)
  .output(GetBlueprintResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
