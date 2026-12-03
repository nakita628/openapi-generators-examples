import { os } from '@orpc/server'
import { GetComplianceSummaryByConfigRuleResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule',
    description:
      'Returns the number of Config rules that are compliant and noncompliant, up to a maximum of 25 for each.',
    successDescription: 'Success',
  })
  .output(GetComplianceSummaryByConfigRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
