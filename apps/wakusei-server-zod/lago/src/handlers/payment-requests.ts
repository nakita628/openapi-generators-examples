import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      currency: z
        .string()
        .meta({ examples: ['EUR'] })
        .exactOptional(),
      external_customer_id: z
        .string()
        .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
        .exactOptional(),
      payment_status: z
        .enum(['pending', 'failed', 'succeeded'])
        .meta({ examples: ['pending'] })
        .exactOptional(),
      'billing_entity_codes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
        .exactOptional(),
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
    z.object({ lago_id: z.uuid().meta({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }) }),
  )
  .output(PaymentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
