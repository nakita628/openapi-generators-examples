import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BankAccountCreatePlainSchema,
  PayPalAccountSchema,
  PaymentCardCreatePlainSchema,
  PaymentInstrument2Schema,
  PaymentInstrumentCreateTokenSchema,
} from '../components'

export const getPaymentInstruments = os
  .route({
    method: 'GET',
    path: '/payment-instruments',
    tags: ['Payment Instruments'],
    summary: 'Retrieve a list of payment instruments',
    description: 'Retrieve a list of payment instruments.\n',
    successDescription: 'A list of payment instruments was retrieved successfully.',
  })
  .input(
    type({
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
      'q?': type('string'),
      'expand?': type('string'),
    }),
  )
  .output(type(PaymentInstrument2Schema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInstruments = os
  .route({
    method: 'POST',
    path: '/payment-instruments',
    tags: ['Payment Instruments'],
    summary: 'Create a Payment Instrument',
    description:
      'Create a payment instrument.\nIf such payment card or bank account payment instrument already exists then updates it instead.\n',
    successStatus: 201,
    successDescription: 'Payment instrument was created.',
  })
  .input(
    type(
      type(type(PaymentInstrumentCreateTokenSchema).or(PaymentCardCreatePlainSchema)).or(
        BankAccountCreatePlainSchema,
      ),
    ).or(PayPalAccountSchema),
  )
  .output(PaymentInstrument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentInstrumentsId = os
  .route({
    method: 'GET',
    path: '/payment-instruments/{id}',
    tags: ['Payment Instruments'],
    summary: 'Retrieve a Payment Instrument',
    description: 'Retrieve a payment instrument by ID.\n',
    successDescription: 'Payment Instrument was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(PaymentInstrument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPaymentInstrumentsId = os
  .route({
    method: 'PATCH',
    path: '/payment-instruments/{id}',
    tags: ['Payment Instruments'],
    summary: "Update a Payment Instrument's values",
    description: "Update allowed payment instrument's values.",
    successDescription: 'Payment instrument was updated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(PaymentInstrument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInstrumentsIdDeactivation = os
  .route({
    method: 'POST',
    path: '/payment-instruments/{id}/deactivation',
    tags: ['Payment Instruments'],
    summary: 'Deactivate a payment instrument',
    description: 'Deactivate a payment instrument.\n',
    successStatus: 201,
    successDescription: 'Payment instrument was deactivated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(PaymentInstrument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
