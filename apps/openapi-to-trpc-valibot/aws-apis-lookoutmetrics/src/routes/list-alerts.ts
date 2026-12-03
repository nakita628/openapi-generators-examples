import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAlertsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAlertsRouter = t.router({
  postListAlerts: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          AnomalyDetectorArn: v.pipe(
            v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
            v.description("The ARN of the alert's detector."),
          ),
        }),
      ),
    )
    .output(ListAlertsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
