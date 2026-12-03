import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EndpointNameSchema,
  ListDataQualityJobDefinitionsResponseSchema,
  MonitoringJobDefinitionSortKeySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListDataQualityJobDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions',
    description: 'Lists the data quality job definitions in your account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'EndpointName?': type(EndpointNameSchema).and(
        type('unknown').describe(
          'A filter that lists the data quality job definitions associated with the specified endpoint.',
        ),
      ),
      'SortBy?': type(MonitoringJobDefinitionSortKeySchema).and(
        type('unknown').describe(
          'The field to sort results by. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order for results. The default is <code>Descending</code>.',
        ),
      ),
      'NameContains?': type(NameContainsSchema).and(
        type('unknown').describe(
          'A string in the data quality monitoring job definition name. This filter returns only data quality monitoring job definitions whose name contains the specified string.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only data quality monitoring job definitions created before the specified time.',
        ),
      ),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only data quality monitoring job definitions created after the specified time.',
        ),
      ),
    }),
  )
  .output(ListDataQualityJobDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
