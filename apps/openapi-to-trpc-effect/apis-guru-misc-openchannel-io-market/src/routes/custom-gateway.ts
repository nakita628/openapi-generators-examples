import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const customGatewayRouter = t.router({
  postCustomGatewayPaymentOwnershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownershipId: Schema.String,
          amount: Schema.Number.check(Schema.isInt()),
          date: Schema.optionalKey(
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
              ),
          ),
          feeAmount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          marketplaceAmount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          developerAmount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomGatewayRefundOwnershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownershipId: Schema.String,
          amount: Schema.Number.check(Schema.isInt()),
          date: Schema.optionalKey(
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
              ),
          ),
          feeAmount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          marketplaceAmount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          developerAmount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
