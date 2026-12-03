import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UntagResource',
    description: 'Removes metadata tags from a specified resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
