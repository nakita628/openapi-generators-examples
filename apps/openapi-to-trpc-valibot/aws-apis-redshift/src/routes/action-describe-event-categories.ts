import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeEventCategoriesRouter = t.router({
  getActionDescribeEventCategories: t.procedure
    .input(
      v.object({
        SourceType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('DescribeEventCategories'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEventCategories: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeEventCategories'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
