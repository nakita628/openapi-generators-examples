import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentMethodSchema } from '../components'

export const getPaymentMethodsId = os
  .route({
    method: 'GET',
    path: '/payment-methods/{id}',
    tags: ['PaymentMethods'],
    summary: 'Retrieve a payment method',
    description: 'Returns a payment method',
    successDescription: 'ok',
  })
  .input(
    z.object({
      id: z.uuid(),
      include: z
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
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPaymentMethodsId = os
  .route({
    method: 'PUT',
    path: '/payment-methods/{id}',
    tags: ['PaymentMethods'],
    summary: 'Update the payment method',
    description: 'Updates the payment method.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      id: z.uuid(),
      include: z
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
      billing_address: z.object({}).exactOptional(),
      cardholder_name: z.string().exactOptional(),
      default: z.boolean().exactOptional(),
      expiration_month: z.string().exactOptional(),
      expiration_year: z.int().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePaymentMethodsId = os
  .route({
    method: 'DELETE',
    path: '/payment-methods/{id}',
    tags: ['PaymentMethods'],
    summary: 'Delete the payment method',
    description: 'Deletes the payment method.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
