import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetFaceDetectionResponseSchema, JobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetFaceDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceGetFaceDetection: t.procedure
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
                'Unique identifier for the face detection job. The <code>JobId</code> is returned from <code>StartFaceDetection</code>.',
            }),
        ),
      }),
    )
    .output(GetFaceDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
