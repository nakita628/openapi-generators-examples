import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { VerifyAccountResponseSchema, VerifyTransactionCriteriaSchema } from '../components'

const t = initTRPC.create()

export const verifyAccountRouter = t.router({
  postVerifyAccountProviderAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerAccountId: Schema.String,
          accountId: Schema.optionalKey(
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
          container: Schema.optionalKey(
            Schema.Literals([
              'bank',
              'creditCard',
              'investment',
              'insurance',
              'loan',
              'reward',
              'realEstate',
              'otherAssets',
              'otherLiabilities',
            ]),
          ),
          transactionCriteria: Schema.Array(VerifyTransactionCriteriaSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
