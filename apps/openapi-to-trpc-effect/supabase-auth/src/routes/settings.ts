import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disable_signup: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether new accounts can be created. (Valid for all providers.)',
              jsonSchemaExamples: [false],
            }),
          ),
          mailer_autoconfirm: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether new email addresses need to be confirmed before sign-in is possible.',
              jsonSchemaExamples: [false],
            }),
          ),
          phone_autoconfirm: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether new phone numbers need to be confirmed before sign-in is possible.',
              jsonSchemaExamples: [false],
            }),
          ),
          sms_provider: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Which SMS provider is being used to send messages to phone numbers.',
              jsonSchemaExamples: ['twilio'],
            }),
          ),
          saml_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether SAML is enabled on this API server. Defaults to false.',
              jsonSchemaExamples: [true],
            }),
          ),
          external: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown)
              .check(
                Schema.makeFilter((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      !new RegExp('[a-zA-Z0-9]+').test(key) ||
                      Schema.is(Schema.toEncoded(Schema.Boolean))(value),
                  ),
                ),
              )
              .annotate({
                description: 'Which external identity providers are enabled.',
                jsonSchemaExamples: [{ github: true, apple: true, email: true, phone: true }],
              }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
