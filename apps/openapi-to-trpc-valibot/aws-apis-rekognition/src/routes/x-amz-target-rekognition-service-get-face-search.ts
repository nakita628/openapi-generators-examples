import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FaceSearchSortBySchema, GetFaceSearchResponseSchema, JobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetFaceSearchRouter = t.router({
  postXAmzTargetRekognitionServiceGetFaceSearch: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        JobId: v.intersect([
          JobIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The job identifer for the search request. You get the job identifier from an initial call to <code>StartFaceSearch</code>.',
            ),
          ),
        ]),
        SortBy: v.optional(
          v.intersect([
            FaceSearchSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'Sort to use for grouping faces in the response. Use <code>TIMESTAMP</code> to group faces by the time that they are recognized. Use <code>INDEX</code> to sort by recognized faces. ',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetFaceSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
