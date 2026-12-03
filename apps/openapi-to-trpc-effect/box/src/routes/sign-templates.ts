import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { SignTemplateSchema, SignTemplatesSchema } from '../components'

const t = initTRPC.create()

export const signTemplatesRouter = t.router({
  getSignTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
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
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignTemplatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignTemplatesTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SignTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
