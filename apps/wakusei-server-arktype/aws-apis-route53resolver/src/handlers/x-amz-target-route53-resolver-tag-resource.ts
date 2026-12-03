import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.TagResource',
    description: 'Adds one or more tags to a specified resource.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
