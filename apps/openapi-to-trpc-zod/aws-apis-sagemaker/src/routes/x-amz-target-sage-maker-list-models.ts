import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListModelsOutputSchema,
  ModelNameContainsSchema,
  ModelSortKeySchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelsRouter = t.router({
  postXAmzTargetSageMakerListModels: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            ModelSortKeySchema,
            z
              .any()
              .meta({
                description: 'Sorts the list of results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            OrderKeySchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            ModelNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the model name. This filter returns only models whose name contains the specified string.',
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
                  'A filter that returns only models created before the specified time (timestamp).',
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
                  'A filter that returns only models with a creation time greater than or equal to the specified time (timestamp).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
