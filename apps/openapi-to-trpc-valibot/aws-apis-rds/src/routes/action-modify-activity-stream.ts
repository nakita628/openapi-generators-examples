import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyActivityStreamRouter = t.router({
  getActionModifyActivityStream: t.procedure
    .input(
      v.object({
        ResourceArn: v.optional(v.string()),
        AuditPolicyState: v.optional(v.picklist(['locked', 'unlocked'])),
        Action: v.literal('ModifyActivityStream'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyActivityStream: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyActivityStream'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
