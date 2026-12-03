import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImpactBreakdownSchema, ImpactValueWithUnitSchema } from '../components'

const t = initTRPC.create()

export const environmentalImpactRouter = t.router({
  postEnvironmentalImpactEstimate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, metadata: Schema.optionalKey(Schema.Struct({})) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ impact: Schema.Record(Schema.String, ImpactValueWithUnitSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentalImpactReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImpactBreakdownSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
