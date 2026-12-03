import { os } from '@orpc/server'
import {
  GetResolverRuleAssociationRequestSchema,
  GetResolverRuleAssociationResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverGetResolverRuleAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation',
    description:
      'Gets information about an association between a specified Resolver rule and a VPC. You associate a Resolver rule and a VPC using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a>. ',
    successDescription: 'Success',
  })
  .input(GetResolverRuleAssociationRequestSchema)
  .output(GetResolverRuleAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
