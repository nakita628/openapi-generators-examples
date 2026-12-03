import { os } from '@orpc/server'
import { GetCustomRulePolicyRequestSchema, GetCustomRulePolicyResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceGetCustomRulePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy',
    description:
      'Returns the policy definition containing the logic for your Config Custom Policy rule.',
    successDescription: 'Success',
  })
  .input(GetCustomRulePolicyRequestSchema)
  .output(GetCustomRulePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
