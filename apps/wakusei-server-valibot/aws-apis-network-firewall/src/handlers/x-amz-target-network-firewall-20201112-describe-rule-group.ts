import { os } from '@orpc/server'
import { DescribeRuleGroupRequestSchema, DescribeRuleGroupResponseSchema } from '../components'

export const postXAmzTargetNetworkFirewall20201112DescribeRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup',
    description: 'Returns the data objects for the specified rule group. ',
    successDescription: 'Success',
  })
  .input(DescribeRuleGroupRequestSchema)
  .output(DescribeRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
