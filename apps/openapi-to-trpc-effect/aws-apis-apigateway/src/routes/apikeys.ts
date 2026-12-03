import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApiKeySchema,
  ApiKeysSchema,
  PatchOperationSchema,
  StageKeySchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const apikeysRouter = t.router({
  getApikeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          position: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          customerId: Schema.optionalKey(Schema.String),
          includeValues: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApikeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the ApiKey.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the ApiKey.' }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies whether the ApiKey can be used by callers.',
            }),
          ),
          generateDistinctId: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies a value of the API key.' }),
          ),
          stageKeys: Schema.optionalKey(
            Schema.Array(StageKeySchema).annotate({
              description:
                'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
            }),
          ),
          customerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApikeysApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_Key: Schema.String, includeValue: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApikeysApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ api_Key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApikeysApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_Key: Schema.String,
          patchOperations: Schema.optionalKey(
            Schema.Array(PatchOperationSchema).annotate({
              description:
                'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
