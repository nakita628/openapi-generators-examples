import { os } from '@orpc/server'
import * as z from 'zod'
import { ListResolverConfigsResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListResolverConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListResolverConfigs',
    description:
      'Retrieves the Resolver configurations that you have defined. Route 53 Resolver uses the configurations to manage DNS resolution behavior for your VPCs.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListResolverConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
