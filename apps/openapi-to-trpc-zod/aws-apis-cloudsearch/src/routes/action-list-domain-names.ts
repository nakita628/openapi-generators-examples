import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListDomainNamesRouter = t.router({
  getActionListDomainNames: t.procedure
    .input(z.object({ Action: z.literal('ListDomainNames'), Version: z.literal('2013-01-01') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListDomainNames: t.procedure
    .input(z.object({ Action: z.literal('ListDomainNames'), Version: z.literal('2013-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
