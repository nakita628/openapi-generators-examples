import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FaceSearchSortBySchema, GetFaceSearchResponseSchema, JobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetFaceSearchRouter = t.router({
  postXAmzTargetRekognitionServiceGetFaceSearch: t.procedure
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
                'The job identifer for the search request. You get the job identifier from an initial call to <code>StartFaceSearch</code>.',
            }),
        ),
        SortBy: z
          .intersection(
            FaceSearchSortBySchema,
            z
              .any()
              .meta({
                description:
                  'Sort to use for grouping faces in the response. Use <code>TIMESTAMP</code> to group faces by the time that they are recognized. Use <code>INDEX</code> to sort by recognized faces. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetFaceSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
