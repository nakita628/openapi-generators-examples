import { os } from '@orpc/server'
import { GetMappingRequestSchema, GetMappingResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetMapping = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetMapping',
    description: 'Creates mappings.',
    successDescription: 'Success',
  })
  .input(GetMappingRequestSchema)
  .output(GetMappingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
