import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActivateAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const ActivateAnomalyDetectorRouter = t.router({
  postActivateAnomalyDetector: t.procedure
    .input(
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the anomaly detector.' }),
      }),
    )
    .output(ActivateAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
