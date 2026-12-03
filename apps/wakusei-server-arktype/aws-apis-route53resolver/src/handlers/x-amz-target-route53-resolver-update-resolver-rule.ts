import { os } from '@orpc/server'
import { UpdateResolverRuleRequestSchema, UpdateResolverRuleResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverUpdateResolverRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.UpdateResolverRule',
    description:
      "Updates settings for a specified Resolver rule. <code>ResolverRuleId</code> is required, and all other parameters are optional. If you don't specify a parameter, it retains its current value.",
    successDescription: 'Success',
  })
  .input(UpdateResolverRuleRequestSchema)
  .output(UpdateResolverRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
