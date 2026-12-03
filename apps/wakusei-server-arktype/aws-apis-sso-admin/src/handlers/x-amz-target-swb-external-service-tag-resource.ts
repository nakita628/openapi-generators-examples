import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetSWBExternalServiceTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.TagResource',
    description: 'Associates a set of tags with a specified resource.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
