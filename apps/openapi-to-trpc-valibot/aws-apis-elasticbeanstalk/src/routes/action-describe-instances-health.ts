import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InstancesHealthAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstancesHealthRouter = t.router({
  getActionDescribeInstancesHealth: t.procedure
    .input(
      v.object({
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        EnvironmentId: v.optional(v.string()),
        AttributeNames: v.optional(v.array(InstancesHealthAttributeSchema)),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        Action: v.literal('DescribeInstancesHealth'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstancesHealth: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeInstancesHealth'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
