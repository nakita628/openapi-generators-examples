import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OBReadTransaction6Schema } from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      z.object({
        fromBookingDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        toBookingDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(OBReadTransaction6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
