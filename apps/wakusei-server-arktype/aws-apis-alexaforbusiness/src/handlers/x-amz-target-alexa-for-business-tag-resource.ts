import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.TagResource',
    description: 'Adds metadata tags to a specified resource.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
