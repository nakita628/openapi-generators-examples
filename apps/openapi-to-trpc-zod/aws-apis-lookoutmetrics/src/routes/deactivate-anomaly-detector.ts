import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeactivateAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const DeactivateAnomalyDetectorRouter = t.router({
  postDeactivateAnomalyDetector: t.procedure
    .input(
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
      }),
    )
    .output(DeactivateAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
