import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateApiKeyRequestSchema,
  CreateApiKeyResponseSchema,
  DeleteApiKeyResponseSchema,
  ListApiKeysResponseSchema,
  UpdateApiKeyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApiKeysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApiKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ api_key_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeysApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.String,
          name: Schema.String.annotate({ description: 'The API key name.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
