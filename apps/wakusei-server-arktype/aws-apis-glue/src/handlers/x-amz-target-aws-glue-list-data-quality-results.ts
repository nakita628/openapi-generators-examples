import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filter?': type(DataQualityResultFilterCriteriaSchema).and(
        type('unknown').describe('The filter criteria.'),
      ),
    }),
  )
  .output(ListDataQualityResultsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
