import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { DeletedObjectSchema, PhoneNumberSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  postPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ description: 'The ID representing the user' }),
          phone_number: Schema.String.annotate({
            description:
              'The new phone number. Must adhere to the E.164 standard for phone number format.',
          }),
          verified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'When created, the phone number will be marked as verified.',
            }),
          ),
          primary: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
            }),
          ),
          reserved_for_second_factor: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhoneNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersPhoneNumberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PhoneNumberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumbersPhoneNumberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersPhoneNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number_id: Schema.String,
          verified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'The phone number will be marked as verified.',
            }),
          ),
          primary: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Set this phone number as the primary phone number for the user.',
            }),
          ),
          reserved_for_second_factor: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhoneNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberIdPrepareVerification: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.optionalKey(
              Schema.String.annotate({ description: 'The type of the verification object.' }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the verification. Pass this to attempt_verification.',
              }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The status of the verification (unverified, verified, expired, or failed).',
              }),
            ),
            strategy: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The verification strategy (email_code or phone_code).',
              }),
            ),
            attempts: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'The number of attempts made against this verification.',
              }),
            ),
            expire_at: Schema.optionalKey(
              Schema.NullOr(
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
              ).annotate({
                description: 'Unix timestamp (milliseconds) at which the code expires.',
              }),
            ),
            channel: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The channel the code was sent over (phone numbers only).',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['object', 'id', 'status', 'strategy', 'attempts', 'expire_at', 'channel'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberIdAttemptVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number_id: Schema.String,
          verification_id: Schema.String.annotate({
            description:
              'The ID of the verification to check, such as one returned by prepare_verification',
          }),
          code: Schema.String.annotate({
            description: 'The verification code that was sent to the phone number',
          }),
          honor_lockout: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.optionalKey(
              Schema.String.annotate({ description: 'The type of the verification object.' }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the verification. Pass this to attempt_verification.',
              }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The status of the verification (unverified, verified, expired, or failed).',
              }),
            ),
            strategy: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The verification strategy (email_code or phone_code).',
              }),
            ),
            attempts: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'The number of attempts made against this verification.',
              }),
            ),
            expire_at: Schema.optionalKey(
              Schema.NullOr(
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
              ).annotate({
                description: 'Unix timestamp (milliseconds) at which the code expires.',
              }),
            ),
            channel: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The channel the code was sent over (phone numbers only).',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['object', 'id', 'status', 'strategy', 'attempts', 'expire_at', 'channel'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
