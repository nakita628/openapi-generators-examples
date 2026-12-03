import { os } from '@orpc/server'
import { PutPermissionPolicyRequestSchema, PutPermissionPolicyResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729PutPermissionPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy',
    description:
      '<p>Attaches an IAM policy to the specified resource. Use this to share a rule group across accounts.</p> <p>You must be the owner of the rule group to perform this operation.</p> <p>This action is subject to the following restrictions:</p> <ul> <li> <p>You can attach only one policy with each <code>PutPermissionPolicy</code> request.</p> </li> <li> <p>The ARN in the request must be a valid WAF <a>RuleGroup</a> ARN and the rule group must exist in the same Region.</p> </li> <li> <p>The user making the request must be the owner of the rule group.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(PutPermissionPolicyRequestSchema)
  .output(PutPermissionPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
