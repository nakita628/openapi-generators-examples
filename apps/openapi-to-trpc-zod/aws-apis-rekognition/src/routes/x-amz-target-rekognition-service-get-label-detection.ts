import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetLabelDetectionResponseSchema,
  JobIdSchema,
  LabelDetectionAggregateBySchema,
  LabelDetectionSortBySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetLabelDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceGetLabelDetection: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        JobId: z.intersection(
          JobIdSchema,
          z
            .any()
            .meta({
              description:
                'Job identifier for the label detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartlabelDetection</code>.',
            }),
        ),
        SortBy: z
          .intersection(
            LabelDetectionSortBySchema,
            z
              .any()
              .meta({
                description:
                  'Sort to use for elements in the <code>Labels</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time labels are detected. Use <code>NAME</code> to alphabetically group elements for a label together. Within each label group, the array element are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
              }),
          )
          .exactOptional(),
        AggregateBy: z
          .intersection(
            LabelDetectionAggregateBySchema,
            z
              .any()
              .meta({
                description:
                  'Defines how to aggregate the returned results. Results can be aggregated by timestamps or segments.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetLabelDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
