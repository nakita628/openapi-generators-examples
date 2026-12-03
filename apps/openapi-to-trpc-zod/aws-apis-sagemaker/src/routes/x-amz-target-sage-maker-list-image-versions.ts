import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ImageNameSchema,
  ImageVersionSortBySchema,
  ImageVersionSortOrderSchema,
  ListImageVersionsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListImageVersionsRouter = t.router({
  postXAmzTargetSageMakerListImageVersions: t.procedure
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
                  'A filter that returns only versions created on or after the specified time.',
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
                  'A filter that returns only versions created on or before the specified time.',
              }),
          )
          .exactOptional(),
        ImageName: z.intersection(
          ImageNameSchema,
          z.any().meta({ description: 'The name of the image to list the versions of.' }),
        ),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only versions modified on or after the specified time.',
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
                  'A filter that returns only versions modified on or before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ImageVersionSortBySchema,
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
            ImageVersionSortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>DESCENDING</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListImageVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
