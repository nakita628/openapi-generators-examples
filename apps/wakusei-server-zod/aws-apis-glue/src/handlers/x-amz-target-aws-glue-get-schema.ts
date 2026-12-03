import { os } from '@orpc/server'
import { GetSchemaInputSchema, GetSchemaResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetSchema = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetSchema',
    description: 'Describes the specified schema in detail.',
    successDescription: 'Success',
  })
  .input(GetSchemaInputSchema)
  .output(GetSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
