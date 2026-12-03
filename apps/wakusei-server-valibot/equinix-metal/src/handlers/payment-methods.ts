import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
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
      billing_address: v.optional(v.object({})),
      cardholder_name: v.optional(v.string()),
      default: v.optional(v.boolean()),
      expiration_month: v.optional(v.string()),
      expiration_year: v.optional(v.pipe(v.number(), v.integer())),
      name: v.optional(v.string()),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
