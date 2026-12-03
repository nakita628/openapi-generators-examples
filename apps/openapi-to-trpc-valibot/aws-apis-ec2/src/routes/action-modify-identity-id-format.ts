import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyIdentityIdFormatRouter = t.router({
  getActionModifyIdentityIdFormat: t.procedure
    .input(
      v.object({
        PrincipalArn: v.string(),
        Resource: v.string(),
        UseLongIds: v.boolean(),
        Action: v.literal('ModifyIdentityIdFormat'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIdentityIdFormat: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyIdentityIdFormat'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
