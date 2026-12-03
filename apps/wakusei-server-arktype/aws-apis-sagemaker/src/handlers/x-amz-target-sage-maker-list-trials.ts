import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ExperimentEntityNameSchema,
  ListTrialsResponseSchema,
  SortOrderSchema,
  SortTrialsBySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListTrials = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListTrials',
    description:
      'Lists the trials in your account. Specify an experiment name to limit the list to the trials that are part of that experiment. Specify a trial component name to limit the list to the trials that associated with that trial component. The list can be filtered to show only trials that were created in a specific time range. The list can be sorted by trial name or creation time.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'ExperimentName?': type(ExperimentEntityNameSchema).and(
        type('unknown').describe(
          'A filter that returns only trials that are part of the specified experiment.',
        ),
      ),
      'TrialComponentName?': type(ExperimentEntityNameSchema).and(
        type('unknown').describe(
          'A filter that returns only trials that are associated with the specified trial component.',
        ),
      ),
      'CreatedAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only trials created after the specified time.',
        ),
      ),
      'CreatedBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only trials created before the specified time.',
        ),
      ),
      'SortBy?': type(SortTrialsBySchema).and(
        type('unknown').describe(
          'The property used to sort results. The default value is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The sort order. The default value is <code>Descending</code>.'),
      ),
    }),
  )
  .output(ListTrialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
