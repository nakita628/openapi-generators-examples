import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PayRunSchema, PayRunsSchema } from '../components'

const t = initTRPC.create()

export const PayRunsRouter = t.router({
  getPayRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayRunsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRuns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(PayRunSchema)))
    .output(Schema.toStandardSchemaV1(PayRunsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayRunsPayRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PayRunID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayRunsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRunsPayRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PayRunID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          body: Schema.Array(PayRunSchema).annotate({
            jsonSchemaExamples: ['[ { "PayRunStatus": "POSTED" } ]'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayRunsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
