import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ContentModerationAggregateBySchema,
  ContentModerationSortBySchema,
  GetContentModerationResponseSchema,
  JobIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetContentModerationRouter = t.router({
  postXAmzTargetRekognitionServiceGetContentModeration: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        JobId: v.intersect([
          JobIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the inappropriate, unwanted, or offensive content moderation job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetContentModeration</code>.',
            ),
          ),
        ]),
        SortBy: v.optional(
          v.intersect([
            ContentModerationSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'Sort to use for elements in the <code>ModerationLabelDetections</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time labels are detected. Use <code>NAME</code> to alphabetically group elements for a label together. Within each label group, the array element are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
              ),
            ),
          ]),
        ),
        AggregateBy: v.optional(
          v.intersect([
            ContentModerationAggregateBySchema,
            v.pipe(
              v.any(),
              v.description(
                'Defines how to aggregate results of the StartContentModeration request. Default aggregation option is TIMESTAMPS. SEGMENTS mode aggregates moderation labels over time.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetContentModerationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
