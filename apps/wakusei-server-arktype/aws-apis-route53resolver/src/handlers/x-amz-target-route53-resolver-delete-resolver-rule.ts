import { os } from '@orpc/server'
import { DeleteResolverRuleRequestSchema, DeleteResolverRuleResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverDeleteResolverRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.DeleteResolverRule',
    description:
      'Deletes a Resolver rule. Before you can delete a Resolver rule, you must disassociate it from all the VPCs that you associated the Resolver rule with. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverRule.html">DisassociateResolverRule</a>.',
    successDescription: 'Success',
  })
  .input(DeleteResolverRuleRequestSchema)
  .output(DeleteResolverRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
