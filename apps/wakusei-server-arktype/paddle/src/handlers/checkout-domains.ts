import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'domain?': type('string'),
      'order_by?': type('string'),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CheckoutDomainApprovalStatusQuerySchema).array(),
        ),
      ),
    }),
  )
  .output(type({ data: type(CheckoutDomainSchema).array(), meta: PaginatedMetaSchema }))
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
  .input(type({ domain_id: type('string') }))
  .output(type({ data: CheckoutDomainSchema, meta: MetaSchema }))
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
  .input(type({ domain_id: type('string') }))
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
  .input(type({ domain_id: type('string'), payment_method: CheckoutDomainPaymentMethodSchema }))
  .output(type({ data: CheckoutDomainSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
