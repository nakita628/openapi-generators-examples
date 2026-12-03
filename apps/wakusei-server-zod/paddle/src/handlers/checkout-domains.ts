import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CheckoutDomainApprovalStatusQuerySchema,
  CheckoutDomainPaymentMethodSchema,
  CheckoutDomainSchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../components'

export const getCheckoutDomains = os
  .route({
    method: 'GET',
    path: '/checkout-domains',
    tags: ['Checkout domains'],
    summary: 'List checkout domains',
    description:
      'Returns a paginated list of checkout domains submitted for your account. Use the query parameters to page through results.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      domain: z.string().exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CheckoutDomainApprovalStatusQuerySchema),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(CheckoutDomainSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCheckoutDomainsDomainId = os
  .route({
    method: 'GET',
    path: '/checkout-domains/{domain_id}',
    tags: ['Checkout domains'],
    summary: 'Get a checkout domain',
    description:
      "Returns a checkout domain using its ID. The response includes the domain's approval status and payment method verification details.",
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ domain_id: z.string() }))
  .output(z.object({ data: CheckoutDomainSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCheckoutDomainsDomainId = os
  .route({
    method: 'DELETE',
    path: '/checkout-domains/{domain_id}',
    tags: ['Checkout domains'],
    summary: 'Delete a checkout domain',
    description:
      'Deletes a checkout domain using its ID.\n\nDeleted checkout domains are no longer able to be used to load checkouts for your account.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(z.object({ domain_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCheckoutDomainsDomainIdVerifyPaymentMethod = os
  .route({
    method: 'POST',
    path: '/checkout-domains/{domain_id}/verify-payment-method',
    tags: ['Checkout domains'],
    summary: 'Verify a payment method for a checkout domain',
    description:
      'Triggers payment method verification for a checkout domain. Currently supports Apple Pay only.\n\nBefore verifying, the checkout domain must be in `approved` status and the domain association file must be correctly hosted.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ domain_id: z.string(), payment_method: CheckoutDomainPaymentMethodSchema }))
  .output(z.object({ data: CheckoutDomainSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
