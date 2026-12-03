import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DataQualityRulesetEvaluationRunFilterSchema,
  ListDataQualityRulesetEvaluationRunsResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueListDataQualityRulesetEvaluationRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns',
    description:
      'Lists all the runs meeting the filter criteria, where a ruleset is evaluated against a data source.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.intersect([
          DataQualityRulesetEvaluationRunFilterSchema,
          v.pipe(v.any(), v.description('The filter criteria.')),
        ]),
      ),
    }),
  )
  .output(ListDataQualityRulesetEvaluationRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
