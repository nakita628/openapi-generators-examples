import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PaymentsProgramOnboardingResponseSchema,
  PaymentsProgramResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentsProgramRouter = t.router({
  getPaymentsProgramMarketplaceIdPaymentsProgramType: t.procedure
    .input(v.object({ marketplace_id: v.string(), payments_program_type: v.string() }))
    .output(PaymentsProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding: t.procedure
    .input(v.object({ marketplace_id: v.string(), payments_program_type: v.string() }))
    .output(PaymentsProgramOnboardingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
