import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListMetricSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListMetricSetsRouter = t.router({
  postListMetricSets: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          AnomalyDetectorArn: v.pipe(
            v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
            v.description('The ARN of the anomaly detector containing the metrics sets to list.'),
          ),
        }),
      ),
    )
    .output(ListMetricSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
