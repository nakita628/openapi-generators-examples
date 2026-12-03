import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { CodeReviewSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const codereviewsRouter = t.router({
  postCodereviewsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-id': Schema.Union([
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
          base: Schema.String,
          'external-id': Schema.Number.check(Schema.isInt32()),
          'review-url': Schema.optionalKey(Schema.String),
          'callback-url': Schema.optionalKey(Schema.String),
          'callback-secret': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCodereviewsReviewId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'review-id': Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CodeReviewSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
