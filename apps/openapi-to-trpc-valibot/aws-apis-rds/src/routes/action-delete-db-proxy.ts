import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBProxyRouter = t.router({
  getActionDeleteDBProxy: t.procedure
    .input(
      v.object({
        DBProxyName: v.string(),
        Action: v.literal('DeleteDBProxy'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBProxy: t.procedure
    .input(v.object({ Action: v.literal('DeleteDBProxy'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
