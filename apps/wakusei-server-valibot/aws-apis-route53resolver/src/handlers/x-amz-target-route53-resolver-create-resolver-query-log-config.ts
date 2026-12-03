import { os } from '@orpc/server'
import {
  CreateResolverQueryLogConfigRequestSchema,
  CreateResolverQueryLogConfigResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverCreateResolverQueryLogConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig',
    description:
      '<p>Creates a Resolver query logging configuration, which defines where you want Resolver to save DNS query logs that originate in your VPCs. Resolver can log queries only for VPCs that are in the same Region as the query logging configuration.</p> <p>To specify which VPCs you want to log queries for, you use <code>AssociateResolverQueryLogConfig</code>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverQueryLogConfig.html">AssociateResolverQueryLogConfig</a>. </p> <p>You can optionally use Resource Access Manager (RAM) to share a query logging configuration with other Amazon Web Services accounts. The other accounts can then associate VPCs with the configuration. The query logs that Resolver creates for a configuration include all DNS queries that originate in all VPCs that are associated with the configuration.</p>',
    successDescription: 'Success',
  })
  .input(CreateResolverQueryLogConfigRequestSchema)
  .output(CreateResolverQueryLogConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
