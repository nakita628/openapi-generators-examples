import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetTextDetectionResponseSchema, JobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetTextDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceGetTextDetection: t.procedure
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
                'Job identifier for the text detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartTextDetection</code>.',
            }),
        ),
      }),
    )
    .output(GetTextDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
