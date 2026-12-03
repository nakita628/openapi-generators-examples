import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.UntagResource',
    description: 'Removes one or more tags from a specified resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
