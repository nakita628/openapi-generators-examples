import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportReportStatusReportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reportId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsByDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
          beginDate: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [20190101],
          }),
          endDate: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [20190701],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsByStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
          status: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsOrderByDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
          beginDate: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [20190101],
          }),
          endDate: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [20190701],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsScheduled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
          beginDate: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [20190101],
          }),
          endDate: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [20190701],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportSubscriptionsUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
          beginDate: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [20190101],
          }),
          endDate: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [20190701],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
