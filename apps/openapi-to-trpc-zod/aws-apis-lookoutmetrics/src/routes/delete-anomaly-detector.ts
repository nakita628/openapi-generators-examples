import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteAnomalyDetectorRouter = t.router({
  postDeleteAnomalyDetector: t.procedure
    .input(
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the detector to delete.' }),
      }),
    )
    .output(DeleteAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
