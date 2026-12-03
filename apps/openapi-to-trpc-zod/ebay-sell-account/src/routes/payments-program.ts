import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaymentsProgramOnboardingResponseSchema,
  PaymentsProgramResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentsProgramRouter = t.router({
  getPaymentsProgramMarketplaceIdPaymentsProgramType: t.procedure
    .input(z.object({ marketplace_id: z.string(), payments_program_type: z.string() }))
    .output(PaymentsProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding: t.procedure
    .input(z.object({ marketplace_id: z.string(), payments_program_type: z.string() }))
    .output(PaymentsProgramOnboardingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
