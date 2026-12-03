import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetSWBExternalServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.UntagResource',
    description: 'Disassociates a set of tags from a specified resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
