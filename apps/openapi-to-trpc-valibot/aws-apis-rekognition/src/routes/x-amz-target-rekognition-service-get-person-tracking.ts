import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetPersonTrackingResponseSchema,
  JobIdSchema,
  PersonTrackingSortBySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetPersonTrackingRouter = t.router({
  postXAmzTargetRekognitionServiceGetPersonTracking: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        JobId: v.intersect([
          JobIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for a job that tracks persons in a video. You get the <code>JobId</code> from a call to <code>StartPersonTracking</code>. ',
            ),
          ),
        ]),
        SortBy: v.optional(
          v.intersect([
            PersonTrackingSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'Sort to use for elements in the <code>Persons</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time persons are detected. Use <code>INDEX</code> to sort by the tracked persons. If you sort by <code>INDEX</code>, the array elements for each person are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetPersonTrackingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
