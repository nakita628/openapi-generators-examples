import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { RulesOutputBodySchema } from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          'rule_name[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'rule_group[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'file[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'match[]': Schema.optionalKey(Schema.Array(Schema.String)),
          exclude_alerts: Schema.optionalKey(Schema.String),
          group_limit: Schema.optionalKey(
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
          group_next_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RulesOutputBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
