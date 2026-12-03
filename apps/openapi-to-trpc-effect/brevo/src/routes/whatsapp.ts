import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const whatsappRouter = t.router({
  postWhatsappSendMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            contactNumbers: Schema.Array(
              Schema.String.annotate({
                description: 'WhatsApp Number with country code. Example, 85264318721',
                jsonSchemaExamples: [919876543210],
              }),
            ).annotate({ description: 'List of phone numbers of the contacts' }),
            params: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
                jsonSchemaExamples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
              }),
            ),
            senderNumber: Schema.String.annotate({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              jsonSchemaExamples: [919876543210],
            }),
            templateId: Schema.Number.check(Schema.isInt()).annotate({
              description: 'ID of the template to send',
              jsonSchemaExamples: [123],
            }),
          }),
          Schema.Struct({
            contactNumbers: Schema.Array(
              Schema.String.annotate({
                description: 'WhatsApp Number with country code. Example, 85264318721',
                jsonSchemaExamples: [919876543210],
              }),
            ).annotate({ description: 'List of phone numbers of the contacts' }),
            senderNumber: Schema.String.annotate({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              jsonSchemaExamples: [919876543210],
            }),
            text: Schema.String.annotate({
              description:
                'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
              jsonSchemaExamples: ['Hi! There i am a message'],
            }),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.check(Schema.isUUID(4)).annotate({
            description: 'messageId of sent message',
            jsonSchemaExamples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhatsappStatisticsEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(10000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(2500n))),
          offset: Schema.Union([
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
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
              ),
          ),
          contactNumber: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(
            Schema.Literals([
              'sent',
              'delivered',
              'read',
              'error',
              'unsubscribe',
              'reply',
              'soft-bounce',
            ]),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          events: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Text of the reply (will be there only in case of `reply` event with text)',
                    jsonSchemaExamples: ['Hi! I am a reply'],
                  }),
                ),
                contactNumber: Schema.String.annotate({
                  description: 'WhatsApp Number with country code. Example, 85264318721',
                  jsonSchemaExamples: [919876543210],
                }),
                date: Schema.String.annotate({
                  description: 'UTC date-time on which the event has been generated',
                  jsonSchemaExamples: ['2017-03-12T12:30:00Z'],
                }),
                event: Schema.Literals([
                  'sent',
                  'delivered',
                  'read',
                  'error',
                  'unsubscribe',
                  'reply',
                  'soft-bounce',
                ]).annotate({
                  description: 'Event which occurred',
                  jsonSchemaExamples: ['delivered'],
                }),
                mediaUrl: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description:
                      'Url of the media reply (will be there only in case of `reply` event with media)',
                    jsonSchemaExamples: ['https://example.com/media.png'],
                  }),
                ),
                messageId: Schema.String.annotate({
                  description: 'Message ID which generated the event',
                  jsonSchemaExamples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                }),
                reason: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
                    jsonSchemaExamples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                  }),
                ),
                senderNumber: Schema.String.annotate({
                  description: 'WhatsApp Number with country code. Example, 85264318721',
                  jsonSchemaExamples: [919876543210],
                }),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
