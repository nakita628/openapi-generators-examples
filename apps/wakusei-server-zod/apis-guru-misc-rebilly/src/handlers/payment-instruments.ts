import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      filter: z.string().exactOptional(),
      sort: z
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(z.array(PaymentInstrument2Schema))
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
    z.union([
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
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(PaymentInstrument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
