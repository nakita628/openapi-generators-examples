import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { CartSchema, ConfigurationSchema, NotificationSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  postPaymentsRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cart: CartSchema,
          configuration: Schema.optionalKey(ConfigurationSchema),
          contactId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Brevo ID of the contact requested to pay.\n',
              jsonSchemaExamples: [43],
            }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of payment request.\n',
              jsonSchemaExamples: ['Shipping Cost for sending bottles to NYC'],
            }),
          ),
          notification: Schema.optionalKey(NotificationSchema),
          reference: Schema.String.annotate({
            description: 'Reference of the payment request, it will appear on the payment page.\n',
            jsonSchemaExamples: ['Invoice #INV0001'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'ID of the object created', jsonSchemaExamples: [122] }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL of the payment request created',
              jsonSchemaExamples: ['https://pay.brevo.com/payment/6d4ec0b2b48ef803df4103ve'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsRequestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cart: CartSchema,
          configuration: Schema.optionalKey(ConfigurationSchema),
          contactId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Brevo ID of the contact requested to pay.\n',
                jsonSchemaExamples: [43],
              }),
          ),
          notification: NotificationSchema,
          numberOfRemindersSent: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'number of reminders sent.\n', jsonSchemaExamples: [5] }),
          ),
          reference: Schema.String.annotate({
            description: 'Reference of the payment request, it will appear on the payment page.\n',
            jsonSchemaExamples: ['Invoice #INV0001\n'],
          }),
          status: Schema.Literals(['created', 'sent', 'reminderSent', 'paid']).annotate({
            description: 'Status of the payment request.',
            jsonSchemaExamples: ['paid'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentsRequestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
