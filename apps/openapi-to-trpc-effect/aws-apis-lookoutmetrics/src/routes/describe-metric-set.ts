import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeMetricSetResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeMetricSetRouter = t.router({
  postDescribeMetricSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MetricSetArn: Schema.String.check(
            Schema.isPattern(/arn:([a-z\d-]+):.*:.*:.*:.+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ARN of the dataset.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeMetricSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
