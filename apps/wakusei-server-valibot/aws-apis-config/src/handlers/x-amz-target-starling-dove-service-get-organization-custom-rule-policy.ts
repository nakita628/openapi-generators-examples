import { os } from '@orpc/server'
import {
  GetOrganizationCustomRulePolicyRequestSchema,
  GetOrganizationCustomRulePolicyResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy',
    description:
      'Returns the policy definition containing the logic for your organization Config Custom Policy rule.',
    successDescription: 'Success',
  })
  .input(GetOrganizationCustomRulePolicyRequestSchema)
  .output(GetOrganizationCustomRulePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
