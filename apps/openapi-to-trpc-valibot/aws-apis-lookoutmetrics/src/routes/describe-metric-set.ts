import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeMetricSetResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeMetricSetRouter = t.router({
  postDescribeMetricSet: t.procedure
    .input(
      v.object({
        MetricSetArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the dataset.'),
        ),
      }),
    )
    .output(DescribeMetricSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
