import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      after: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      domain: v.optional(v.string()),
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CheckoutDomainApprovalStatusQuerySchema),
        ),
      ),
    }),
  )
  .output(v.object({ data: v.array(CheckoutDomainSchema), meta: PaginatedMetaSchema }))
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
  .input(v.object({ domain_id: v.string() }))
  .output(v.object({ data: CheckoutDomainSchema, meta: MetaSchema }))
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
  .input(v.object({ domain_id: v.string() }))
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
  .input(v.object({ domain_id: v.string(), payment_method: CheckoutDomainPaymentMethodSchema }))
  .output(v.object({ data: CheckoutDomainSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
