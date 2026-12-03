import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ActionSchema,
  BillingSchema,
  InvoiceSchema,
  SubscriptionSchema,
  TargetIdsSchema,
} from '../components'

const t = initTRPC.create()

export const billingRouter = t.router({
  getBilling: t.procedure.output(Schema.toStandardSchemaV1(BillingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBilling: t.procedure
    .input(Schema.toStandardSchemaV1(BillingSchema))
    .output(Schema.toStandardSchemaV1(BillingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBilling: t.procedure
    .input(Schema.toStandardSchemaV1(BillingSchema))
    .output(Schema.toStandardSchemaV1(BillingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingActions: t.procedure
    .input(Schema.toStandardSchemaV1(TargetIdsSchema))
    .output(Schema.toStandardSchemaV1(ActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionSchema))
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingSubscribe: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionSchema))
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
