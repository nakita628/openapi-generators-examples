import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'billing_address?': type({}),
      'cardholder_name?': type('string'),
      'default?': type('boolean'),
      'expiration_month?': type('string'),
      'expiration_year?': type('number.integer'),
      'name?': type('string'),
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
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
