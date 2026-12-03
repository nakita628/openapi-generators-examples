import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ExperimentEntityNameSchema,
  ListTrialComponentsResponseSchema,
  SortOrderSchema,
  SortTrialComponentsBySchema,
  String256Schema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListTrialComponents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListTrialComponents',
    description:
      '<p>Lists the trial components in your account. You can sort the list by trial component name or creation time. You can filter the list to show only components that were created in a specific time range. You can also filter on one of the following:</p> <ul> <li> <p> <code>ExperimentName</code> </p> </li> <li> <p> <code>SourceArn</code> </p> </li> <li> <p> <code>TrialName</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'ExperimentName?': type(ExperimentEntityNameSchema).and(
        type('unknown').describe(
          "A filter that returns only components that are part of the specified experiment. If you specify <code>ExperimentName</code>, you can't filter by <code>SourceArn</code> or <code>TrialName</code>.",
        ),
      ),
      'TrialName?': type(ExperimentEntityNameSchema).and(
        type('unknown').describe(
          "A filter that returns only components that are part of the specified trial. If you specify <code>TrialName</code>, you can't filter by <code>ExperimentName</code> or <code>SourceArn</code>.",
        ),
      ),
      'SourceArn?': type(String256Schema).and(
        type('unknown').describe(
          "A filter that returns only components that have the specified source Amazon Resource Name (ARN). If you specify <code>SourceArn</code>, you can't filter by <code>ExperimentName</code> or <code>TrialName</code>.",
        ),
      ),
      'CreatedAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only components created after the specified time.',
        ),
      ),
      'CreatedBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only components created before the specified time.',
        ),
      ),
      'SortBy?': type(SortTrialComponentsBySchema).and(
        type('unknown').describe(
          'The property used to sort results. The default value is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The sort order. The default value is <code>Descending</code>.'),
      ),
    }),
  )
  .output(ListTrialComponentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
