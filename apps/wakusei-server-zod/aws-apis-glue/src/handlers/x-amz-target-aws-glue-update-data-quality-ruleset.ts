import { os } from '@orpc/server'
import {
  UpdateDataQualityRulesetRequestSchema,
  UpdateDataQualityRulesetResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueUpdateDataQualityRuleset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset',
    description: 'Updates the specified data quality ruleset.',
    successDescription: 'Success',
  })
  .input(UpdateDataQualityRulesetRequestSchema)
  .output(UpdateDataQualityRulesetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
