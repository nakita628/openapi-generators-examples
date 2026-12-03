import { os } from '@orpc/server'
import { UpdateBlueprintRequestSchema, UpdateBlueprintResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateBlueprint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateBlueprint',
    description: 'Updates a registered blueprint.',
    successDescription: 'Success',
  })
  .input(UpdateBlueprintRequestSchema)
  .output(UpdateBlueprintResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
