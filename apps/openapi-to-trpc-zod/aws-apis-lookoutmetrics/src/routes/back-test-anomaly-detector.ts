import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BackTestAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const BackTestAnomalyDetectorRouter = t.router({
  postBackTestAnomalyDetector: t.procedure
    .input(
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
      }),
    )
    .output(BackTestAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
