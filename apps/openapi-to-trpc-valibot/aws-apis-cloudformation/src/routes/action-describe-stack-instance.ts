import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeStackInstanceRouter = t.router({
  getActionDescribeStackInstance: t.procedure
    .input(
      v.object({
        StackSetName: v.string(),
        StackInstanceAccount: v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
        StackInstanceRegion: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/)),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DescribeStackInstance'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackInstance: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeStackInstance'), Version: v.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
