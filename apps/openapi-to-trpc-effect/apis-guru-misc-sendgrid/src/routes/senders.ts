import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { SenderIDSchema, SenderIdRequestSchema } from '../components'

const t = initTRPC.create()

export const sendersRouter = t.router({
  getSenders: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(SenderIDSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSenders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = SenderIdRequestSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              from: Schema.optionalKey(
                Schema.StructWithRest(Schema.Struct({}), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(Schema.makeFilter((input) => ['email'].every((key) => key in input))),
              ),
              reply_to: Schema.optionalKey(
                Schema.StructWithRest(Schema.Struct({}), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(Schema.makeFilter((input) => ['email'].every((key) => key in input))),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              ['nickname', 'address', 'city', 'country'].every((key) => key in input),
            ),
          )
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          jsonSchemaExamples: [
            {
              address: '123 Elm St.',
              address_2: 'Apt. 456',
              city: 'Denver',
              country: 'United States',
              from: { email: 'from@example.com', name: 'Example INC' },
              nickname: 'My Sender ID',
              reply_to: { email: 'replyto@example.com', name: 'Example INC' },
              state: 'Colorado',
              zip: '80202',
            },
          ],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SenderIDSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersSenderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sender_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(SenderIDSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersSenderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sender_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSendersSenderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sender_id: Schema.Number.check(Schema.isInt()),
          address: Schema.optionalKey(
            Schema.String.annotate({ description: 'The physical address of the sender identity.' }),
          ),
          address_2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Additional sender identity address information.',
            }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({ description: 'The city of the sender identity.' }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'The country of the sender identity.' }),
          ),
          from: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The email address from which your recipient will receive emails.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The name appended to the from email field. Typically your name or company name.',
                }),
              ),
            }),
          ),
          nickname: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A nickname for the sender identity. Not used for sending.',
            }),
          ),
          reply_to: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The email address to which your recipient will reply.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The name appended to the reply to email field. Typically your name or company name.',
                }),
              ),
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: 'The state of the sender identity.' }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: 'The zipcode of the sender identity.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SenderIDSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersSenderIdResendVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sender_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
