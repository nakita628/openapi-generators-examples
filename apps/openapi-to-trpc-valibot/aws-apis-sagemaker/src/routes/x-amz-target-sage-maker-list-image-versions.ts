import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CreationTimeAfter: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only versions created on or after the specified time.',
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
                'A filter that returns only versions created on or before the specified time.',
              ),
            ),
          ]),
        ),
        ImageName: v.intersect([
          ImageNameSchema,
          v.pipe(v.any(), v.description('The name of the image to list the versions of.')),
        ]),
        LastModifiedTimeAfter: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only versions modified on or after the specified time.',
              ),
            ),
          ]),
        ),
        LastModifiedTimeBefore: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only versions modified on or before the specified time.',
              ),
            ),
          ]),
        ),
        SortBy: v.optional(
          v.intersect([
            ImageVersionSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The property used to sort results. The default value is <code>CREATION_TIME</code>.',
              ),
            ),
          ]),
        ),
        SortOrder: v.optional(
          v.intersect([
            ImageVersionSortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order. The default value is <code>DESCENDING</code>.'),
            ),
          ]),
        ),
      }),
    )
    .output(ListImageVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
