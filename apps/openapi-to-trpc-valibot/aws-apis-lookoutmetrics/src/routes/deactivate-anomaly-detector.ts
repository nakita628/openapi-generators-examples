import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeactivateAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const DeactivateAnomalyDetectorRouter = t.router({
  postDeactivateAnomalyDetector: t.procedure
    .input(
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
      }),
    )
    .output(DeactivateAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
