import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IamApiKeyCreatedSchema, IamApiKeySchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const apiKeyRouter = t.router({
  getApiKey: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-keys': Schema.optionalKey(Schema.Array(IamApiKeySchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'role-id': Schema.String.check(Schema.isUUID()).annotate({
            description: 'IAM API Key Role ID',
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'IAM API Key Name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IamApiKeyCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(IamApiKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
