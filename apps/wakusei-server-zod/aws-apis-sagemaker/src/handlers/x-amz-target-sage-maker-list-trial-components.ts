import { os } from '@orpc/server'
import * as z from 'zod'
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
                "A filter that returns only components that are part of the specified experiment. If you specify <code>ExperimentName</code>, you can't filter by <code>SourceArn</code> or <code>TrialName</code>.",
            }),
        )
        .exactOptional(),
      TrialName: z
        .intersection(
          ExperimentEntityNameSchema,
          z
            .any()
            .meta({
              description:
                "A filter that returns only components that are part of the specified trial. If you specify <code>TrialName</code>, you can't filter by <code>ExperimentName</code> or <code>SourceArn</code>.",
            }),
        )
        .exactOptional(),
      SourceArn: z
        .intersection(
          String256Schema,
          z
            .any()
            .meta({
              description:
                "A filter that returns only components that have the specified source Amazon Resource Name (ARN). If you specify <code>SourceArn</code>, you can't filter by <code>ExperimentName</code> or <code>TrialName</code>.",
            }),
        )
        .exactOptional(),
      CreatedAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only components created after the specified time.',
            }),
        )
        .exactOptional(),
      CreatedBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only components created before the specified time.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          SortTrialComponentsBySchema,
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
  .output(ListTrialComponentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
