import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetPersonTrackingResponseSchema,
  JobIdSchema,
  PersonTrackingSortBySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetPersonTrackingRouter = t.router({
  postXAmzTargetRekognitionServiceGetPersonTracking: t.procedure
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
                'The identifier for a job that tracks persons in a video. You get the <code>JobId</code> from a call to <code>StartPersonTracking</code>. ',
            }),
        ),
        SortBy: z
          .intersection(
            PersonTrackingSortBySchema,
            z
              .any()
              .meta({
                description:
                  'Sort to use for elements in the <code>Persons</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time persons are detected. Use <code>INDEX</code> to sort by the tracked persons. If you sort by <code>INDEX</code>, the array elements for each person are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetPersonTrackingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
