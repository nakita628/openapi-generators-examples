import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EnvironmentHealthAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEnvironmentHealthRouter = t.router({
  getActionDescribeEnvironmentHealth: t.procedure
    .input(
      v.object({
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        EnvironmentId: v.optional(v.string()),
        AttributeNames: v.optional(v.array(EnvironmentHealthAttributeSchema)),
        Action: v.literal('DescribeEnvironmentHealth'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironmentHealth: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeEnvironmentHealth'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
