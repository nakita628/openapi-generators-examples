import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { DeletedObjectSchema, EmailAddressSchema } from '../components'

const t = initTRPC.create()

export const emailAddressesRouter = t.router({
  postEmailAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ description: 'The ID representing the user' }),
          email_address: Schema.String.annotate({
            description:
              'The new email address. Must adhere to the RFC 5322 specification for email address format.',
          }),
          verified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'When created, the email address will be marked as verified.',
            }),
          ),
          primary: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
            }),
          ),
          notify_primary_email_address_changed: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddressesEmailAddressId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmailAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailAddressesEmailAddressId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailAddressesEmailAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address_id: Schema.String,
          verified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'The email address will be marked as verified.',
            }),
          ),
          primary: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Set this email address as the primary email address for the user.',
            }),
          ),
          notify_primary_email_address_changed: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailAddressesEmailAddressIdPrepareVerification: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })))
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
  postEmailAddressesEmailAddressIdAttemptVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address_id: Schema.String,
          verification_id: Schema.String.annotate({
            description:
              'The ID of the verification to check, such as one returned by prepare_verification',
          }),
          code: Schema.String.annotate({
            description: 'The verification code that was sent to the email address',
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
