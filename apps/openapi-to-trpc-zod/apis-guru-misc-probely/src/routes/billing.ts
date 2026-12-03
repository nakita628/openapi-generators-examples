import { initTRPC, TRPCError } from '@trpc/server'
import {
  ActionSchema,
  BillingSchema,
  InvoiceSchema,
  SubscriptionSchema,
  TargetIdsSchema,
} from '../components'

const t = initTRPC.create()

export const billingRouter = t.router({
  getBilling: t.procedure.output(BillingSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBilling: t.procedure
    .input(BillingSchema)
    .output(BillingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBilling: t.procedure
    .input(BillingSchema)
    .output(BillingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingActions: t.procedure
    .input(TargetIdsSchema)
    .output(ActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingEstimate: t.procedure
    .input(SubscriptionSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingSubscribe: t.procedure
    .input(SubscriptionSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
