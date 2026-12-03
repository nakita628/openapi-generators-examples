import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PaymentsProgramOnboardingResponseSchema,
  PaymentsProgramResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentsProgramRouter = t.router({
  getPaymentsProgramMarketplaceIdPaymentsProgramType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ marketplace_id: Schema.String, payments_program_type: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentsProgramResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ marketplace_id: Schema.String, payments_program_type: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentsProgramOnboardingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
