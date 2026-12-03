import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_customer_id?': type('string'),
      'invoice_id?': type('string.uuid'),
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
  .input(type({ lago_id: type('string.uuid') }))
  .output(PaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
