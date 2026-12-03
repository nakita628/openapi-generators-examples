import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EntityNameSchema,
  ListModelCardVersionsResponseSchema,
  ModelCardSortOrderSchema,
  ModelCardStatusSchema,
  ModelCardVersionSortBySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelCardVersionsRouter = t.router({
  postXAmzTargetSageMakerListModelCardVersions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CreationTimeAfter: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'Only list model card versions that were created after the time specified.',
              ),
            ),
          ]),
        ),
        CreationTimeBefore: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'Only list model card versions that were created before the time specified.',
              ),
            ),
          ]),
        ),
        ModelCardName: v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description('List model card versions for the model card with the specified name.'),
          ),
        ]),
        ModelCardStatus: v.optional(
          v.intersect([
            ModelCardStatusSchema,
            v.pipe(
              v.any(),
              v.description('Only list model card versions with the specified approval status.'),
            ),
          ]),
        ),
        SortBy: v.optional(
          v.intersect([
            ModelCardVersionSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'Sort listed model card versions by version. Sorts by version by default.',
              ),
            ),
          ]),
        ),
        SortOrder: v.optional(
          v.intersect([
            ModelCardSortOrderSchema,
            v.pipe(
              v.any(),
              v.description('Sort model card versions by ascending or descending order.'),
            ),
          ]),
        ),
      }),
    )
    .output(ListModelCardVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
