import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListMetricAttributionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListMetricAttributionsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListMetricAttributions: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          datasetGroupArn: v.intersect([
            ArnSchema,
            v.pipe(
              v.any(),
              v.description("The metric attributions' dataset group Amazon Resource Name (ARN)."),
            ),
          ]),
        }),
      ),
    )
    .output(ListMetricAttributionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
