import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))),
      external_customer_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })),
      ),
      payment_status: v.optional(
        v.pipe(
          v.picklist(['pending', 'failed', 'succeeded']),
          v.metadata({ examples: ['pending'] }),
        ),
      ),
      'billing_entity_codes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
        ),
      ),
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
  .input(
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }),
      ),
    }),
  )
  .output(PaymentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
