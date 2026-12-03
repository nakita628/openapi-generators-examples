import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const macrosRouter = t.router({
  postMacrosMacroIdRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macroId: Schema.Union([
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
            ),
          async: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'indicates whether the macro should be executed asynchronously or synchronously (default: false)',
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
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
                .annotate({
                  description:
                    'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
                }),
            ).annotate({
              description:
                'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Struct({}).annotate({
                description:
                  'map of custom key-value pairs that can optionally parametrize the macro execution',
              }),
            ).annotate({
              description:
                'map of custom key-value pairs that can optionally parametrize the macro execution',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
