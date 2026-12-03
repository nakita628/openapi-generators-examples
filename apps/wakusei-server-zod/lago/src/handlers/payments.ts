import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentCreateInputSchema, PaymentSchema, PaymentsPaginatedSchema } from '../components'

export const getPayments = os
  .route({
    method: 'GET',
    path: '/payments',
    tags: ['payments'],
    summary: 'List all payments',
    description: 'This endpoint is used to list all payments',
    successDescription: 'Payments',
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
      external_customer_id: z
        .string()
        .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
        .exactOptional(),
      invoice_id: z
        .uuid()
        .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
        .exactOptional(),
    }),
  )
  .output(PaymentsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayments = os
  .route({
    method: 'POST',
    path: '/payments',
    tags: ['payments'],
    summary: 'Create a payment',
    description: 'This endpoint is used to create a manual payment',
    successDescription: 'Payment created',
  })
  .input(PaymentCreateInputSchema)
  .output(PaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsLagoId = os
  .route({
    method: 'GET',
    path: '/payments/{lago_id}',
    tags: ['payments'],
    summary: 'Retrieve a payment',
    description: 'This endpoint retrieves a specific payment by its ID.',
    successDescription: 'Payment details',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }) }),
  )
  .output(PaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
