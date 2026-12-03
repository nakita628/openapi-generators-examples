import { os } from '@orpc/server'
import {
  GetResolverQueryLogConfigAssociationRequestSchema,
  GetResolverQueryLogConfigAssociationResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation',
    description:
      'Gets information about a specified association between a Resolver query logging configuration and an Amazon VPC. When you associate a VPC with a query logging configuration, Resolver logs DNS queries that originate in that VPC.',
    successDescription: 'Success',
  })
  .input(GetResolverQueryLogConfigAssociationRequestSchema)
  .output(GetResolverQueryLogConfigAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
