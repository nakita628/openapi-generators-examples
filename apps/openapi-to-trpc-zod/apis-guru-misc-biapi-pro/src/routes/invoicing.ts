import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const invoicingRouter = t.router({
  getInvoicing: t.procedure
    .input(
      z.object({
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        users_synced: z.string().exactOptional(),
        users_bank: z.string().exactOptional(),
        users_bill: z.string().exactOptional(),
        accounts_synced: z.string().exactOptional(),
        subscriptions_synced: z.string().exactOptional(),
        connections_synced: z.string().exactOptional(),
        connections_account: z.string().exactOptional(),
        transfers_synced: z.string().exactOptional(),
        payments_synced: z.string().exactOptional(),
        all: z.string().exactOptional(),
        detail: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
