import { os } from '@orpc/server'
import * as z from 'zod'
import { CartSchema, ConfigurationSchema, NotificationSchema } from '../components'

export const postPaymentsRequests = os
  .route({
    method: 'POST',
    path: '/payments/requests',
    tags: ['Payments'],
    summary: 'Create a payment request',
    description:
      'Create a new payment request for a Brevo contact. The request requires a reference (displayed on the payment page), a contact ID, and a cart with currency and amount in cents. You can optionally configure a custom success redirect URL and enable email notifications with reminders. Returns the payment request ID and its public payment URL. A `403` error is returned if Brevo Payments is not activated or the account is not validated.',
    successStatus: 201,
    successDescription: 'Payment request created.',
  })
  .input(
    z.object({
      cart: CartSchema,
      configuration: ConfigurationSchema.exactOptional(),
      contactId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Brevo ID of the contact requested to pay.\n', examples: [43] }),
      description: z
        .string()
        .meta({
          description: 'Description of payment request.\n',
          examples: ['Shipping Cost for sending bottles to NYC'],
        })
        .exactOptional(),
      notification: NotificationSchema.exactOptional(),
      reference: z
        .string()
        .meta({
          description: 'Reference of the payment request, it will appear on the payment page.\n',
          examples: ['Invoice #INV0001'],
        }),
    }),
  )
  .output(
    z.object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the object created', examples: [122] }),
      url: z
        .string()
        .meta({
          description: 'URL of the payment request created',
          examples: ['https://pay.brevo.com/payment/6d4ec0b2b48ef803df4103ve'],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsRequestsId = os
  .route({
    method: 'GET',
    path: '/payments/requests/{id}',
    tags: ['Payments'],
    summary: 'Get payment request details',
    description:
      'Retrieve the details of a specific payment request by its ID. The response includes the reference, status (created, sent, reminderSent, or paid), cart details, notification configuration, contact ID, and the number of reminders sent. Returns a `404` error if no payment request matches the provided ID.',
    successDescription: 'Payment request details',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      cart: CartSchema,
      configuration: ConfigurationSchema.exactOptional(),
      contactId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Brevo ID of the contact requested to pay.\n', examples: [43] })
        .exactOptional(),
      notification: NotificationSchema,
      numberOfRemindersSent: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'number of reminders sent.\n', examples: [5] })
        .exactOptional(),
      reference: z
        .string()
        .meta({
          description: 'Reference of the payment request, it will appear on the payment page.\n',
          examples: ['Invoice #INV0001\n'],
        }),
      status: z
        .enum(['created', 'sent', 'reminderSent', 'paid'])
        .meta({ description: 'Status of the payment request.', examples: ['paid'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePaymentsRequestsId = os
  .route({
    method: 'DELETE',
    path: '/payments/requests/{id}',
    tags: ['Payments'],
    summary: 'Delete a payment request.',
    description:
      'Delete a payment request by its UUID. Once deleted, the payment request can no longer be accessed or paid. Returns a `404` error if no payment request matches the provided ID, and a `403` error if Brevo Payments is not activated or the account is not validated.',
    successStatus: 204,
    successDescription: 'Payment request deleted successfully.',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
