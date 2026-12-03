import { os } from '@orpc/server'
import { DeleteRuleRequestSchema, DeleteRuleResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteRule',
    description:
      '<p>Deletes the rule. You cannot delete a rule if it is used by an <code>ACTIVE</code> or <code>INACTIVE</code> detector version.</p> <p>When you delete a rule, Amazon Fraud Detector permanently deletes that rule and the data is no longer stored in Amazon Fraud Detector.</p>',
    successDescription: 'Success',
  })
  .input(DeleteRuleRequestSchema)
  .output(DeleteRuleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
