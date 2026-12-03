import { os } from '@orpc/server'
import {
  DisassociateResolverRuleRequestSchema,
  DisassociateResolverRuleResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverDisassociateResolverRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.DisassociateResolverRule',
    description:
      '<p>Removes the association between a specified Resolver rule and a specified VPC.</p> <important> <p>If you disassociate a Resolver rule from a VPC, Resolver stops forwarding DNS queries for the domain name that you specified in the Resolver rule. </p> </important>',
    successDescription: 'Success',
  })
  .input(DisassociateResolverRuleRequestSchema)
  .output(DisassociateResolverRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
