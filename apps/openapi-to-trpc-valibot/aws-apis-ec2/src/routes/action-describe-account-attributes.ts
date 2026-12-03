import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountAttributeNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAccountAttributesRouter = t.router({
  getActionDescribeAccountAttributes: t.procedure
    .input(
      v.object({
        AttributeName: v.optional(v.array(v.intersect([AccountAttributeNameSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeAccountAttributes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAccountAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeAccountAttributes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
