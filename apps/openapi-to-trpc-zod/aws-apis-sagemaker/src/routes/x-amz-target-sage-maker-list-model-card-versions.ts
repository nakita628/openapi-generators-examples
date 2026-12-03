import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Only list model card versions that were created after the time specified.',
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
                  'Only list model card versions that were created before the time specified.',
              }),
          )
          .exactOptional(),
        ModelCardName: z.intersection(
          EntityNameSchema,
          z
            .any()
            .meta({
              description: 'List model card versions for the model card with the specified name.',
            }),
        ),
        ModelCardStatus: z
          .intersection(
            ModelCardStatusSchema,
            z
              .any()
              .meta({
                description: 'Only list model card versions with the specified approval status.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ModelCardVersionSortBySchema,
            z
              .any()
              .meta({
                description:
                  'Sort listed model card versions by version. Sorts by version by default.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            ModelCardSortOrderSchema,
            z
              .any()
              .meta({ description: 'Sort model card versions by ascending or descending order.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelCardVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
