import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PaymentRequestCreateInputSchema,
  PaymentRequestSchema,
  PaymentRequestsPaginatedSchema,
} from '../components'

export const getPaymentRequests = os
  .route({
    method: 'GET',
    path: '/payment_requests',
    tags: ['payment_requests'],
    summary: 'List all payment requests',
    description: 'This endpoint is used to list all existing payment requests.',
    successDescription: 'Payment requests',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': type('string'),
      'external_customer_id?': type('string'),
      'payment_status?': type("'pending' | 'failed' | 'succeeded'"),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(PaymentRequestsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentRequests = os
  .route({
    method: 'POST',
    path: '/payment_requests',
    tags: ['payment_requests'],
    summary: 'Create a payment request',
    description:
      'This endpoint is used to create a payment request to collect the payment of the overdue invoices of a customer.\nThis is a premium feature.',
    successDescription: 'Payment request created',
  })
  .input(PaymentRequestCreateInputSchema)
  .output(PaymentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentRequestsLagoId = os
  .route({
    method: 'GET',
    path: '/payment_requests/{lago_id}',
    tags: ['payment_requests'],
    summary: 'Retrieve a payment request',
    description: 'This endpoint retrieves a specific payment request by its ID.',
    successDescription: 'Payment request details',
  })
  .input(type({ lago_id: type('string.uuid') }))
  .output(PaymentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
