import { os } from '@orpc/server'
import {
  CreateDataQualityRulesetRequestSchema,
  CreateDataQualityRulesetResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueCreateDataQualityRuleset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateDataQualityRuleset',
    description:
      '<p>Creates a data quality ruleset with DQDL rules applied to a specified Glue table.</p> <p>You create the ruleset using the Data Quality Definition Language (DQDL). For more information, see the Glue developer guide.</p>',
    successDescription: 'Success',
  })
  .input(CreateDataQualityRulesetRequestSchema)
  .output(CreateDataQualityRulesetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
