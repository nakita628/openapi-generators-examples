import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CheckoutDomainApprovalStatusQuerySchema,
  CheckoutDomainPaymentMethodSchema,
  CheckoutDomainSchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const checkoutDomainsRouter = t.router({
  getCheckoutDomains: t.procedure
    .input(
      v.object({
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        domain: v.optional(v.string()),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(v.array(CheckoutDomainApprovalStatusQuerySchema)),
      }),
    )
    .output(v.object({ data: v.array(CheckoutDomainSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCheckoutDomainsDomainId: t.procedure
    .input(v.object({ domain_id: v.string() }))
    .output(v.object({ data: CheckoutDomainSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCheckoutDomainsDomainId: t.procedure
    .input(v.object({ domain_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCheckoutDomainsDomainIdVerifyPaymentMethod: t.procedure
    .input(v.object({ domain_id: v.string(), payment_method: CheckoutDomainPaymentMethodSchema }))
    .output(v.object({ data: CheckoutDomainSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
