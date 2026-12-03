import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteIdentityRouter = t.router({
  getActionDeleteIdentity: t.procedure
    .input(
      v.object({
        Identity: v.string(),
        Action: v.literal('DeleteIdentity'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIdentity: t.procedure
    .input(v.object({ Action: v.literal('DeleteIdentity'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
