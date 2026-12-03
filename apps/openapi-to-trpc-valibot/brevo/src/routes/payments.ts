import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CartSchema, ConfigurationSchema, NotificationSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  postPaymentsRequests: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsRequestsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentsRequestsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
