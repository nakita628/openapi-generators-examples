import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeStackResourcesRouter = t.router({
  getActionDescribeStackResources: t.procedure
    .input(
      z.object({
        StackName: z.string().exactOptional(),
        LogicalResourceId: z.string().exactOptional(),
        PhysicalResourceId: z.string().exactOptional(),
        Action: z.literal('DescribeStackResources'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackResources: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeStackResources'), Version: z.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
