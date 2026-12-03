import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CashInResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  putBetIdCashin: t.procedure
    .input(z.object({ betId: z.string(), cashInValue: z.number(), cashinBetDelayId: z.string() }))
    .output(CashInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
