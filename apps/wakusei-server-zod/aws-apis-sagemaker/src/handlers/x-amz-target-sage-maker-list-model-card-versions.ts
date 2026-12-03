import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EntityNameSchema,
  ListModelCardVersionsResponseSchema,
  ModelCardSortOrderSchema,
  ModelCardStatusSchema,
  ModelCardVersionSortBySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListModelCardVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListModelCardVersions',
    description: 'List existing versions of an Amazon SageMaker Model Card.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
