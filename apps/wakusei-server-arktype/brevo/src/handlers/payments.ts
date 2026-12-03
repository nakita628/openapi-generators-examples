import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      cart: CartSchema,
      'configuration?': ConfigurationSchema,
      contactId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Brevo ID of the contact requested to pay.\n'),
      'description?': type('string').describe('Description of payment request.\n'),
      'notification?': NotificationSchema,
      reference: type('string').describe(
        'Reference of the payment request, it will appear on the payment page.\n',
      ),
    }),
  )
  .output(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
      'url?': type('string').describe('URL of the payment request created'),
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
  .input(type({ id: type('string') }))
  .output(
    type({
      cart: CartSchema,
      'configuration?': ConfigurationSchema,
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Brevo ID of the contact requested to pay.\n'),
      notification: NotificationSchema,
      'numberOfRemindersSent?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('number of reminders sent.\n'),
      reference: type('string').describe(
        'Reference of the payment request, it will appear on the payment page.\n',
      ),
      status: type("'created' | 'sent' | 'reminderSent' | 'paid'").describe(
        'Status of the payment request.',
      ),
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
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
