import { os } from '@orpc/server'
import {
  GetDataQualityRulesetRequestSchema,
  GetDataQualityRulesetResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetDataQualityRuleset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetDataQualityRuleset',
    description: 'Returns an existing ruleset by identifier or name.',
    successDescription: 'Success',
  })
  .input(GetDataQualityRulesetRequestSchema)
  .output(GetDataQualityRulesetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
