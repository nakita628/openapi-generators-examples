import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PlanSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlanSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlans: t.procedure
    .input(Schema.toStandardSchemaV1(PlanSchema))
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          body: PlanSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
