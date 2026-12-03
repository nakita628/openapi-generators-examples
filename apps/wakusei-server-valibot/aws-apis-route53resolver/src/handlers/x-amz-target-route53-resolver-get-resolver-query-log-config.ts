import { os } from '@orpc/server'
import {
  GetResolverQueryLogConfigRequestSchema,
  GetResolverQueryLogConfigResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig',
    description:
      'Gets information about a specified Resolver query logging configuration, such as the number of VPCs that the configuration is logging queries for and the location that logs are sent to. ',
    successDescription: 'Success',
  })
  .input(GetResolverQueryLogConfigRequestSchema)
  .output(GetResolverQueryLogConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
