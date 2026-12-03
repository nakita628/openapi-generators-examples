import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EntityNameSchema,
  ListModelCardsResponseSchema,
  ModelCardSortBySchema,
  ModelCardSortOrderSchema,
  ModelCardStatusSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelCardsRouter = t.router({
  postXAmzTargetSageMakerListModelCards: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'Only list model cards that were created after the time specified.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'Only list model cards that were created before the time specified.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            EntityNameSchema,
            z
              .any()
              .meta({
                description: 'Only list model cards with names that contain the specified string.',
              }),
          )
          .exactOptional(),
        ModelCardStatus: z
          .intersection(
            ModelCardStatusSchema,
            z
              .any()
              .meta({ description: 'Only list model cards with the specified approval status.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ModelCardSortBySchema,
            z
              .any()
              .meta({
                description:
                  'Sort model cards by either name or creation time. Sorts by creation time by default.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            ModelCardSortOrderSchema,
            z.any().meta({ description: 'Sort model cards by ascending or descending order.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelCardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
