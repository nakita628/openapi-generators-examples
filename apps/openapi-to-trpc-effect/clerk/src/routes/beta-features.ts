import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const betaFeaturesRouter = t.router({
  patchBetaFeaturesInstanceSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            restricted_to_allowlist: Schema.NullOr(Schema.Boolean)
              .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
              .annotate({
                description:
                  'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
              }),
            from_email_address: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
              }),
            ),
            progressive_sign_up: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
              }),
            ),
            test_mode: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'restricted_to_allowlist',
                'from_email_address',
                'progressive_sign_up',
                'test_mode',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.optionalKey(
            Schema.Literal('instance_settings').annotate({
              description:
                "String representing the object's type. Objects of the same type share the same value.",
            }),
          ),
          id: Schema.optionalKey(Schema.String),
          restricted_to_allowlist: Schema.optionalKey(Schema.Boolean),
          from_email_address: Schema.optionalKey(Schema.String),
          progressive_sign_up: Schema.optionalKey(Schema.Boolean),
          enhanced_email_deliverability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBetaFeaturesDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            home_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The new home URL of the production instance e.g. https://www.example.com',
              }),
            ),
            is_secondary: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether the domain is a secondary app.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['home_url', 'is_secondary'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
