import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OBReadTransaction6Schema } from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      z.object({
        fromBookingDateTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00'] })
          .exactOptional(),
        toBookingDateTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59'] })
          .exactOptional(),
      }),
    )
    .output(OBReadTransaction6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
