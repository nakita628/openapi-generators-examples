import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LinkedTransactionSchema, LinkedTransactionsSchema } from '../components'

const t = initTRPC.create()

export const LinkedTransactionsRouter = t.router({
  getLinkedTransactions: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        LinkedTransactionID: z.uuid().exactOptional(),
        SourceTransactionID: z.uuid().exactOptional(),
        ContactID: z.uuid().exactOptional(),
        Status: z.string().exactOptional(),
        TargetTransactionID: z.uuid().exactOptional(),
      }),
    )
    .output(LinkedTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinkedTransactions: t.procedure
    .input(LinkedTransactionSchema)
    .output(LinkedTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinkedTransactionsLinkedTransactionID: t.procedure
    .input(z.object({ LinkedTransactionID: z.uuid() }))
    .output(LinkedTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinkedTransactionsLinkedTransactionID: t.procedure
    .input(
      z.object({
        LinkedTransactionID: z.uuid(),
        LinkedTransactions: z.array(LinkedTransactionSchema).exactOptional(),
      }),
    )
    .output(LinkedTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinkedTransactionsLinkedTransactionID: t.procedure
    .input(z.object({ LinkedTransactionID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
