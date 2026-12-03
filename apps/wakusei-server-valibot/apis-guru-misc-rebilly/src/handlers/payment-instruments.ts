import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      filter: v.optional(v.string()),
      sort: v.optional(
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
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      q: v.optional(v.string()),
      expand: v.optional(v.string()),
    }),
  )
  .output(v.array(PaymentInstrument2Schema))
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
    v.union([
      PaymentInstrumentCreateTokenSchema,
      PaymentCardCreatePlainSchema,
      BankAccountCreatePlainSchema,
      PayPalAccountSchema,
    ]),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(PaymentInstrument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
