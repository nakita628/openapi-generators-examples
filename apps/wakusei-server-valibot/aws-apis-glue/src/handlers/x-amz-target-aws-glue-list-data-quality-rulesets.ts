import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.intersect([
          DataQualityRulesetFilterCriteriaSchema,
          v.pipe(v.any(), v.description('The filter criteria. ')),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagsMapSchema,
          v.pipe(v.any(), v.description('A list of key-value pair tags.')),
        ]),
      ),
    }),
  )
  .output(ListDataQualityRulesetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
