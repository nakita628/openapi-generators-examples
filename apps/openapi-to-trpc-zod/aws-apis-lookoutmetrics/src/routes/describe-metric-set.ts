import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeMetricSetResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeMetricSetRouter = t.router({
  postDescribeMetricSet: t.procedure
    .input(
      z.object({
        MetricSetArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the dataset.' }),
      }),
    )
    .output(DescribeMetricSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
