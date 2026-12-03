import { os } from '@orpc/server'
import {
  DeleteDataQualityRulesetRequestSchema,
  DeleteDataQualityRulesetResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueDeleteDataQualityRuleset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset',
    description: 'Deletes a data quality ruleset.',
    successDescription: 'Success',
  })
  .input(DeleteDataQualityRulesetRequestSchema)
  .output(DeleteDataQualityRulesetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
