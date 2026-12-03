import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AsyncOperationStatusSchema,
  ClientStringsSchema,
  DeprecatedStringTranslationContentSchema,
  MachineTranslatedStringsSchema,
  OperationStatusSchema,
  TranslationMemoryUnitSchema,
} from '../components'

const t = initTRPC.create()

export const stringsRouter = t.router({
  getStrings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_language: Schema.optionalKey(Schema.String),
          page: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientStringsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStrings: t.procedure
    .input(Schema.toStandardSchemaV1(TranslationMemoryUnitSchema))
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStrings: t.procedure
    .input(Schema.toStandardSchemaV1(DeprecatedStringTranslationContentSchema))
    .output(Schema.toStandardSchemaV1(MachineTranslatedStringsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStringsLanguageCodePackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          languageCode: Schema.String,
          async: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          email: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsyncOperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStringsLanguageCodePackageStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ languageCode: Schema.String, async_request_key: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsyncOperationStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
