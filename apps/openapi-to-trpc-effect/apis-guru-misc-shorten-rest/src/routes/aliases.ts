import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AliasModelSchema,
  CreateAliasResponseModelSchema,
  DestinationModelSchema,
  GetAliasesModelSchema,
  MetaTagModelSchema,
  SnippetModelSchema,
} from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('short.fyi'))),
          aliasName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AliasModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('short.fyi'))),
          aliasName: Schema.String,
          destinations: Schema.optionalKey(Schema.Array(DestinationModelSchema)),
          metatags: Schema.optionalKey(Schema.Array(MetaTagModelSchema)),
          snippets: Schema.optionalKey(Schema.Array(SnippetModelSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('short.fyi'))),
          aliasName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('@rnd'))),
          destinations: Schema.optionalKey(Schema.Array(DestinationModelSchema)),
          metatags: Schema.optionalKey(Schema.Array(MetaTagModelSchema)),
          snippets: Schema.optionalKey(Schema.Array(SnippetModelSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAliasResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('short.fyi'))),
          aliasName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('short.fyi'))),
          continueFrom: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAliasesModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
