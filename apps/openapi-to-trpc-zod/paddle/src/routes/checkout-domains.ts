import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        domain: z.string().exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z.array(CheckoutDomainApprovalStatusQuerySchema).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(CheckoutDomainSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCheckoutDomainsDomainId: t.procedure
    .input(z.object({ domain_id: z.string() }))
    .output(z.object({ data: CheckoutDomainSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCheckoutDomainsDomainId: t.procedure
    .input(z.object({ domain_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCheckoutDomainsDomainIdVerifyPaymentMethod: t.procedure
    .input(z.object({ domain_id: z.string(), payment_method: CheckoutDomainPaymentMethodSchema }))
    .output(z.object({ data: CheckoutDomainSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
