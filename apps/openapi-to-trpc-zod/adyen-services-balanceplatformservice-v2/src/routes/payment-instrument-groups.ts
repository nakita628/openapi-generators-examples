import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaymentInstrumentGroupInfoSchema,
  PaymentInstrumentGroupSchema,
  TransactionRulesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentInstrumentGroupsRouter = t.router({
  postPaymentInstrumentGroups: t.procedure
    .input(PaymentInstrumentGroupInfoSchema)
    .output(PaymentInstrumentGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentInstrumentGroupsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PaymentInstrumentGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentInstrumentGroupsIdTransactionRules: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TransactionRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
