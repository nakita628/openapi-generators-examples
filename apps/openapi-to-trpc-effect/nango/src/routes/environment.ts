import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const environmentRouter = t.router({
  postEnvironmentWebhookSigningKeyRotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            webhook_signing_key: Schema.optionalKey(
              Schema.String.check(
                Schema.isUUID(),
                Schema.isPattern(
                  /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
                ),
              ).annotate({
                description:
                  'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
                jsonSchemaExamples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['webhook_signing_key'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            webhook_signing_key: Schema.String.annotate({
              description: 'The new webhook signing key',
              jsonSchemaExamples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
