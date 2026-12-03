import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountApiKeyCreateResponseSchema,
  AccountApiKeyGetResponseSchema,
  AccountApiKeyListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiKeyRouter = t.router({
  getApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(AccountApiKeyListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 25, {
              expected: 'a string of at most 25 characters',
            }),
          ).annotate({
            description:
              'Name for the API key. Must be unique on the account and at most 25 characters.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountApiKeyCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.String.check(
            Schema.isPattern(/^[0-9a-fA-F]{40}$/),
            Schema.makeFilter((input) => [...input].length === 40, {
              expected: 'a string of 40 characters',
            }),
          ),
          account_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountApiKeyGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeyApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.String.check(
            Schema.isPattern(/^[0-9a-fA-F]{40}$/),
            Schema.makeFilter((input) => [...input].length === 40, {
              expected: 'a string of 40 characters',
            }),
          ),
          account_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 25, {
                  expected: 'a string of at most 25 characters',
                }),
              ),
            ).annotate({
              description:
                'New name for the API key. Must be unique on the account and at most 25 characters.',
            }),
          ),
          is_primary: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountApiKeyGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeyApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.String.check(
            Schema.isPattern(/^[0-9a-fA-F]{40}$/),
            Schema.makeFilter((input) => [...input].length === 40, {
              expected: 'a string of 40 characters',
            }),
          ),
          account_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
