import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CatalogFunctionDetailSchema,
  CatalogFunctionSchema,
  CatalogProviderSchema,
} from '../components'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalogProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(CatalogProviderSchema),
          pagination: Schema.Struct({
            total: Schema.Number.check(Schema.isInt()),
            page: Schema.Number.check(Schema.isInt()),
            limit: Schema.Number.check(Schema.isInt()),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProvider: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: CatalogProviderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProviderFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String,
          type: Schema.optionalKey(Schema.Literals(['sync', 'tool'])),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(CatalogFunctionSchema),
          pagination: Schema.Struct({
            total: Schema.Number.check(Schema.isInt()),
            page: Schema.Number.check(Schema.isInt()),
            limit: Schema.Number.check(Schema.isInt()),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProviderFunctionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String,
          name: Schema.String,
          type: Schema.optionalKey(Schema.Literals(['sync', 'tool'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: CatalogFunctionDetailSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
