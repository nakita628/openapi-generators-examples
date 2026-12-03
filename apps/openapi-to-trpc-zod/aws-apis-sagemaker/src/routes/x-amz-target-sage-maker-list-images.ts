import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ImageNameContainsSchema,
  ImageSortBySchema,
  ImageSortOrderSchema,
  ListImagesResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListImagesRouter = t.router({
  postXAmzTargetSageMakerListImages: t.procedure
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
                  'A filter that returns only images created on or after the specified time.',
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
                  'A filter that returns only images created on or before the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only images modified on or after the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only images modified on or before the specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            ImageNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only images whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ImageSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CREATION_TIME</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            ImageSortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>DESCENDING</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
