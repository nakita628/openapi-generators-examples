import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { DevicePinnersSchema } from '../components'

const t = initTRPC.create()

export const enterprisesRouter = t.router({
  getEnterprisesEnterpriseIdDevicePinners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enterprise_id: Schema.String,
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
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DevicePinnersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
