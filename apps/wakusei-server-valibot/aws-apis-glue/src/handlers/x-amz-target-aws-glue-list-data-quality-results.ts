import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DataQualityResultFilterCriteriaSchema,
  ListDataQualityResultsResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueListDataQualityResults = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListDataQualityResults',
    description: 'Returns all data quality execution results for your account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.intersect([
          DataQualityResultFilterCriteriaSchema,
          v.pipe(v.any(), v.description('The filter criteria.')),
        ]),
      ),
    }),
  )
  .output(ListDataQualityResultsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
