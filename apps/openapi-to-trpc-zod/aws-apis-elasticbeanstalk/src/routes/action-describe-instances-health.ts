import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstancesHealthAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstancesHealthRouter = t.router({
  getActionDescribeInstancesHealth: t.procedure
    .input(
      z.object({
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        EnvironmentId: z.string().exactOptional(),
        AttributeNames: z.array(InstancesHealthAttributeSchema).exactOptional(),
        NextToken: z.string().min(1).max(100).exactOptional(),
        Action: z.literal('DescribeInstancesHealth'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstancesHealth: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeInstancesHealth'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
