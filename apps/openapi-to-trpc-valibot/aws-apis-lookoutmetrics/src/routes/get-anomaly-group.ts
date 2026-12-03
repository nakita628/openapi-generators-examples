import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetAnomalyGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const GetAnomalyGroupRouter = t.router({
  postGetAnomalyGroup: t.procedure
    .input(
      v.object({
        AnomalyGroupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
            v.maxCodePoints(63),
          ),
          v.description('The ID of the anomaly group.'),
        ),
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
      }),
    )
    .output(GetAnomalyGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
