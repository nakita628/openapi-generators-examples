import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.TagResource',
    description: 'Applies the specified tags to the specified WorkMailorganization resource.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
