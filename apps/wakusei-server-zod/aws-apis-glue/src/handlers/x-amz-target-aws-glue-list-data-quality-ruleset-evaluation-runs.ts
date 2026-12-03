import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          DataQualityRulesetEvaluationRunFilterSchema,
          z.any().meta({ description: 'The filter criteria.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDataQualityRulesetEvaluationRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
