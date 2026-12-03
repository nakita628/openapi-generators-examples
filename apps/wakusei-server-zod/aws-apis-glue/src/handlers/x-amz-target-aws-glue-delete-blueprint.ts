import { os } from '@orpc/server'
import { DeleteBlueprintRequestSchema, DeleteBlueprintResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteBlueprint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteBlueprint',
    description: 'Deletes an existing blueprint.',
    successDescription: 'Success',
  })
  .input(DeleteBlueprintRequestSchema)
  .output(DeleteBlueprintResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
