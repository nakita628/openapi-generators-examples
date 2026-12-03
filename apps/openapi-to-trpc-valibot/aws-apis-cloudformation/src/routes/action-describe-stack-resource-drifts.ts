import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StackResourceDriftStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeStackResourceDriftsRouter = t.router({
  getActionDescribeStackResourceDrifts: t.procedure
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        StackResourceDriftStatusFilters: v.optional(
          v.pipe(v.array(StackResourceDriftStatusSchema), v.minLength(1), v.maxLength(4)),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        Action: v.literal('DescribeStackResourceDrifts'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackResourceDrifts: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeStackResourceDrifts'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
