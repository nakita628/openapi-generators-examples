import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreditCardSchema,
  OperationStatusSchema,
  PaymentInfoSchema,
  UpdatePaymentInfoSchema,
} from '../components'

export const getPayment = os
  .route({
    method: 'GET',
    path: '/payment',
    tags: ['User'],
    summary: 'View your payment and billing info',
    description:
      'Returns billing and saved credit card information for user, and their corporate account if present & allowed.',
    successDescription:
      'Returns billing and saved card information for user, and their corporate if present.',
  })
  .output(PaymentInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayment = os
  .route({
    method: 'POST',
    path: '/payment',
    tags: ['User'],
    summary: 'Update payment info',
    description: 'Update your billing and saved credit card information',
    successDescription: 'Successful operation',
  })
  .input(UpdatePaymentInfoSchema)
  .output(PaymentInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentResetCorporatePaymentCode = os
  .route({
    method: 'POST',
    path: '/payment/reset-corporate-payment-code',
    tags: ['Payment'],
    summary: 'Reset payment code',
    description:
      "Reset your corporate account's payment code to bypass credit card payment. This will invalidate your current payment code and your users should be aware of this change while ordering translations.",
    successDescription: 'Credit card content',
  })
  .output(CreditCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentToggleCorporateAutoCharge = os
  .route({
    method: 'POST',
    path: '/payment/toggle-corporate-auto-charge',
    tags: ['Payment'],
    summary: 'Manage automatic charges on your credit card',
    description: 'Toggle (enable/disable) automatic charges on the credit card on file.',
    successDescription: 'Successful operation',
  })
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentCardId = os
  .route({
    method: 'GET',
    path: '/payment/{cardId}',
    tags: ['Payment'],
    summary: 'View saved credit card',
    successDescription: 'Credit card content',
  })
  .input(
    type({
      cardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(CreditCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePaymentCardIdDelete = os
  .route({
    method: 'DELETE',
    path: '/payment/{cardId}/delete',
    tags: ['Payment'],
    summary: 'Delete credit card',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      cardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentCardIdResetPaymentCode = os
  .route({
    method: 'POST',
    path: '/payment/{cardId}/reset-payment-code',
    tags: ['Payment'],
    summary: 'Reset credit card payment code',
    description:
      'Reset the payment code used to bypass credit card payment. This will invalidate your current payment code and your users should be aware of this change while ordering translations.',
    successDescription: 'Credit card content',
  })
  .input(
    type({
      cardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(CreditCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
