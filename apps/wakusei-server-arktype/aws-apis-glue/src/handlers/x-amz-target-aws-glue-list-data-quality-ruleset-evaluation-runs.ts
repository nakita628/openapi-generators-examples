import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filter?': type(DataQualityRulesetEvaluationRunFilterSchema).and(
        type('unknown').describe('The filter criteria.'),
      ),
    }),
  )
  .output(ListDataQualityRulesetEvaluationRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
