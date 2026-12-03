import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          DataQualityRulesetFilterCriteriaSchema,
          z.any().meta({ description: 'The filter criteria. ' }),
        )
        .exactOptional(),
      Tags: z
        .intersection(
          TagsMapSchema,
          z.any().meta({ description: 'A list of key-value pair tags.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDataQualityRulesetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
