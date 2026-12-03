import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const transactionRouter = t.router({
  getTransaction: t.procedure.output(z.array(NetlicensingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTransaction: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTransactionTransactionNumber: t.procedure
    .input(z.object({ transactionNumber: z.string() }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionTransactionNumber: t.procedure
    .input(z.object({ transactionNumber: z.string() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
