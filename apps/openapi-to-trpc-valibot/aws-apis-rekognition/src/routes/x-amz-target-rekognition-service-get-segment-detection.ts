import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSegmentDetectionResponseSchema, JobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetSegmentDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceGetSegmentDetection: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        JobId: v.intersect([
          JobIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Job identifier for the text detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartSegmentDetection</code>.',
            ),
          ),
        ]),
      }),
    )
    .output(GetSegmentDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
