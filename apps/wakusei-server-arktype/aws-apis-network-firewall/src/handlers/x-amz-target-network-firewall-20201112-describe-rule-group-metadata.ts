import { os } from '@orpc/server'
import {
  DescribeRuleGroupMetadataRequestSchema,
  DescribeRuleGroupMetadataResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata',
    description:
      'High-level information about a rule group, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
    successDescription: 'Success',
  })
  .input(DescribeRuleGroupMetadataRequestSchema)
  .output(DescribeRuleGroupMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
