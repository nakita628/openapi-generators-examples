import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  EnterpriseBaseSchema,
  ShieldInformationBarrierSchema,
  ShieldInformationBarriersSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarriersRouter = t.router({
  getShieldInformationBarriersShieldInformationBarrierId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ shield_information_barrier_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ShieldInformationBarrierSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarriersChangeStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The ID of the shield information barrier.',
            jsonSchemaExamples: ['1910967'],
          }),
          status: Schema.Literals(['pending', 'disabled']).annotate({
            description: 'The desired status for the shield information barrier.',
            jsonSchemaExamples: ['pending'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShieldInformationBarrierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarriers: t.procedure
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
    .output(Schema.toStandardSchemaV1(ShieldInformationBarriersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarriers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enterprise: EnterpriseBaseSchema.annotate({
            description: 'The `type` and `id` of enterprise this barrier is under.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShieldInformationBarrierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
