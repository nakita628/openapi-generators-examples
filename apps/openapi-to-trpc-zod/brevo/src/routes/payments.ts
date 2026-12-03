import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CartSchema, ConfigurationSchema, NotificationSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  postPaymentsRequests: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsRequestsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentsRequestsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
