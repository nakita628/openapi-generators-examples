import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiKeyNameIdSchema, ApiKeyNameIdScopesSchema } from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(ApiKeyNameIdSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name you will use to describe this API Key.',
          }),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The individual permissions that you are giving to this API Key.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { name: 'My API Key', scopes: ['mail.send', 'alerts.create', 'alerts.read'] },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          api_key_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeysApiKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ api_key_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(ApiKeyNameIdScopesSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeysApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.String,
          name: Schema.String,
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeyNameIdScopesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ api_key_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeysApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.String,
          name: Schema.String.annotate({ description: 'The new name of the API Key.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeyNameIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
