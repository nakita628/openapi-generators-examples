import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CashInResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  putBetIdCashin: t.procedure
    .input(v.object({ betId: v.string(), cashInValue: v.number(), cashinBetDelayId: v.string() }))
    .output(CashInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
