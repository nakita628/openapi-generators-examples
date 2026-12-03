import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmptySchema, PlanSchema, PlansSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlansSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsPlans: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansPlanId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsPlansPlanId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.String, body: EmptySchema })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
