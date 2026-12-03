import { os } from '@orpc/server'
import {
  ListAvailableManagedRuleGroupVersionsRequestSchema,
  ListAvailableManagedRuleGroupVersionsResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions',
    description: 'Returns a list of the available versions for the specified managed rule group. ',
    successDescription: 'Success',
  })
  .input(ListAvailableManagedRuleGroupVersionsRequestSchema)
  .output(ListAvailableManagedRuleGroupVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
