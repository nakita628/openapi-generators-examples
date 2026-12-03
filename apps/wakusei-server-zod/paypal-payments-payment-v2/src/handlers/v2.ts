import { os } from '@orpc/server'
import * as z from 'zod'
import {
  Authorization2Schema,
  Capture2Schema,
  FindEligibleMethodsRequestSchema,
  FindEligibleMethodsResponseSchema,
  MoneySchema,
  PaymentInstruction2Schema,
  RefundSchema,
} from '../components'

export const getV2PaymentsAuthorizationsAuthorizationId = os
  .route({
    method: 'GET',
    path: '/v2/payments/authorizations/{authorization_id}',
    tags: ['authorizations'],
    summary: 'Show details for authorized payment',
    description: 'Shows details for an authorized payment, by ID.',
    successDescription:
      'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows authorization details.',
  })
  .input(
    z.object({
      authorization_id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(2147483647),
    }),
  )
  .output(Authorization2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PaymentsAuthorizationsAuthorizationIdCapture = os
  .route({
    method: 'POST',
    path: '/v2/payments/authorizations/{authorization_id}/capture',
    tags: ['authorizations'],
    summary: 'Capture authorized payment',
    description: 'Captures an authorized payment, by ID.',
    successDescription:
      'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows captured payment details.',
  })
  .input(
    z.object({
      authorization_id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(2147483647),
    }),
  )
  .output(Capture2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PaymentsAuthorizationsAuthorizationIdReauthorize = os
  .route({
    method: 'POST',
    path: '/v2/payments/authorizations/{authorization_id}/reauthorize',
    tags: ['authorizations'],
    summary: 'Reauthorize authorized payment',
    description:
      'Reauthorizes an authorized PayPal account payment, by ID. To ensure that funds are still available, reauthorize a payment after its initial three-day honor period expires. Within the 29-day authorization period, you can issue multiple re-authorizations after the honor period expires.<br/><br/>If 30 days have transpired since the date of the original authorization, you must create an authorized payment instead of reauthorizing the original authorized payment.<br/><br/>A reauthorized payment itself has a new honor period of three days.<br/><br/>You can reauthorize an authorized payment from 4 to 29 days after the 3-day honor period. The allowed amount depends on context and geography, for example in US it is up to 115% of the original authorized amount, not to exceed an increase of $75 USD.<br/><br/>Supports only the `amount` request parameter.',
    successDescription:
      'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows the reauthorized payment details.',
  })
  .input(
    z.object({
      authorization_id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(2147483647),
      amount: z
        .intersection(
          MoneySchema,
          z.any().meta({ description: 'The amount to reauthorize for an authorized payment.' }),
        )
        .exactOptional(),
    }),
  )
  .output(Authorization2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PaymentsAuthorizationsAuthorizationIdVoid = os
  .route({
    method: 'POST',
    path: '/v2/payments/authorizations/{authorization_id}/void',
    tags: ['authorizations'],
    summary: 'Void authorized payment',
    description:
      'Voids, or cancels, an authorized payment, by ID. You cannot void an authorized payment that has been fully captured.',
    successDescription:
      'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows authorization details. This response is returned when the Prefer header is set to return=representation.',
  })
  .input(
    z.object({
      authorization_id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(2147483647),
    }),
  )
  .output(Authorization2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsCapturesCaptureId = os
  .route({
    method: 'GET',
    path: '/v2/payments/captures/{capture_id}',
    tags: ['captures'],
    summary: 'Show captured payment details',
    description: 'Shows details for a captured payment, by ID.',
    successDescription:
      'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows captured payment details.',
  })
  .input(
    z.object({
      capture_id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(2147483647),
    }),
  )
  .output(Capture2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PaymentsCapturesCaptureIdRefund = os
  .route({
    method: 'POST',
    path: '/v2/payments/captures/{capture_id}/refund',
    tags: ['captures'],
    summary: 'Refund captured payment',
    description:
      'Refunds a captured payment, by ID. For a full refund, include an empty payload in the JSON request body. For a partial refund, include an <code>amount</code> object in the JSON request body.',
    successDescription:
      'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows refund details.',
  })
  .input(
    z.object({
      capture_id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(2147483647),
      amount: z
        .intersection(
          MoneySchema,
          z
            .any()
            .meta({
              description:
                'The amount to refund. To refund a portion of the captured amount, specify an amount. If amount is not specified, an amount equal to <code>captured amount - previous refunds</code> is refunded. The amount must be a positive number and in the same currency as the one in which the payment was captured.',
            }),
        )
        .exactOptional(),
      custom_id: z
        .string()
        .regex(/^.*$/)
        .min(1)
        .max(127)
        .meta({
          description:
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports. The pattern is defined by an external party and supports Unicode.',
        })
        .exactOptional(),
      invoice_id: z
        .string()
        .regex(/^.*$/)
        .min(1)
        .max(127)
        .meta({
          description:
            'The API caller-provided external invoice ID for this order. The pattern is defined by an external party and supports Unicode.',
        })
        .exactOptional(),
      note_to_payer: z
        .string()
        .regex(/^.*$/)
        .min(1)
        .max(255)
        .meta({
          description:
            "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives. The pattern is defined by an external party and supports Unicode.",
        })
        .exactOptional(),
      payment_instruction: z
        .intersection(
          PaymentInstruction2Schema,
          z
            .any()
            .meta({
              description:
                'Any additional refund instructions to be set during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PaymentsFindEligibleMethods = os
  .route({
    method: 'POST',
    path: '/v2/payments/find-eligible-methods',
    tags: ['find-eligible-methods'],
    summary: 'Find a list of eligible payment methods.',
    description: 'Get a list of eligible payment methods based on the input parameters provided.',
    successDescription:
      'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that provides list of eligibile payments.',
  })
  .input(FindEligibleMethodsRequestSchema)
  .output(FindEligibleMethodsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsRefundsRefundId = os
  .route({
    method: 'GET',
    path: '/v2/payments/refunds/{refund_id}',
    tags: ['refunds'],
    summary: 'Show refund details',
    description: 'Shows details for a refund, by ID.',
    successDescription:
      'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows refund details.',
  })
  .input(
    z.object({
      refund_id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(2147483647),
    }),
  )
  .output(RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
