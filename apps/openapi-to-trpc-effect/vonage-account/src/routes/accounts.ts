import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SecretInfoSchema, SecretMgmtLinksSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsApiKeySecrets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              secrets: Schema.optionalKey(
                Schema.Array(SecretInfoSchema).annotate({ description: 'Array of API secrets' }),
              ),
            }).annotate({
              description: 'The single `secrets` key returns an array of API secrets',
            }),
          ),
          _links: Schema.optionalKey(SecretMgmtLinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsApiKeySecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          secret: Schema.String.annotate({
            description:
              'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
            jsonSchemaExamples: ['example-4PI-secret'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecretInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsApiKeySecretsSecretId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, secret_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecretInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsApiKeySecretsSecretId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, secret_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
