import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SuperFundSchema, SuperFundsSchema } from '../components'

const t = initTRPC.create()

export const SuperfundsRouter = t.router({
  getSuperfunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuperFundsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuperfunds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(SuperFundSchema)))
    .output(Schema.toStandardSchemaV1(SuperFundsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuperfundsSuperFundID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SuperFundID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuperFundsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuperfundsSuperFundID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SuperFundID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          body: Schema.Array(SuperFundSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuperFundsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
