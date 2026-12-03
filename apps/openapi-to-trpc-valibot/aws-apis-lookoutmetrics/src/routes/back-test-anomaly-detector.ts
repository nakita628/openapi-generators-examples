import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BackTestAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const BackTestAnomalyDetectorRouter = t.router({
  postBackTestAnomalyDetector: t.procedure
    .input(
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
      }),
    )
    .output(BackTestAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
