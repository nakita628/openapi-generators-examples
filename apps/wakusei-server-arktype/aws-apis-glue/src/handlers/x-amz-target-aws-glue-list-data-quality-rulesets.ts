import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DataQualityRulesetFilterCriteriaSchema,
  ListDataQualityRulesetsResponseSchema,
  TagsMapSchema,
} from '../components'

export const postXAmzTargetAWSGlueListDataQualityRulesets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListDataQualityRulesets',
    description: 'Returns a paginated list of rulesets for the specified list of Glue tables.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filter?': type(DataQualityRulesetFilterCriteriaSchema).and(
        type('unknown').describe('The filter criteria. '),
      ),
      'Tags?': type(TagsMapSchema).and(type('unknown').describe('A list of key-value pair tags.')),
    }),
  )
  .output(ListDataQualityRulesetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
