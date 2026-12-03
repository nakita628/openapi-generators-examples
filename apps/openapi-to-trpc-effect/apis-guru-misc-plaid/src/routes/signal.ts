import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SignalDecisionReportRequestSchema,
  SignalDecisionReportResponseSchema,
  SignalEvaluateRequestSchema,
  SignalEvaluateResponseSchema,
  SignalPrepareRequestSchema,
  SignalPrepareResponseSchema,
  SignalReturnReportRequestSchema,
  SignalReturnReportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const signalRouter = t.router({
  postSignalDecisionReport: t.procedure
    .input(Schema.toStandardSchemaV1(SignalDecisionReportRequestSchema))
    .output(Schema.toStandardSchemaV1(SignalDecisionReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignalEvaluate: t.procedure
    .input(Schema.toStandardSchemaV1(SignalEvaluateRequestSchema))
    .output(Schema.toStandardSchemaV1(SignalEvaluateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignalPrepare: t.procedure
    .input(Schema.toStandardSchemaV1(SignalPrepareRequestSchema))
    .output(Schema.toStandardSchemaV1(SignalPrepareResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignalReturnReport: t.procedure
    .input(Schema.toStandardSchemaV1(SignalReturnReportRequestSchema))
    .output(Schema.toStandardSchemaV1(SignalReturnReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
