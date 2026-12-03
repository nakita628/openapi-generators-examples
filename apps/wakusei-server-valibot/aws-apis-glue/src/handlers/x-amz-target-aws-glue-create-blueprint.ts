import { os } from '@orpc/server'
import { CreateBlueprintRequestSchema, CreateBlueprintResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateBlueprint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateBlueprint',
    description: 'Registers a blueprint with Glue.',
    successDescription: 'Success',
  })
  .input(CreateBlueprintRequestSchema)
  .output(CreateBlueprintResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
