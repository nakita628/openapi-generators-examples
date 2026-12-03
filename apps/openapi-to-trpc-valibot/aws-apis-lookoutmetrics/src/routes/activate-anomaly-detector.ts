import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActivateAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const ActivateAnomalyDetectorRouter = t.router({
  postActivateAnomalyDetector: t.procedure
    .input(
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the anomaly detector.'),
        ),
      }),
    )
    .output(ActivateAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
