import { os } from '@orpc/server'
import {
  ListAvailableManagedRuleGroupsRequestSchema,
  ListAvailableManagedRuleGroupsResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups',
    description:
      "Retrieves an array of managed rule groups that are available for you to use. This list includes all Amazon Web Services Managed Rules rule groups and all of the Amazon Web Services Marketplace managed rule groups that you're subscribed to.",
    successDescription: 'Success',
  })
  .input(ListAvailableManagedRuleGroupsRequestSchema)
  .output(ListAvailableManagedRuleGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
