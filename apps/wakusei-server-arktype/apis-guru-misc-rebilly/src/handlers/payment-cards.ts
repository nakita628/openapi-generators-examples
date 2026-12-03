import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ContactObjectSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardCreateTokenSchema,
  PaymentCardSchema,
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
} from '../components'

export const getPaymentCards = os
  .route({
    method: 'GET',
    path: '/payment-cards',
    tags: ['Payment Cards'],
    summary: 'Retrieve a list of Payment Cards',
    description: 'Retrieve a list of Payments Cards.\n',
    successDescription: 'A list of Payment Card was retrieved successfully.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'q?': type('string'),
      'expand?': type('string'),
    }),
  )
  .output(type(PaymentCardSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentCards = os
  .route({
    method: 'POST',
    path: '/payment-cards',
    tags: ['Payment Cards'],
    summary: 'Create a Payment Card',
    description: 'Create a Payment Card.\n',
    successDescription: 'Payment Card was updated.',
  })
  .input(type(PaymentCardCreateTokenSchema).or(PaymentCardCreatePlainSchema))
  .output(PaymentCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentCardsId = os
  .route({
    method: 'GET',
    path: '/payment-cards/{id}',
    tags: ['Payment Cards'],
    summary: 'Retrieve a Payment Card',
    description: 'Retrieve a Payment Card with specified identifier string.\n',
    successDescription: 'Payment card was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(PaymentCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPaymentCardsId = os
  .route({
    method: 'PUT',
    path: '/payment-cards/{id}',
    tags: ['Payment Cards'],
    summary: 'Create a payment card with predefined ID',
    successDescription: 'Payment card was updated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(PaymentCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPaymentCardsId = os
  .route({
    method: 'PATCH',
    path: '/payment-cards/{id}',
    tags: ['Payment Cards'],
    summary: "Update a payment card's values",
    description: "Update any of the payment card's values except for the pan.\n",
    successDescription: 'Payment card was updated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'billingAddress?': ContactObjectSchema.describe('The billing address.'),
      'customFields?': ResourceCustomFieldsSchema,
      'cvv?': type('string').describe("Card's cvv (card verification value)."),
      'expMonth?': type('number.integer').describe("Card's expiration month."),
      'expYear?': type('number.integer').describe("Card's expiration year."),
      'stickyGatewayAccountId?': ResourceIdSchema.describe('Sticky gateway account ID.'),
    }),
  )
  .output(PaymentCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentCardsIdDeactivation = os
  .route({
    method: 'POST',
    path: '/payment-cards/{id}/deactivation',
    tags: ['Payment Cards'],
    summary: 'Deactivate a Payment Card',
    description: 'Deactivate a Payment Card.\n',
    successStatus: 201,
    successDescription: 'Payment Card was deactivated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(PaymentCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
