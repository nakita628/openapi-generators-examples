import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListStudioLifecycleConfigsResponseSchema,
  SortOrderSchema,
  StudioLifecycleConfigAppTypeSchema,
  StudioLifecycleConfigNameSchema,
  StudioLifecycleConfigSortKeySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListStudioLifecycleConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs',
    description: 'Lists the Studio Lifecycle Configurations in your Amazon Web Services Account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      NameContains: z
        .intersection(
          StudioLifecycleConfigNameSchema,
          z
            .any()
            .meta({
              description:
                'A string in the Lifecycle Configuration name. This filter returns only Lifecycle Configurations whose name contains the specified string.',
            }),
        )
        .exactOptional(),
      AppTypeEquals: z
        .intersection(
          StudioLifecycleConfigAppTypeSchema,
          z
            .any()
            .meta({
              description:
                'A parameter to search for the App Type to which the Lifecycle Configuration is attached.',
            }),
        )
        .exactOptional(),
      CreationTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only Lifecycle Configurations created on or before the specified time.',
            }),
        )
        .exactOptional(),
      CreationTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only Lifecycle Configurations created on or after the specified time.',
            }),
        )
        .exactOptional(),
      ModifiedTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only Lifecycle Configurations modified before the specified time.',
            }),
        )
        .exactOptional(),
      ModifiedTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only Lifecycle Configurations modified after the specified time.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          StudioLifecycleConfigSortKeySchema,
          z
            .any()
            .meta({
              description: 'The property used to sort results. The default value is CreationTime.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z.any().meta({ description: 'The sort order. The default value is Descending.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListStudioLifecycleConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
