import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EndpointNameSchema,
  ListModelBiasJobDefinitionsResponseSchema,
  MonitoringJobDefinitionSortKeySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListModelBiasJobDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions',
    description: 'Lists model bias jobs definitions that satisfy various filters.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'EndpointName?': type(EndpointNameSchema).and(
        type('unknown').describe('Name of the endpoint to monitor for model bias.'),
      ),
      'SortBy?': type(MonitoringJobDefinitionSortKeySchema).and(
        type('unknown').describe(
          'Whether to sort results by the <code>Name</code> or <code>CreationTime</code> field. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
        ),
      ),
      'NameContains?': type(NameContainsSchema).and(
        type('unknown').describe(
          'Filter for model bias jobs whose name contains a specified string.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only model bias jobs created before a specified time.',
        ),
      ),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only model bias jobs created after a specified time.',
        ),
      ),
    }),
  )
  .output(ListModelBiasJobDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
