import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAnomalyGroupSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyGroupSummariesRouter = t.router({
  postListAnomalyGroupSummaries: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
        SensitivityThreshold: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('The minimum severity score for inclusion in the output.'),
        ),
      }),
    )
    .output(ListAnomalyGroupSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
