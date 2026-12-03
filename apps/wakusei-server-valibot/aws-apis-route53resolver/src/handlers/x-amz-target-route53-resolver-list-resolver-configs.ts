import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListResolverConfigsResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListResolverConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListResolverConfigs',
    description:
      'Retrieves the Resolver configurations that you have defined. Route 53 Resolver uses the configurations to manage DNS resolution behavior for your VPCs.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListResolverConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
