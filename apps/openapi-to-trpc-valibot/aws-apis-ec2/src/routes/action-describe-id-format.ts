import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeIdFormatRouter = t.router({
  getActionDescribeIdFormat: t.procedure
    .input(
      v.object({
        Resource: v.optional(v.string()),
        Action: v.literal('DescribeIdFormat'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIdFormat: t.procedure
    .input(v.object({ Action: v.literal('DescribeIdFormat'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
