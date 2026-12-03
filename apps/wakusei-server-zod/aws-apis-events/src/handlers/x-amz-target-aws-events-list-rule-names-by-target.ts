import { os } from '@orpc/server'
import {
  ListRuleNamesByTargetRequestSchema,
  ListRuleNamesByTargetResponseSchema,
} from '../components'

export const postXAmzTargetAWSEventsListRuleNamesByTarget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListRuleNamesByTarget',
    description:
      'Lists the rules for the specified target. You can see which of the rules in Amazon EventBridge can invoke a specific target in your account.',
    successDescription: 'Success',
  })
  .input(ListRuleNamesByTargetRequestSchema)
  .output(ListRuleNamesByTargetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
