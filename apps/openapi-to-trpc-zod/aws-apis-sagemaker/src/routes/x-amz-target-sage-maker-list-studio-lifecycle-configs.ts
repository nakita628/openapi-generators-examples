import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListStudioLifecycleConfigsResponseSchema,
  SortOrderSchema,
  StudioLifecycleConfigAppTypeSchema,
  StudioLifecycleConfigNameSchema,
  StudioLifecycleConfigSortKeySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListStudioLifecycleConfigsRouter = t.router({
  postXAmzTargetSageMakerListStudioLifecycleConfigs: t.procedure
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
                description:
                  'The property used to sort results. The default value is CreationTime.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
