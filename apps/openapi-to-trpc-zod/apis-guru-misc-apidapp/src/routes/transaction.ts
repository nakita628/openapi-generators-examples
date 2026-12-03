import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const transactionRouter = t.router({
  postTransaction: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsTransaction: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTransactionHash: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(EmptySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransactionHash: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionHashReceipt: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(EmptySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransactionHashReceipt: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
