import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { DbaasServiceLogsSchema, EnumSortOrderSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceLogsRouter = t.router({
  postDbaasServiceLogsServiceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': Schema.String,
          limit: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(500n),
              )
              .annotate({
                description: 'How many log entries to receive at most, up to 500 (default: 100)',
              }),
          ),
          'sort-order': Schema.optionalKey(
            EnumSortOrderSchema.annotate({
              description: 'Sort order for log messages (default: desc)',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.annotate({ description: 'Opaque offset identifier' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbaasServiceLogsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
