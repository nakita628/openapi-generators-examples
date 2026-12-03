import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetIdentityDkimEnabledRouter = t.router({
  getActionSetIdentityDkimEnabled: t.procedure
    .input(
      v.object({
        Identity: v.string(),
        DkimEnabled: v.boolean(),
        Action: v.literal('SetIdentityDkimEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityDkimEnabled: t.procedure
    .input(
      v.object({ Action: v.literal('SetIdentityDkimEnabled'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
