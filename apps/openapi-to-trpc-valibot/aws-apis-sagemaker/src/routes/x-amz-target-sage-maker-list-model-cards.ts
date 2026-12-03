import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('Only list model cards that were created after the time specified.'),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('Only list model cards that were created before the time specified.'),
            ),
          ]),
          NameContains: v.intersect([
            EntityNameSchema,
            v.pipe(
              v.any(),
              v.description('Only list model cards with names that contain the specified string.'),
            ),
          ]),
          ModelCardStatus: v.intersect([
            ModelCardStatusSchema,
            v.pipe(
              v.any(),
              v.description('Only list model cards with the specified approval status.'),
            ),
          ]),
          SortBy: v.intersect([
            ModelCardSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'Sort model cards by either name or creation time. Sorts by creation time by default.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            ModelCardSortOrderSchema,
            v.pipe(v.any(), v.description('Sort model cards by ascending or descending order.')),
          ]),
        }),
      ),
    )
    .output(ListModelCardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
