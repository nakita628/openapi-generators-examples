import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetFaceDetectionResponseSchema, JobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetFaceDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceGetFaceDetection: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        JobId: v.intersect([
          JobIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Unique identifier for the face detection job. The <code>JobId</code> is returned from <code>StartFaceDetection</code>.',
            ),
          ),
        ]),
      }),
    )
    .output(GetFaceDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
