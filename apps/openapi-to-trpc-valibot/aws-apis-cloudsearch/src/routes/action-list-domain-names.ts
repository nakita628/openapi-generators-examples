import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListDomainNamesRouter = t.router({
  getActionListDomainNames: t.procedure
    .input(v.object({ Action: v.literal('ListDomainNames'), Version: v.literal('2013-01-01') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListDomainNames: t.procedure
    .input(v.object({ Action: v.literal('ListDomainNames'), Version: v.literal('2013-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
