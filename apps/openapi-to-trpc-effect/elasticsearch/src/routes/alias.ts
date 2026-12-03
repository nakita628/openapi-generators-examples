import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IndicesGetAliasTypesIndexAliasesSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesNamesSchema,
} from '../components'

const t = initTRPC.create()

export const aliasRouter = t.router({
  getAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNamesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, IndicesGetAliasTypesIndexAliasesSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNamesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, IndicesGetAliasTypesIndexAliasesSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
