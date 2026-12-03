import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cart: CartSchema,
      configuration: v.optional(ConfigurationSchema),
      contactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Brevo ID of the contact requested to pay.\n'),
        v.metadata({ examples: [43] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of payment request.\n'),
          v.metadata({ examples: ['Shipping Cost for sending bottles to NYC'] }),
        ),
      ),
      notification: v.optional(NotificationSchema),
      reference: v.pipe(
        v.string(),
        v.description('Reference of the payment request, it will appear on the payment page.\n'),
        v.metadata({ examples: ['Invoice #INV0001'] }),
      ),
    }),
  )
  .output(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID of the object created'),
        v.metadata({ examples: [122] }),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description('URL of the payment request created'),
          v.metadata({ examples: ['https://pay.brevo.com/payment/6d4ec0b2b48ef803df4103ve'] }),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
  .output(
    v.object({
      cart: CartSchema,
      configuration: v.optional(ConfigurationSchema),
      contactId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Brevo ID of the contact requested to pay.\n'),
          v.metadata({ examples: [43] }),
        ),
      ),
      notification: NotificationSchema,
      numberOfRemindersSent: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('number of reminders sent.\n'),
          v.metadata({ examples: [5] }),
        ),
      ),
      reference: v.pipe(
        v.string(),
        v.description('Reference of the payment request, it will appear on the payment page.\n'),
        v.metadata({ examples: ['Invoice #INV0001\n'] }),
      ),
      status: v.pipe(
        v.picklist(['created', 'sent', 'reminderSent', 'paid']),
        v.description('Status of the payment request.'),
        v.metadata({ examples: ['paid'] }),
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
