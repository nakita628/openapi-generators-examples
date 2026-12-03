import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeIdentityIdFormatRouter = t.router({
  getActionDescribeIdentityIdFormat: t.procedure
    .input(
      v.object({
        PrincipalArn: v.string(),
        Resource: v.optional(v.string()),
        Action: v.literal('DescribeIdentityIdFormat'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIdentityIdFormat: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeIdentityIdFormat'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
