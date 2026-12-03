import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StackResourceDriftStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeStackResourceDriftsRouter = t.router({
  getActionDescribeStackResourceDrifts: t.procedure
    .input(
      z.object({
        StackName: z
          .string()
          .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .min(1),
        StackResourceDriftStatusFilters: z
          .array(StackResourceDriftStatusSchema)
          .min(1)
          .max(4)
          .exactOptional(),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        Action: z.literal('DescribeStackResourceDrifts'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackResourceDrifts: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeStackResourceDrifts'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
