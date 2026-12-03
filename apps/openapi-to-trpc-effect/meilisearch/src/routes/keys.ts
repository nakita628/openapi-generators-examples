import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CreateApiKeySchema, KeyViewSchema, PaginationViewKeyViewSchema } from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginationViewKeyViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeys: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApiKeySchema))
    .output(Schema.toStandardSchemaV1(KeyViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysUidOrKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uidOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(KeyViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysUidOrKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uidOrKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchKeysUidOrKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uidOrKey: Schema.String,
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['This key is used to update documents in the products index'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Indexing Products API key'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeyViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
