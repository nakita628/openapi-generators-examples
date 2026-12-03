import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AppImageConfigNameSchema,
  AppImageConfigSortKeySchema,
  ListAppImageConfigsResponseSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAppImageConfigsRouter = t.router({
  postXAmzTargetSageMakerListAppImageConfigs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        NameContains: z
          .intersection(
            AppImageConfigNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only AppImageConfigs whose name contains the specified string.',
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
                  'A filter that returns only AppImageConfigs created on or before the specified time.',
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
                  'A filter that returns only AppImageConfigs created on or after the specified time.',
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
                  'A filter that returns only AppImageConfigs modified on or before the specified time.',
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
                  'A filter that returns only AppImageConfigs modified on or after the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            AppImageConfigSortKeySchema,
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
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAppImageConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
