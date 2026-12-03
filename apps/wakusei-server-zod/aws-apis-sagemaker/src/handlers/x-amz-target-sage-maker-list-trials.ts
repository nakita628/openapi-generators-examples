import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ExperimentName: z
        .intersection(
          ExperimentEntityNameSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only trials that are part of the specified experiment.',
            }),
        )
        .exactOptional(),
      TrialComponentName: z
        .intersection(
          ExperimentEntityNameSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only trials that are associated with the specified trial component.',
            }),
        )
        .exactOptional(),
      CreatedAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description: 'A filter that returns only trials created after the specified time.',
            }),
        )
        .exactOptional(),
      CreatedBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description: 'A filter that returns only trials created before the specified time.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          SortTrialsBySchema,
          z
            .any()
            .meta({
              description:
                'The property used to sort results. The default value is <code>CreationTime</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({ description: 'The sort order. The default value is <code>Descending</code>.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListTrialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
